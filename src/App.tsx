import { useCallback, useRef, useState } from 'react';
import type { AgChartInstance } from 'ag-charts-community';
import { chartRegistry } from './charts/registry';
import { chartMeta, kindLabel, type ChartId } from './charts/types';
import { chartPanelStyle } from './charts/chartStyle';

function safeFileName(label: string): string {
  return label.replace(/[\\/:*?"<>|]/g, '_').replace(/\s+/g, '-');
}

async function downloadChartPng(chart: AgChartInstance, fileName: string): Promise<void> {
  await chart.download({ fileName, fileFormat: 'image/png' });
}

async function copyChartPngToClipboard(chart: AgChartInstance): Promise<void> {
  const dataUrl = await chart.getImageDataURL({ fileFormat: 'image/png' });
  const blob = await (await fetch(dataUrl)).blob();
  if (!navigator.clipboard?.write) {
    throw new Error('このブラウザではクリップボードへの画像コピーに対応していません');
  }
  await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
}

function isChartId(value: string): value is ChartId {
  return chartMeta.some((item) => item.id === value);
}

export default function App() {
  const [active, setActive] = useState<ChartId>('single-line');
  const [exportBusy, setExportBusy] = useState(false);
  const [exportMessage, setExportMessage] = useState<string | null>(null);
  const chartRef = useRef<AgChartInstance | null>(null);
  const syncSecondaryChartRef = useRef<AgChartInstance | null>(null);
  const syncTertiaryChartRef = useRef<AgChartInstance | null>(null);

  const meta = chartMeta.find((item) => item.id === active)!;
  const ActiveChart = chartRegistry[active];

  const handleDownloadPng = useCallback(async () => {
    const chart = chartRef.current;
    if (!chart) {
      setExportMessage('グラフの準備ができていません。少し待ってから再試行してください。');
      return;
    }

    setExportBusy(true);
    setExportMessage(null);
    try {
      const base = safeFileName(`#${meta.n}-${meta.label}`);
      if (active === 'sync') {
        await downloadChartPng(chart, `${base}-売上`);
        if (syncSecondaryChartRef.current) {
          await downloadChartPng(syncSecondaryChartRef.current, `${base}-訪問者`);
        }
        if (syncTertiaryChartRef.current) {
          await downloadChartPng(syncTertiaryChartRef.current, `${base}-CV`);
        }
        setExportMessage('表示中の3つのグラフをPNGでダウンロードしました。');
      } else {
        await downloadChartPng(chart, base);
        setExportMessage('表示中のグラフをPNGでダウンロードしました。');
      }
    } catch (error) {
      console.error(error);
      setExportMessage('PNGダウンロードに失敗しました。');
    } finally {
      setExportBusy(false);
    }
  }, [active, meta.label, meta.n]);

  const handleCopyClipboard = useCallback(async () => {
    const chart = chartRef.current;
    if (!chart) {
      setExportMessage('グラフの準備ができていません。少し待ってから再試行してください。');
      return;
    }

    setExportBusy(true);
    setExportMessage(null);
    try {
      await copyChartPngToClipboard(chart);
      setExportMessage(
        active === 'sync'
          ? '上のグラフをクリップボードにコピーしました。'
          : '表示中のグラフをクリップボードにコピーしました。',
      );
    } catch (error) {
      console.error(error);
      setExportMessage(
        error instanceof Error ? error.message : 'クリップボードへのコピーに失敗しました。',
      );
    } finally {
      setExportBusy(false);
    }
  }, [active]);

  return (
    <div style={{ maxWidth: 1120, margin: '0 auto', padding: '1.5rem 1rem 2rem' }}>
      <h1 style={{ margin: '0 0 1rem' }}>折れ線グラフでできること</h1>

      <p>
        <label>
          デモ:{' '}
          <select
            value={active}
            onChange={(event) => {
              const next = event.target.value;
              if (isChartId(next)) {
                setActive(next);
                setExportMessage(null);
              }
            }}
          >
            {chartMeta.map((item) => (
              <option key={item.id} value={item.id}>
                #{item.n} {item.label}（{kindLabel[item.kind]} / {item.tier}）
              </option>
            ))}
          </select>
        </label>
      </p>

      <p>
        <button type="button" disabled={exportBusy} onClick={() => void handleDownloadPng()}>
          PNGダウンロード
        </button>{' '}
        <button type="button" disabled={exportBusy} onClick={() => void handleCopyClipboard()}>
          クリップボードにコピー
        </button>
        {exportMessage ? <> — {exportMessage}</> : null}
      </p>

      {active === 'sync' || active === 'theme' ? (
        <ActiveChart
          ref={chartRef}
          secondaryRef={syncSecondaryChartRef}
          tertiaryRef={syncTertiaryChartRef}
        />
      ) : (
        <section aria-label={`#${meta.n} ${meta.label}`} style={chartPanelStyle}>
          <ActiveChart ref={chartRef} />
        </section>
      )}
    </div>
  );
}
