import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('src/charts');
fs.mkdirSync(root, { recursive: true });

const write = (name, content) => {
  const filePath = path.join(root, name);
  fs.writeFileSync(filePath, content.trimStart());
  console.log('wrote', name);
};

write(
  'types.ts',
  `import type { AgChartInstance } from 'ag-charts-community';
import type { ForwardRefExoticComponent, Ref, RefAttributes } from 'react';

export type ChartKind = 'series' | 'common' | 'advanced';
export type ChartTier = 'Community' | 'Enterprise';

export type ChartId =
  | 'single-line'
  | 'markers'
  | 'stroke'
  | 'interpolation'
  | 'labels'
  | 'missing-data'
  | 'error-bars'
  | 'multi-line'
  | 'threshold'
  | 'dual-axis'
  | 'time-axis'
  | 'number-x'
  | 'tooltip'
  | 'theme'
  | 'zoom-nav-crosshair'
  | 'context-menu'
  | 'annotations'
  | 'sync';

export type ChartMeta = {
  id: ChartId;
  n: number;
  label: string;
  description: string;
  kind: ChartKind;
  tier: ChartTier;
};

export type ChartDemoProps = {
  className?: string;
};

export type ChartComponent = ForwardRefExoticComponent<
  ChartDemoProps & RefAttributes<AgChartInstance>
>;

export type SyncChartProps = ChartDemoProps & {
  secondaryRef?: Ref<AgChartInstance>;
};

export const chartMeta: ChartMeta[] = [
  { id: 'single-line', n: 1, label: '折れ線（一本）', description: '最小構成の折れ線', kind: 'series', tier: 'Community' },
  { id: 'markers', n: 2, label: 'マーカー', description: '点の形・サイズ・色', kind: 'series', tier: 'Community' },
  { id: 'stroke', n: 3, label: '線種', description: '色・太さ・破線', kind: 'series', tier: 'Community' },
  { id: 'interpolation', n: 4, label: '補間', description: 'linear / smooth / step の比較', kind: 'series', tier: 'Community' },
  { id: 'labels', n: 5, label: 'ラベル', description: '各点の上に数値を表示', kind: 'series', tier: 'Community' },
  { id: 'missing-data', n: 6, label: '欠損値', description: 'ギャップ表示 vs 欠損を接続', kind: 'series', tier: 'Community' },
  { id: 'error-bars', n: 7, label: '誤差範囲', description: 'errorBar で上下限を表示', kind: 'series', tier: 'Enterprise' },
  { id: 'multi-line', n: 8, label: '複数の折れ線', description: '複数系列を重ねる（操作なし）', kind: 'series', tier: 'Community' },
  { id: 'threshold', n: 9, label: '閾値ライン', description: 'crossLines で目標線・帯', kind: 'common', tier: 'Community' },
  { id: 'dual-axis', n: 10, label: '副軸', description: '単位の違う指標を左右軸で表示', kind: 'common', tier: 'Community' },
  { id: 'time-axis', n: 11, label: '時系列軸', description: 'Date + unit-time 軸', kind: 'common', tier: 'Community' },
  { id: 'number-x', n: 12, label: '数値X軸', description: '連続 number 軸上の折れ線', kind: 'common', tier: 'Community' },
  { id: 'tooltip', n: 13, label: 'ツールチップ', description: 'tooltip.renderer で表示をカスタム', kind: 'common', tier: 'Community' },
  { id: 'theme', n: 14, label: 'テーマ', description: 'theme.palette で色味を変更', kind: 'common', tier: 'Community' },
  { id: 'zoom-nav-crosshair', n: 15, label: 'Zoom等', description: 'Zoom / Navigator / Crosshair', kind: 'advanced', tier: 'Enterprise' },
  { id: 'context-menu', n: 16, label: 'コンテキストメニュー', description: '右クリックメニュー', kind: 'advanced', tier: 'Enterprise' },
  { id: 'annotations', n: 17, label: 'アノテーション', description: '画面上への書き込み', kind: 'advanced', tier: 'Enterprise' },
  { id: 'sync', n: 18, label: '同期', description: '2チャートのズーム連動', kind: 'advanced', tier: 'Enterprise' },
];

export const kindLabel: Record<ChartKind, string> = {
  series: '固有',
  common: '共通',
  advanced: '高度',
};
`,
);

write(
  'chartStyle.ts',
  `export const chartBoxStyle = { width: '100%', height: '100%' } as const;
`,
);

const fwd = (dataImport, optionsBody) => `import { forwardRef, useMemo } from 'react';
import type { AgChartInstance, AgChartOptions } from 'ag-charts-community';
import { AgCharts } from 'ag-charts-react';
${dataImport}
import type { ChartDemoProps } from './types';
import { chartBoxStyle } from './chartStyle';

export default forwardRef<AgChartInstance, ChartDemoProps>(function ChartDemo(_props, ref) {
  const options = useMemo<AgChartOptions>(() => (${optionsBody}), []);

  return <AgCharts ref={ref} options={options} style={chartBoxStyle} />;
});
`;

write(
  'SingleLine#1.tsx',
  `/**
 * #1 折れ線（一本）（折れ線固有・最小構成）
 * Community
 */
` +
    fwd(
      `import { monthlyMetrics } from '../data';`,
      `{
    title: { text: '折れ線（一本）' },
    subtitle: { text: '最小構成（type: line）' },
    data: monthlyMetrics,
    animation: { enabled: true },
    series: [
      { type: 'line', xKey: 'month', yKey: 'sales', yName: '売上（万円）' },
    ],
    axes: [
      { type: 'category', position: 'bottom', title: { text: '月' } },
      { type: 'number', position: 'left', title: { text: '売上（万円）' } },
    ],
    legend: { enabled: false },
  }`,
    ),
);

write(
  'WithMarkers#2.tsx',
  `/**
 * #2 マーカー（折れ線固有）
 * Community
 */
` +
    fwd(
      `import { monthlyMetrics } from '../data';`,
      `{
    title: { text: '折れ線（一本）マーカー' },
    subtitle: { text: 'shape / size / fill / stroke' },
    data: monthlyMetrics,
    animation: { enabled: true },
    series: [
      {
        type: 'line',
        xKey: 'month',
        yKey: 'sales',
        yName: '売上（万円）',
        marker: {
          enabled: true,
          shape: 'diamond',
          size: 11,
          fill: '#ffa03a',
          stroke: '#c2410c',
          strokeWidth: 2,
        },
      },
    ],
    axes: [
      { type: 'category', position: 'bottom', title: { text: '月' } },
      { type: 'number', position: 'left', title: { text: '売上（万円）' } },
    ],
    legend: { enabled: false },
  }`,
    ),
);

write(
  'WithStroke#3.tsx',
  `/**
 * #3 線種（折れ線固有）
 * Community
 */
` +
    fwd(
      `import { monthlyMetrics } from '../data';`,
      `{
    title: { text: '折れ線（一本）線種' },
    subtitle: { text: 'stroke / strokeWidth / lineDash' },
    data: monthlyMetrics,
    animation: { enabled: true },
    series: [
      {
        type: 'line',
        xKey: 'month',
        yKey: 'sales',
        yName: '売上（万円）',
        stroke: '#7c3aed',
        strokeWidth: 3,
        lineDash: [8, 4],
        marker: { enabled: false },
      },
    ],
    axes: [
      { type: 'category', position: 'bottom', title: { text: '月' } },
      { type: 'number', position: 'left', title: { text: '売上（万円）' } },
    ],
    legend: { enabled: false },
  }`,
    ),
);

write(
  'WithInterpolation#4.tsx',
  `/**
 * #4 補間（折れ線固有）
 * Community
 * 同一データを3本重ね、つなぎ方の違いだけを比較する
 */
` +
    fwd(
      `import { monthlyMetrics } from '../data';`,
      `{
    title: { text: '補間タイプの比較（同一データ）' },
    subtitle: { text: 'linear / smooth / step' },
    data: monthlyMetrics,
    animation: { enabled: true },
    series: [
      {
        type: 'line',
        xKey: 'month',
        yKey: 'sales',
        yName: 'linear',
        interpolation: { type: 'linear' },
        marker: { enabled: true, size: 6 },
        strokeWidth: 2,
      },
      {
        type: 'line',
        xKey: 'month',
        yKey: 'sales',
        yName: 'smooth',
        interpolation: { type: 'smooth' },
        marker: { enabled: false },
        strokeWidth: 2,
        lineDash: [8, 4],
      },
      {
        type: 'line',
        xKey: 'month',
        yKey: 'sales',
        yName: 'step',
        interpolation: { type: 'step' },
        marker: { enabled: false },
        strokeWidth: 2,
        lineDash: [2, 3],
      },
    ],
    axes: [
      { type: 'category', position: 'bottom', title: { text: '月' } },
      { type: 'number', position: 'left', title: { text: '売上（万円）' } },
    ],
    legend: { position: 'bottom' },
  }`,
    ),
);

write(
  'WithLabels#5.tsx',
  `/**
 * #5 ラベル（折れ線固有）
 * Community
 */
` +
    fwd(
      `import { monthlyMetrics } from '../data';`,
      `{
    title: { text: '折れ線（一本）ラベル' },
    subtitle: { text: 'series.label で点上に数値表示' },
    data: monthlyMetrics,
    animation: { enabled: true },
    series: [
      {
        type: 'line',
        xKey: 'month',
        yKey: 'sales',
        yName: '売上（万円）',
        marker: { enabled: true, size: 7 },
        label: { enabled: true, fontWeight: 'bold' },
      },
    ],
    axes: [
      { type: 'category', position: 'bottom', title: { text: '月' } },
      { type: 'number', position: 'left', title: { text: '売上（万円）' } },
    ],
    legend: { enabled: false },
  }`,
    ),
);

write(
  'WithMissingData#6.tsx',
  `/**
 * #6 欠損値（折れ線固有）
 * Community
 */
` +
    fwd(
      `import { monthlyWithGaps } from '../data';`,
      `{
    title: { text: '欠損値の扱い' },
    subtitle: { text: 'store=ギャップ / online=connectMissingData' },
    data: monthlyWithGaps,
    animation: { enabled: true },
    series: [
      {
        type: 'line',
        xKey: 'month',
        yKey: 'online',
        yName: 'オンライン（欠損を接続）',
        connectMissingData: true,
        marker: { enabled: true, size: 7 },
        interpolation: { type: 'smooth' },
      },
      {
        type: 'line',
        xKey: 'month',
        yKey: 'store',
        yName: '店舗（欠損はギャップ）',
        connectMissingData: false,
        marker: { enabled: true, size: 7, shape: 'diamond' },
      },
    ],
    axes: [
      { type: 'category', position: 'bottom', title: { text: '月' } },
      { type: 'number', position: 'left', title: { text: '売上（万円）' } },
    ],
    legend: { position: 'bottom' },
  }`,
    ),
);

write(
  'WithErrorBars#7.tsx',
  `/**
 * #7 誤差範囲（折れ線固有）
 * Enterprise
 */
` +
    fwd(
      `import { measuredSeries } from '../data';`,
      `{
    title: { text: '計測値と誤差範囲' },
    subtitle: { text: '短いバー＝誤差小 / 長いバー＝ばらつき大（Enterprise）' },
    data: measuredSeries,
    animation: { enabled: true },
    series: [
      {
        type: 'line',
        xKey: 'sample',
        yKey: 'value',
        yName: '計測値',
        marker: { enabled: true, size: 9 },
        strokeWidth: 2.5,
        errorBar: {
          yLowerKey: 'valueLower',
          yUpperKey: 'valueUpper',
          yLowerName: '下限',
          yUpperName: '上限',
          stroke: '#1e293b',
          strokeWidth: 2,
          cap: { length: 14, strokeWidth: 2, stroke: '#1e293b' },
        },
      },
    ],
    axes: [
      { type: 'category', position: 'bottom', title: { text: 'サンプル' } },
      {
        type: 'number',
        position: 'left',
        title: { text: '値' },
        min: 15,
        max: 85,
        nice: false,
      },
    ],
    legend: { position: 'bottom' },
  }`,
    ),
);

write(
  'MultiLine#8.tsx',
  `/**
 * #8 複数の折れ線（折れ線固有）
 * Community
 */
` +
    fwd(
      `import { monthlyMetrics } from '../data';`,
      `{
    title: { text: '複数の折れ線' },
    subtitle: { text: '5系列を重ねる（操作機能なし）' },
    data: monthlyMetrics,
    animation: { enabled: true },
    series: [
      { type: 'line', xKey: 'month', yKey: 'sales', yName: '売上（万円）', marker: { enabled: true, size: 6 } },
      { type: 'line', xKey: 'month', yKey: 'conversions', yName: 'CV', marker: { enabled: true, size: 6, shape: 'diamond' } },
      { type: 'line', xKey: 'month', yKey: 'inquiries', yName: '問い合わせ', marker: { enabled: true, size: 6, shape: 'square' } },
      { type: 'line', xKey: 'month', yKey: 'renewals', yName: '更新', marker: { enabled: true, size: 6, shape: 'triangle' } },
      { type: 'line', xKey: 'month', yKey: 'trials', yName: 'トライアル', marker: { enabled: true, size: 6, shape: 'cross' } },
    ],
    axes: [
      { type: 'category', position: 'bottom', title: { text: '月' } },
      { type: 'number', position: 'left', title: { text: '値' } },
    ],
    legend: { position: 'bottom' },
  }`,
    ),
);

write(
  'WithThreshold#9.tsx',
  `/**
 * #9 閾値ライン（チャート共通）
 * Community
 */
` +
    fwd(
      `import { monthlyMetrics } from '../data';`,
      `{
    title: { text: '目標ライン付き売上推移' },
    subtitle: { text: 'axes.crossLines（線・帯）' },
    data: monthlyMetrics,
    animation: { enabled: true },
    series: [
      {
        type: 'line',
        xKey: 'month',
        yKey: 'sales',
        yName: '売上（万円）',
        marker: { enabled: true, size: 8 },
        interpolation: { type: 'smooth' },
        strokeWidth: 3,
      },
    ],
    axes: [
      { type: 'category', position: 'bottom', title: { text: '月' } },
      {
        type: 'number',
        position: 'left',
        title: { text: '売上（万円）' },
        crossLines: [
          {
            type: 'line',
            value: 600,
            strokeWidth: 2,
            lineDash: [6, 4],
            label: { text: '目標 600', position: 'right' },
          },
          {
            type: 'range',
            range: [350, 450],
            fillOpacity: 0.12,
            label: { text: '低迷帯', position: 'inside-left' },
          },
        ],
      },
    ],
    legend: { enabled: false },
  }`,
    ),
);

write(
  'WithDualAxis#10.tsx',
  `/**
 * #10 副軸（チャート共通）
 * Community
 */
` +
    fwd(
      `import { monthlyMetrics } from '../data';`,
      `{
    title: { text: '副軸：売上 × 訪問者' },
    subtitle: { text: 'axes[].keys で系列を左右に割当' },
    data: monthlyMetrics,
    animation: { enabled: true },
    series: [
      {
        type: 'line',
        xKey: 'month',
        yKey: 'sales',
        yName: '売上（万円）',
        marker: { enabled: true, size: 7 },
        interpolation: { type: 'smooth' },
      },
      {
        type: 'line',
        xKey: 'month',
        yKey: 'visitors',
        yName: '訪問者数',
        marker: { enabled: true, size: 7, shape: 'triangle' },
        interpolation: { type: 'smooth' },
      },
    ],
    axes: [
      { type: 'category', position: 'bottom', title: { text: '月' } },
      { type: 'number', position: 'left', keys: ['sales'], title: { text: '売上（万円）' } },
      { type: 'number', position: 'right', keys: ['visitors'], title: { text: '訪問者数' } },
    ],
    legend: { position: 'bottom' },
  }`,
    ),
);

write(
  'WithTimeAxis#11.tsx',
  `/**
 * #11 時系列軸（チャート共通）
 * Community
 */
` +
    fwd(
      `import { dailySeries } from '../data';`,
      `{
    title: { text: '気温の推移' },
    subtitle: { text: 'Date + unit-time 軸（一本）' },
    data: dailySeries,
    animation: { enabled: true },
    series: [
      {
        type: 'line',
        xKey: 'date',
        yKey: 'temperature',
        yName: '気温（℃）',
        marker: { enabled: true, size: 7 },
        interpolation: { type: 'smooth' },
      },
    ],
    axes: [
      { type: 'unit-time', position: 'bottom', title: { text: '日付' } },
      { type: 'number', position: 'left', title: { text: '気温（℃）' } },
    ],
    legend: { enabled: false },
  }`,
    ),
);

write(
  'WithNumberX#12.tsx',
  `/**
 * #12 数値X軸（チャート共通）
 * Community
 */
` +
    fwd(
      `import { numericSeries } from '../data';`,
      `{
    title: { text: '連続数値 X 軸' },
    subtitle: { text: 'type: number（両軸）・一本' },
    data: numericSeries,
    animation: { enabled: true },
    series: [
      {
        type: 'line',
        xKey: 'x',
        yKey: 'yA',
        yName: '系列A',
        marker: { enabled: true, size: 7 },
      },
    ],
    axes: [
      { type: 'number', position: 'bottom', title: { text: 'X' } },
      { type: 'number', position: 'left', title: { text: 'Y' } },
    ],
    legend: { enabled: false },
  }`,
    ),
);

write(
  'WithTooltip#13.tsx',
  `/**
 * #13 ツールチップ（チャート共通）
 * Community
 */
` +
    fwd(
      `import { monthlyMetrics } from '../data';`,
      `{
    title: { text: 'カスタムツールチップ' },
    subtitle: { text: 'tooltip.renderer' },
    data: monthlyMetrics,
    animation: { enabled: true },
    series: [
      {
        type: 'line',
        xKey: 'month',
        yKey: 'sales',
        yName: '売上（万円）',
        marker: { enabled: true, size: 8 },
        interpolation: { type: 'smooth' },
        tooltip: {
          renderer: ({ datum, yName }) => ({
            heading: String(datum.month),
            title: String(yName),
            data: [{ label: '値', value: \`\${datum.sales} 万円\` }],
          }),
        },
      },
    ],
    axes: [
      { type: 'category', position: 'bottom', title: { text: '月' } },
      { type: 'number', position: 'left', title: { text: '売上（万円）' } },
    ],
    legend: { enabled: false },
  }`,
    ),
);

write(
  'WithTheme#14.tsx',
  `/**
 * #14 テーマ（チャート共通）
 * Community
 */
` +
    fwd(
      `import { monthlyMetrics } from '../data';`,
      `{
    title: { text: 'テーマ（色パレット）' },
    subtitle: { text: 'theme.palette でブランド寄せ' },
    data: monthlyMetrics,
    animation: { enabled: true },
    theme: {
      palette: {
        fills: ['#0d7377', '#e84545'],
        strokes: ['#0d7377', '#e84545'],
      },
    },
    series: [
      {
        type: 'line',
        xKey: 'month',
        yKey: 'sales',
        yName: '売上（万円）',
        marker: { enabled: true, size: 8 },
        interpolation: { type: 'smooth' },
        strokeWidth: 3,
      },
    ],
    axes: [
      { type: 'category', position: 'bottom', title: { text: '月' } },
      { type: 'number', position: 'left', title: { text: '売上（万円）' } },
    ],
    legend: { enabled: false },
  }`,
    ),
);

write(
  'WithZoomNavCrosshair#15.tsx',
  `/**
 * #15 Zoom / Navigator / Crosshair（共通・高度）
 * Enterprise
 */
` +
    fwd(
      `import { monthlyMetrics } from '../data';`,
      `{
    title: { text: 'Zoom / Navigator / Crosshair' },
    subtitle: { text: 'Enterprise の操作系（一本の線）' },
    data: monthlyMetrics,
    animation: { enabled: true },
    zoom: { enabled: true, axes: 'x' },
    navigator: { enabled: true, miniChart: { enabled: true } },
    series: [
      {
        type: 'line',
        xKey: 'month',
        yKey: 'sales',
        yName: '売上（万円）',
        marker: { enabled: true, size: 7 },
        interpolation: { type: 'smooth' },
      },
    ],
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
        title: { text: '売上（万円）' },
        crosshair: { enabled: true, label: { enabled: true } },
      },
    ],
    legend: { enabled: false },
  }`,
    ),
);

write(
  'WithContextMenu#16.tsx',
  `/**
 * #16 コンテキストメニュー（共通・高度）
 * Enterprise
 */
` +
    fwd(
      `import { monthlyMetrics } from '../data';`,
      `{
    title: { text: 'コンテキストメニュー' },
    subtitle: { text: '右クリックでカスタム操作' },
    data: monthlyMetrics,
    animation: { enabled: true },
    contextMenu: {
      enabled: true,
      items: [
        'download',
        'separator',
        {
          showOn: 'always',
          label: 'アラートを表示',
          action: () => {
            window.alert('コンテキストメニューからのカスタムアクション');
          },
        },
        {
          showOn: 'series-node',
          label: 'データ点を表示',
          action: ({ datum, yKey }) => {
            window.alert(\`\${String((datum as { month?: string }).month)} / \${yKey}\`);
          },
        },
      ],
    },
    series: [
      {
        type: 'line',
        xKey: 'month',
        yKey: 'sales',
        yName: '売上（万円）',
        marker: { enabled: true, size: 7 },
        interpolation: { type: 'smooth' },
      },
    ],
    axes: [
      { type: 'category', position: 'bottom', title: { text: '月' } },
      { type: 'number', position: 'left', title: { text: '売上（万円）' } },
    ],
    legend: { enabled: false },
  }`,
    ),
);

write(
  'WithAnnotations#17.tsx',
  `/**
 * #17 アノテーション（共通・高度）
 * Enterprise
 */
` +
    fwd(
      `import { monthlyMetrics } from '../data';`,
      `{
    title: { text: 'アノテーション付き売上' },
    subtitle: { text: 'annotations + 初期 horizontal-line=500' },
    data: monthlyMetrics,
    animation: { enabled: true },
    annotations: { enabled: true },
    initialState: {
      annotations: [{ type: 'horizontal-line', value: 500 }],
    },
    series: [
      {
        type: 'line',
        xKey: 'month',
        yKey: 'sales',
        yName: '売上（万円）',
        marker: { enabled: true, size: 8 },
        interpolation: { type: 'smooth' },
        strokeWidth: 3,
      },
    ],
    axes: [
      { type: 'category', position: 'bottom', title: { text: '月' } },
      { type: 'number', position: 'left', title: { text: '売上（万円）' } },
    ],
    legend: { enabled: false },
  }`,
    ),
);

write(
  'WithSync#18.tsx',
  `/**
 * #18 同期（共通・高度）
 * Enterprise
 * 2チャートのズーム連動。secondaryRef で2つ目を親へ渡す
 */
import { forwardRef, useMemo } from 'react';
import type { AgChartInstance, AgChartOptions } from 'ag-charts-community';
import { AgCharts } from 'ag-charts-react';
import { syncSeriesA, syncSeriesB } from '../data';
import type { SyncChartProps } from './types';
import { chartBoxStyle } from './chartStyle';

export default forwardRef<AgChartInstance, SyncChartProps>(function WithSync(
  { secondaryRef },
  ref,
) {
  const primaryOptions = useMemo<AgChartOptions>(
    () => ({
      title: { text: '同期チャート A' },
      subtitle: { text: "sync groupId: 'spike-sync'" },
      data: syncSeriesA,
      animation: { enabled: true },
      zoom: { enabled: true, axes: 'x' },
      sync: { enabled: true, groupId: 'spike-sync', axes: 'x', zoom: true },
      series: [
        {
          type: 'line',
          xKey: 'month',
          yKey: 'revenue',
          yName: '収益',
          marker: { enabled: true, size: 7 },
          interpolation: { type: 'smooth' },
        },
        {
          type: 'line',
          xKey: 'month',
          yKey: 'cost',
          yName: 'コスト',
          marker: { enabled: true, size: 7, shape: 'diamond' },
          interpolation: { type: 'smooth' },
        },
      ],
      axes: [
        { type: 'category', position: 'bottom', title: { text: '月' } },
        { type: 'number', position: 'left', title: { text: '値' } },
      ],
      legend: { position: 'bottom' },
    }),
    [],
  );

  const secondaryOptions = useMemo<AgChartOptions>(
    () => ({
      title: { text: '同期チャート B' },
      subtitle: { text: '同じ sync グループでズーム連動' },
      data: syncSeriesB,
      animation: { enabled: true },
      zoom: { enabled: true, axes: 'x' },
      sync: { enabled: true, groupId: 'spike-sync', axes: 'x', zoom: true },
      series: [
        {
          type: 'line',
          xKey: 'month',
          yKey: 'revenue',
          yName: '収益',
          marker: { enabled: true, size: 7 },
          interpolation: { type: 'smooth' },
        },
        {
          type: 'line',
          xKey: 'month',
          yKey: 'cost',
          yName: 'コスト',
          marker: { enabled: true, size: 7, shape: 'triangle' },
          interpolation: { type: 'smooth' },
        },
      ],
      axes: [
        { type: 'category', position: 'bottom', title: { text: '月' } },
        { type: 'number', position: 'left', title: { text: '値' } },
      ],
      legend: { position: 'bottom' },
    }),
    [],
  );

  return (
    <div className="sync-stack">
      <section className="chart-panel sync-panel">
        <AgCharts ref={ref} options={primaryOptions} style={chartBoxStyle} />
      </section>
      <section className="chart-panel sync-panel">
        <AgCharts ref={secondaryRef} options={secondaryOptions} style={chartBoxStyle} />
      </section>
    </div>
  );
});
`,
);

write(
  'registry.ts',
  `/**
 * # 付きファイル名は Vite の import パスでハッシュ扱いになるため、
 * import.meta.glob で読み込み、ChartId に紐付ける。
 */
import type { ComponentType } from 'react';
import type { AgChartInstance } from 'ag-charts-community';
import type { ChartDemoProps, ChartId, SyncChartProps } from './types';

type AnyChartProps = ChartDemoProps & SyncChartProps;

const modules = import.meta.glob('./*', { eager: true }) as Record<
  string,
  { default: ComponentType<AnyChartProps> }
>;

function pick(suffix: string): ComponentType<AnyChartProps> {
  const entry = Object.entries(modules).find(([key]) => key.includes(suffix));
  if (!entry) {
    throw new Error(\`Chart module not found: \${suffix}\`);
  }
  return entry[1].default;
}

export const chartRegistry: Record<ChartId, ComponentType<AnyChartProps>> = {
  'single-line': pick('SingleLine#1'),
  markers: pick('WithMarkers#2'),
  stroke: pick('WithStroke#3'),
  interpolation: pick('WithInterpolation#4'),
  labels: pick('WithLabels#5'),
  'missing-data': pick('WithMissingData#6'),
  'error-bars': pick('WithErrorBars#7'),
  'multi-line': pick('MultiLine#8'),
  threshold: pick('WithThreshold#9'),
  'dual-axis': pick('WithDualAxis#10'),
  'time-axis': pick('WithTimeAxis#11'),
  'number-x': pick('WithNumberX#12'),
  tooltip: pick('WithTooltip#13'),
  theme: pick('WithTheme#14'),
  'zoom-nav-crosshair': pick('WithZoomNavCrosshair#15'),
  'context-menu': pick('WithContextMenu#16'),
  annotations: pick('WithAnnotations#17'),
  sync: pick('WithSync#18'),
};

export type { AgChartInstance };
`,
);

console.log('done');
