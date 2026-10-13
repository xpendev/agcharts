import type { AgChartInstance } from 'ag-charts-community';
import type { ForwardRefExoticComponent, Ref, RefAttributes } from 'react';

export type ChartKind = 'series' | 'common';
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
  | 'sync'
  | 'hover-readout';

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
  tertiaryRef?: Ref<AgChartInstance>;
};

export const chartMeta: ChartMeta[] = [
  { id: 'single-line', n: 1, label: '折れ線（一本）', description: '最小構成の折れ線', kind: 'series', tier: 'Community' },
  { id: 'markers', n: 2, label: 'マーカー', description: '点の形・サイズ・色', kind: 'series', tier: 'Community' },
  { id: 'stroke', n: 3, label: '線種', description: '色・太さ・破線', kind: 'series', tier: 'Community' },
  { id: 'interpolation', n: 4, label: '補間', description: 'linear / smooth / step の比較', kind: 'series', tier: 'Community' },
  { id: 'labels', n: 5, label: 'ラベル', description: '一部の点に任意文字列・色付きラベル', kind: 'series', tier: 'Community' },
  { id: 'missing-data', n: 6, label: '欠損値', description: '同一データでギャップ表示と接続の2通り', kind: 'series', tier: 'Community' },
  { id: 'error-bars', n: 7, label: '誤差範囲', description: 'errorBar で上下限を表示', kind: 'series', tier: 'Enterprise' },
  { id: 'multi-line', n: 8, label: '折れ線（複数）', description: '6系列（補間×2）・高帯 / 中帯 / 低帯', kind: 'series', tier: 'Community' },
  { id: 'threshold', n: 9, label: '閾値ライン', description: 'crossLines の代表オプション（line/range・軸・見た目・ラベル）', kind: 'common', tier: 'Community' },
  { id: 'dual-axis', n: 10, label: '副軸', description: '単位の違う指標を左右軸で表示', kind: 'common', tier: 'Community' },
  { id: 'time-axis', n: 11, label: '時系列軸', description: 'Date + unit-time 軸', kind: 'common', tier: 'Community' },
  { id: 'number-x', n: 12, label: '数値X軸', description: '連続 number 軸上の折れ線', kind: 'common', tier: 'Community' },
  { id: 'tooltip', n: 13, label: 'ツールチップ', description: 'tooltip.renderer で複数項目を任意表示', kind: 'common', tier: 'Community' },
  { id: 'theme', n: 14, label: 'テーマ', description: '組み込みテーマ比較 + カスタムパレット（各3本）', kind: 'common', tier: 'Community' },
  { id: 'zoom-nav-crosshair', n: 15, label: 'Zoom', description: 'Zoom / Navigator / Crosshair', kind: 'common', tier: 'Enterprise' },
  { id: 'context-menu', n: 16, label: 'コンテキストメニュー', description: '右クリックメニュー', kind: 'common', tier: 'Enterprise' },
  { id: 'annotations', n: 17, label: 'アノテーション', description: '画面上への書き込み', kind: 'common', tier: 'Enterprise' },
  { id: 'sync', n: 18, label: '同期', description: '異なる指標3チャートの Zoom 連動', kind: 'common', tier: 'Enterprise' },
  { id: 'hover-readout', n: 19, label: 'ホバー値', description: '縦線位置の各系列の値を別領域へ表示', kind: 'common', tier: 'Community' },
];

export const kindLabel: Record<ChartKind, string> = {
  series: '固有',
  common: '共通',
};
