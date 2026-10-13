/**
 * #19 ホバー値（共通）
 * Community
 * カテゴリ軸の縦線位置にある各系列の値を、グラフ外の領域へ出す。
 * 系列定義（lineSpecs）の長さが線の本数と表示項目の両方になる。
 */
import { forwardRef, useCallback, useMemo, useState } from 'react';
import type { AgChartInstance } from 'ag-charts-community';
import { AgCharts } from 'ag-charts-react';
import { monthlyMetrics } from '../data';
import type { ChartDemoProps } from './types';
import { chartBoxStyle } from './chartStyle';
import { withDefaults } from './withDefaults';

/** #19 が使う1行。共通の MonthlyMetric とは別に、このグラフの項目だけを持つ */
type HoverReadoutDatum = {
  month: string;
  sales: number;
  conversions: number;
  inquiries: number;
};

/** 系列の yKey に使えるデータ項目（month は横軸なので除く） */
type MetricYKey = Exclude<keyof HoverReadoutDatum, 'month'>;

/** 折れ線1本。yKey はデータ項目名、yName は凡例などの表示名 */
type LineSpec = {
  yKey: MetricYKey;
  yName: string;
};

/** この配列の件数が、線の本数と右領域の行数になる */
const lineSpecs: LineSpec[] = [
  { yKey: 'sales', yName: '売上（万円）' },
  { yKey: 'conversions', yName: 'CV（件）' },
  { yKey: 'inquiries', yName: '問い合わせ（件）' },
];

/** 右領域の1行。表示名は lineSpecs の yName を使う */
type ReadoutValue = {
  yKey: MetricYKey;
  value: number;
};

/** 縦線がある月の表示。カーソルが外れると null */
type Readout = {
  xLabel: string;
  values: ReadoutValue[];
};

export default forwardRef<AgChartInstance, ChartDemoProps>(function ChartDemo(_props, ref) {
  const [readout, setReadout] = useState<Readout | null>(null);

  const publishReadout = useCallback((datum: HoverReadoutDatum) => {
    setReadout({
      xLabel: datum.month,
      values: lineSpecs.map((spec) => ({
        yKey: spec.yKey,
        value: datum[spec.yKey],
      })),
    });
  }, []);

  const options = useMemo(
    () =>
      withDefaults({
        title: { text: 'ホバー値' },
        data: monthlyMetrics,
        animation: { enabled: true },
        series: lineSpecs.map((spec) => ({
          type: 'line' as const,
          xKey: 'month',
          yKey: spec.yKey,
          yName: spec.yName,
          strokeWidth: 2,
          tooltip: {
            renderer: (params: { datum: HoverReadoutDatum }) => {
              publishReadout(params.datum);
              return {};
            },
          },
        })),
        axes: [
          {
            type: 'category',
            position: 'bottom',
            title: { text: '月' },
            crosshair: { enabled: true, label: { enabled: true } },
          },
          {
            type: 'number',
            position: 'left',
            title: { text: '値' },
            crosshair: { enabled: false },
          },
        ],
        legend: { position: 'bottom' },
      }),
    [publishReadout],
  );

  return (
    <div style={{ display: 'flex', gap: 16, height: '100%', minHeight: 0 }}>
      <div style={{ flex: 1, minWidth: 0, minHeight: 0 }} onMouseLeave={() => setReadout(null)}>
        <AgCharts ref={ref} options={options} style={chartBoxStyle} />
      </div>
      <aside
        aria-live="polite"
        style={{
          width: 240,
          boxSizing: 'border-box',
          border: '1px solid #ccc',
          background: '#fff',
          color: '#111',
          padding: 12,
          overflow: 'auto',
        }}
      >
        <div style={{ fontWeight: 700, marginBottom: 8 }}>縦線の位置</div>
        {readout == null ? (
          <p style={{ margin: 0 }}>グラフ上にカーソルを置くと、その月の各系列の値を表示します。</p>
        ) : (
          <>
            <div style={{ marginBottom: 8 }}>{readout.xLabel}</div>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
              {lineSpecs.map((spec) => {
                const item = readout.values.find((value) => value.yKey === spec.yKey);
                if (item == null) return null;
                return (
                  <li
                    key={spec.yKey}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 8,
                      marginBottom: 4,
                    }}
                  >
                    <span>{spec.yName}</span>
                    <span>{item.value.toLocaleString('ja-JP')}</span>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </aside>
    </div>
  );
});
