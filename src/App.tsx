import { useCallback, useMemo, useRef, useState } from 'react';
import type { AgChartInstance, AgChartOptions } from 'ag-charts-community';
import { AgCharts } from 'ag-charts-react';
import {
  AVAILABLE_YEARS,
  dailySeries,
  measuredSeries,
  monthlyMetrics,
  monthlyWithGaps,
  numericSeries,
  syncSeriesA,
  syncSeriesB,
  yearlyMonthlyMetrics,
  type AvailableYear,
} from './data';
import './App.css';

type ChartId =
  | 'multi-enterprise'
  | 'markers-style'
  | 'interpolation'
  | 'dual-axis'
  | 'missing-data'
  | 'threshold'
  | 'error-bars'
  | 'time-axis'
  | 'number-x'
  | 'tooltip-theme'
  | 'context-menu'
  | 'annotations'
  | 'sync'
  | 'combo';

type TableColumn = {
  key: string;
  label: string;
  format?: (value: unknown) => string;
};

type ChartSource = {
  itemKey: string;
  itemLabel: (row: Record<string, unknown>) => string;
  rows: Record<string, unknown>[];
  columns: TableColumn[];
};

const chartMeta: {
  id: ChartId;
  label: string;
  description: string;
  tier: 'Community' | 'Enterprise';
}[] = [
  {
    id: 'multi-enterprise',
    label: '複数系列 + 操作',
    description: '5系列折れ線。年度選択 + Zoom / Navigator / Crosshair（Enterprise）',
    tier: 'Enterprise',
  },
  {
    id: 'markers-style',
    label: 'マーカー・線種',
    description: '形状・色・破線など見た目のカスタム（Community）',
    tier: 'Community',
  },
  {
    id: 'interpolation',
    label: '補間',
    description: 'linear / smooth / step の比較（Community）',
    tier: 'Community',
  },
  {
    id: 'dual-axis',
    label: '副軸',
    description: '単位の異なる指標を左右軸で重ねる（Community）',
    tier: 'Community',
  },
  {
    id: 'missing-data',
    label: '欠損値',
    description: 'ギャップ表示 vs connectMissingData（Community）',
    tier: 'Community',
  },
  {
    id: 'threshold',
    label: '閾値ライン',
    description: 'crossLines で目標・警戒線を重ねる（Community）',
    tier: 'Community',
  },
  {
    id: 'error-bars',
    label: '誤差範囲',
    description: 'errorBar で信頼区間を表示。サンプルごとに誤差の幅が異なる（Enterprise）',
    tier: 'Enterprise',
  },
  {
    id: 'time-axis',
    label: '時系列軸',
    description: 'Date + unit-time 軸。気温/湿度・副軸・Zoom/Navigator（Community + Enterprise操作）',
    tier: 'Community',
  },
  {
    id: 'number-x',
    label: '数値X軸',
    description: '連続 number 軸上の折れ線（Community）',
    tier: 'Community',
  },
  {
    id: 'tooltip-theme',
    label: 'ツールチップ・テーマ',
    description: 'tooltip.renderer と theme palette の上書き（Community）',
    tier: 'Community',
  },
  {
    id: 'context-menu',
    label: 'コンテキストメニュー',
    description: '右クリックメニュー（カスタム項目）+ Zoom（Enterprise）',
    tier: 'Enterprise',
  },
  {
    id: 'annotations',
    label: 'アノテーション',
    description: 'annotations + 初期 horizontal-line + Zoom（Enterprise）',
    tier: 'Enterprise',
  },
  {
    id: 'sync',
    label: '同期',
    description: '2チャートを sync（x軸・zoom）で連動（Enterprise）',
    tier: 'Enterprise',
  },
  {
    id: 'combo',
    label: '複合（棒+線）',
    description: 'bar + line の組み合わせ確認。売上=棒 / 訪問=線（Community）',
    tier: 'Community',
  },
];

const formatNullable = (value: unknown) =>
  value == null || Number.isNaN(value) ? '—' : String(value);

const formatDateMd = (value: unknown) => {
  if (!(value instanceof Date)) return formatNullable(value);
  return `${value.getMonth() + 1}/${value.getDate()}`;
};

function getSource(chartId: ChartId, year: AvailableYear): ChartSource {
  switch (chartId) {
    case 'multi-enterprise':
      return {
        itemKey: 'month',
        itemLabel: (row) => String(row.month),
        rows: yearlyMonthlyMetrics.filter((row) => row.year === year) as unknown as Record<
          string,
          unknown
        >[],
        columns: [
          { key: 'year', label: '年度' },
          { key: 'month', label: '月' },
          { key: 'sales', label: '売上（万円）' },
          { key: 'conversions', label: 'CV' },
          { key: 'inquiries', label: '問い合わせ' },
          { key: 'renewals', label: '更新' },
          { key: 'trials', label: 'トライアル' },
        ],
      };
    case 'markers-style':
      return {
        itemKey: 'month',
        itemLabel: (row) => String(row.month),
        rows: monthlyMetrics as unknown as Record<string, unknown>[],
        columns: [
          { key: 'month', label: '月' },
          { key: 'sales', label: '売上（万円）' },
          { key: 'conversions', label: 'CV' },
          { key: 'visitors', label: '訪問者' },
        ],
      };
    case 'interpolation':
    case 'threshold':
    case 'annotations':
      return {
        itemKey: 'month',
        itemLabel: (row) => String(row.month),
        rows: monthlyMetrics as unknown as Record<string, unknown>[],
        columns: [
          { key: 'month', label: '月' },
          { key: 'sales', label: '売上（万円）' },
        ],
      };
    case 'dual-axis':
    case 'combo':
      return {
        itemKey: 'month',
        itemLabel: (row) => String(row.month),
        rows: monthlyMetrics as unknown as Record<string, unknown>[],
        columns: [
          { key: 'month', label: '月' },
          { key: 'sales', label: '売上（万円）' },
          { key: 'visitors', label: '訪問者' },
        ],
      };
    case 'missing-data':
      return {
        itemKey: 'month',
        itemLabel: (row) => String(row.month),
        rows: monthlyWithGaps as unknown as Record<string, unknown>[],
        columns: [
          { key: 'month', label: '月' },
          { key: 'online', label: 'オンライン', format: formatNullable },
          { key: 'store', label: '店舗', format: formatNullable },
        ],
      };
    case 'error-bars':
      return {
        itemKey: 'sample',
        itemLabel: (row) => String(row.sample),
        rows: measuredSeries as unknown as Record<string, unknown>[],
        columns: [
          { key: 'sample', label: 'サンプル' },
          { key: 'value', label: '計測値' },
          { key: 'valueLower', label: '下限' },
          { key: 'valueUpper', label: '上限' },
        ],
      };
    case 'time-axis':
      return {
        itemKey: 'date',
        itemLabel: (row) => formatDateMd(row.date),
        rows: dailySeries as unknown as Record<string, unknown>[],
        columns: [
          { key: 'date', label: '日付', format: formatDateMd },
          { key: 'temperature', label: '気温（℃）' },
          { key: 'humidity', label: '湿度（%）' },
        ],
      };
    case 'number-x':
      return {
        itemKey: 'x',
        itemLabel: (row) => String(row.x),
        rows: numericSeries as unknown as Record<string, unknown>[],
        columns: [
          { key: 'x', label: 'X', format: (v) => String(v) },
          { key: 'yA', label: '系列A' },
          { key: 'yB', label: '系列B' },
        ],
      };
    case 'tooltip-theme':
    case 'context-menu':
      return {
        itemKey: 'month',
        itemLabel: (row) => String(row.month),
        rows: monthlyMetrics as unknown as Record<string, unknown>[],
        columns: [
          { key: 'month', label: '月' },
          { key: 'sales', label: '売上（万円）' },
          { key: 'conversions', label: 'CV' },
        ],
      };
    case 'sync':
      return {
        itemKey: 'month',
        itemLabel: (row) => String(row.month),
        rows: syncSeriesA as unknown as Record<string, unknown>[],
        columns: [
          { key: 'month', label: '月' },
          { key: 'revenue', label: '収益' },
          { key: 'cost', label: 'コスト' },
        ],
      };
  }
}

function itemIdOf(row: Record<string, unknown>, itemKey: string): string {
  const value = row[itemKey];
  if (value instanceof Date) return value.toISOString();
  return String(value);
}

function buildOptions(
  chartId: ChartId,
  data: Record<string, unknown>[],
  year: AvailableYear,
): AgChartOptions {
  switch (chartId) {
    case 'multi-enterprise':
      return {
        title: { text: `${year}年 月次KPI推移（5系列）` },
        subtitle: { text: '年度選択 + Zoom / Navigator / Crosshair' },
        data,
        animation: { enabled: true, duration: 700 },
        zoom: { enabled: true, axes: 'x' },
        navigator: { enabled: true, miniChart: { enabled: true } },
        series: [
          {
            type: 'line',
            xKey: 'month',
            yKey: 'sales',
            yName: '売上（万円）',
            marker: { enabled: true, size: 7, shape: 'circle' },
            interpolation: { type: 'smooth' },
            label: { enabled: true },
          },
          {
            type: 'line',
            xKey: 'month',
            yKey: 'conversions',
            yName: 'コンバージョン',
            marker: { enabled: true, size: 7, shape: 'diamond' },
            interpolation: { type: 'smooth' },
          },
          {
            type: 'line',
            xKey: 'month',
            yKey: 'inquiries',
            yName: '問い合わせ',
            marker: { enabled: true, size: 7, shape: 'square' },
            interpolation: { type: 'smooth' },
          },
          {
            type: 'line',
            xKey: 'month',
            yKey: 'renewals',
            yName: '更新',
            marker: { enabled: true, size: 7, shape: 'triangle' },
            interpolation: { type: 'smooth' },
          },
          {
            type: 'line',
            xKey: 'month',
            yKey: 'trials',
            yName: 'トライアル',
            marker: { enabled: true, size: 7, shape: 'cross' },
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
            title: { text: '値' },
            crosshair: { enabled: true, label: { enabled: true } },
          },
        ],
        legend: { position: 'bottom' },
      };

    case 'markers-style':
      return {
        title: { text: 'マーカーと線スタイル' },
        subtitle: { text: 'shape / stroke / lineDash' },
        data,
        animation: { enabled: true },
        series: [
          {
            type: 'line',
            xKey: 'month',
            yKey: 'sales',
            yName: '売上（実線・円）',
            strokeWidth: 3,
            marker: { enabled: true, shape: 'circle', size: 9, strokeWidth: 2 },
          },
          {
            type: 'line',
            xKey: 'month',
            yKey: 'conversions',
            yName: 'CV（破線・菱形）',
            strokeWidth: 2,
            lineDash: [6, 4],
            marker: { enabled: true, shape: 'diamond', size: 10, fill: '#ffa03a' },
          },
          {
            type: 'line',
            xKey: 'month',
            yKey: 'visitors',
            yName: '訪問（点線・四角）',
            strokeWidth: 2,
            lineDash: [2, 4],
            marker: { enabled: true, shape: 'square', size: 7 },
          },
        ],
        axes: [
          { type: 'category', position: 'bottom', title: { text: '月' } },
          {
            type: 'number',
            position: 'left',
            keys: ['sales', 'conversions'],
            title: { text: '売上 / CV' },
          },
          {
            type: 'number',
            position: 'right',
            keys: ['visitors'],
            title: { text: '訪問者' },
          },
        ],
        legend: { position: 'bottom' },
      };

    case 'interpolation':
      return {
        title: { text: '補間タイプの比較（同一データ）' },
        subtitle: { text: 'linear / smooth / step' },
        data,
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
      };

    case 'dual-axis':
      return {
        title: { text: '副軸：売上 × 訪問者' },
        subtitle: { text: 'axes[].keys で系列を左右に割当' },
        data,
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
          {
            type: 'number',
            position: 'left',
            keys: ['sales'],
            title: { text: '売上（万円）' },
          },
          {
            type: 'number',
            position: 'right',
            keys: ['visitors'],
            title: { text: '訪問者数' },
          },
        ],
        legend: { position: 'bottom' },
      };

    case 'missing-data':
      return {
        title: { text: '欠損値の扱い' },
        subtitle: { text: 'store はギャップ、online は connectMissingData' },
        data,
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
      };

    case 'threshold':
      return {
        title: { text: '目標ライン付き売上推移' },
        subtitle: { text: 'axes.crossLines（線・帯）' },
        data,
        animation: { enabled: true },
        series: [
          {
            type: 'line',
            xKey: 'month',
            yKey: 'sales',
            yName: '売上（万円）',
            marker: { enabled: true, size: 8 },
            label: { enabled: true },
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
      };

    case 'error-bars':
      return {
        title: { text: '計測値と誤差範囲' },
        subtitle: { text: '短いバー＝誤差小 / 長いバー＝ばらつき大（Enterprise）' },
        data,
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
              cap: {
                length: 14,
                strokeWidth: 2,
                stroke: '#1e293b',
              },
            },
          },
        ],
        axes: [
          { type: 'category', position: 'bottom', title: { text: 'サンプル' } },
          {
            type: 'number',
            position: 'left',
            title: { text: '値' },
            // 0〜100だと誤差バーが潰れるので、データ付近に合わせる
            min: 15,
            max: 85,
            nice: false,
          },
        ],
        legend: { position: 'bottom' },
      };

    case 'time-axis':
      return {
        title: { text: '気温・湿度の推移' },
        subtitle: { text: 'Date + unit-time / Zoom / Navigator' },
        data,
        animation: { enabled: true },
        zoom: { enabled: true, axes: 'x' },
        navigator: { enabled: true, miniChart: { enabled: true } },
        series: [
          {
            type: 'line',
            xKey: 'date',
            yKey: 'temperature',
            yName: '気温（℃）',
            marker: { enabled: true, size: 7 },
            interpolation: { type: 'smooth' },
          },
          {
            type: 'line',
            xKey: 'date',
            yKey: 'humidity',
            yName: '湿度（%）',
            marker: { enabled: true, size: 7, shape: 'diamond' },
            interpolation: { type: 'smooth' },
          },
        ],
        axes: [
          {
            type: 'unit-time',
            position: 'bottom',
            title: { text: '日付' },
            crosshair: { enabled: true, label: { enabled: true } },
          },
          {
            type: 'number',
            position: 'left',
            keys: ['temperature'],
            title: { text: '気温（℃）' },
          },
          {
            type: 'number',
            position: 'right',
            keys: ['humidity'],
            title: { text: '湿度（%）' },
          },
        ],
        legend: { position: 'bottom' },
      };

    case 'number-x':
      return {
        title: { text: '連続数値 X 軸' },
        subtitle: { text: 'type: number（両軸）' },
        data,
        animation: { enabled: true },
        series: [
          {
            type: 'line',
            xKey: 'x',
            yKey: 'yA',
            yName: '系列A',
            marker: { enabled: true, size: 7 },
          },
          {
            type: 'line',
            xKey: 'x',
            yKey: 'yB',
            yName: '系列B',
            marker: { enabled: true, size: 7, shape: 'square' },
            lineDash: [5, 3],
          },
        ],
        axes: [
          { type: 'number', position: 'bottom', title: { text: 'X' } },
          { type: 'number', position: 'left', title: { text: 'Y' } },
        ],
        legend: { position: 'bottom' },
      };

    case 'tooltip-theme':
      return {
        title: { text: 'カスタムツールチップとテーマ' },
        subtitle: { text: 'tooltip.renderer + theme.palette' },
        data,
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
            tooltip: {
              renderer: ({ datum, yKey, yName }) => ({
                heading: String(datum.month),
                title: String(yName ?? yKey),
                data: [
                  {
                    label: '値',
                    value: `${datum[yKey as 'sales' | 'conversions']} `,
                  },
                ],
              }),
            },
          },
          {
            type: 'line',
            xKey: 'month',
            yKey: 'conversions',
            yName: 'コンバージョン',
            marker: { enabled: true, size: 8, shape: 'diamond' },
            interpolation: { type: 'smooth' },
            tooltip: {
              renderer: ({ datum, yKey, yName }) => ({
                heading: String(datum.month),
                title: String(yName ?? yKey),
                data: [
                  {
                    label: '値',
                    value: String(datum[yKey as 'sales' | 'conversions']),
                  },
                ],
              }),
            },
          },
        ],
        axes: [
          { type: 'category', position: 'bottom', title: { text: '月' } },
          {
            type: 'number',
            position: 'left',
            keys: ['sales'],
            title: { text: '売上（万円）' },
          },
          {
            type: 'number',
            position: 'right',
            keys: ['conversions'],
            title: { text: 'CV' },
          },
        ],
        legend: { position: 'bottom' },
      };

    case 'context-menu':
      return {
        title: { text: 'コンテキストメニュー' },
        subtitle: { text: '右クリックでカスタム操作 + Zoom' },
        data,
        animation: { enabled: true },
        zoom: { enabled: true, axes: 'x' },
        contextMenu: {
          enabled: true,
          items: [
            'zoom-to-cursor',
            'pan-to-cursor',
            'reset-zoom',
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
                window.alert(`${String((datum as { month?: string }).month)} / ${yKey}`);
              },
            },
            'separator',
            'download',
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
          {
            type: 'line',
            xKey: 'month',
            yKey: 'conversions',
            yName: 'CV',
            marker: { enabled: true, size: 7, shape: 'diamond' },
            interpolation: { type: 'smooth' },
          },
        ],
        axes: [
          { type: 'category', position: 'bottom', title: { text: '月' } },
          { type: 'number', position: 'left', title: { text: '値' } },
        ],
        legend: { position: 'bottom' },
      };

    case 'annotations':
      return {
        title: { text: 'アノテーション付き売上' },
        subtitle: { text: 'annotations + initialState horizontal-line=500' },
        data,
        animation: { enabled: true },
        zoom: { enabled: true, axes: 'x' },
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
      };

    case 'sync':
      return {
        title: { text: '同期チャート A（収益・コスト）' },
        subtitle: { text: "sync groupId: 'spike-sync'" },
        data,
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
      };

    case 'combo':
      return {
        title: { text: '複合：棒（売上）+ 折れ線（訪問）' },
        subtitle: { text: 'bar + line（折れ線確認用に棒系列を含む）' },
        data,
        animation: { enabled: true },
        series: [
          {
            type: 'bar',
            xKey: 'month',
            yKey: 'sales',
            yName: '売上（万円）',
          },
          {
            type: 'line',
            xKey: 'month',
            yKey: 'visitors',
            yName: '訪問者数',
            marker: { enabled: true, size: 7 },
            interpolation: { type: 'smooth' },
          },
        ],
        axes: [
          { type: 'category', position: 'bottom', title: { text: '月' } },
          {
            type: 'number',
            position: 'left',
            keys: ['sales'],
            title: { text: '売上（万円）' },
          },
          {
            type: 'number',
            position: 'right',
            keys: ['visitors'],
            title: { text: '訪問者数' },
          },
        ],
        legend: { position: 'bottom' },
      };
  }
}

function buildSyncSecondaryOptions(data: Record<string, unknown>[]): AgChartOptions {
  return {
    title: { text: '同期チャート B（収益・コスト）' },
    subtitle: { text: '同じ sync グループでズーム連動' },
    data,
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
  };
}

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

function initialSelection(chartId: ChartId, year: AvailableYear): Record<string, boolean> {
  const source = getSource(chartId, year);
  return Object.fromEntries(
    source.rows.map((row) => [itemIdOf(row, source.itemKey), true]),
  );
}

export default function App() {
  const [active, setActive] = useState<ChartId>('multi-enterprise');
  const [selectedYear, setSelectedYear] = useState<AvailableYear>(2026);
  const [viewMode, setViewMode] = useState<'chart' | 'table'>('chart');
  const [exportBusy, setExportBusy] = useState(false);
  const [exportMessage, setExportMessage] = useState<string | null>(null);
  const [selectionByChart, setSelectionByChart] = useState<Record<ChartId, Record<string, boolean>>>(
    () =>
      Object.fromEntries(
        chartMeta.map((c) => [c.id, initialSelection(c.id, 2026)]),
      ) as Record<ChartId, Record<string, boolean>>,
  );
  const chartRef = useRef<AgChartInstance | null>(null);
  const syncSecondaryChartRef = useRef<AgChartInstance | null>(null);

  const source = useMemo(() => getSource(active, selectedYear), [active, selectedYear]);
  const selected = selectionByChart[active];

  const filteredData = useMemo(
    () => source.rows.filter((row) => selected[itemIdOf(row, source.itemKey)]),
    [source, selected],
  );

  const options = useMemo(
    () => buildOptions(active, filteredData, selectedYear),
    [active, filteredData, selectedYear],
  );

  const syncSecondaryData = useMemo(() => {
    if (active !== 'sync') return [];
    const months = new Set(filteredData.map((row) => String(row.month)));
    return syncSeriesB.filter((row) => months.has(row.month)) as unknown as Record<
      string,
      unknown
    >[];
  }, [active, filteredData]);

  const syncSecondaryOptions = useMemo(
    () => (active === 'sync' ? buildSyncSecondaryOptions(syncSecondaryData) : null),
    [active, syncSecondaryData],
  );

  const meta = chartMeta.find((c) => c.id === active)!;
  const selectedCount = filteredData.length;
  const showYearSelect = active === 'multi-enterprise';

  const onYearChange = useCallback((year: AvailableYear) => {
    setSelectedYear(year);
  }, []);

  const toggleItem = useCallback(
    (id: string) => {
      setSelectionByChart((prev) => ({
        ...prev,
        [active]: {
          ...prev[active],
          [id]: !prev[active][id],
        },
      }));
    },
    [active],
  );

  const setAll = useCallback(
    (value: boolean) => {
      setSelectionByChart((prev) => ({
        ...prev,
        [active]: Object.fromEntries(source.rows.map((row) => [itemIdOf(row, source.itemKey), value])),
      }));
    },
    [active, source],
  );

  const resolvePrimaryChart = useCallback((): AgChartInstance | null => {
    return chartRef.current;
  }, []);

  const handleDownloadPng = useCallback(async () => {
    const chart = resolvePrimaryChart();
    if (!chart) {
      setExportMessage('グラフの準備ができていません。少し待ってから再試行してください。');
      return;
    }

    setExportBusy(true);
    setExportMessage(null);
    try {
      const base = safeFileName(meta.label);
      await downloadChartPng(chart, base);
      if (active === 'sync' && syncSecondaryChartRef.current) {
        await downloadChartPng(syncSecondaryChartRef.current, `${base}-B`);
        setExportMessage('表示中の2つのグラフをPNGでダウンロードしました。');
      } else {
        setExportMessage('表示中のグラフをPNGでダウンロードしました。');
      }
    } catch (error) {
      console.error(error);
      setExportMessage('PNGダウンロードに失敗しました。');
    } finally {
      setExportBusy(false);
    }
  }, [active, meta.label, resolvePrimaryChart]);

  const handleCopyClipboard = useCallback(async () => {
    const chart = resolvePrimaryChart();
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
  }, [active, resolvePrimaryChart]);

  return (
    <div className="app">
      <header className="header">
        <div>
          <p className="eyebrow">AG Charts Spike</p>
          <h1>折れ線グラフでできること</h1>
          <p className="lede">
            ag-charts-community / enterprise / react（v12）の折れ線表現サンプル。
            グラフと数表はタブで切り替えられます。
          </p>
        </div>
        <div className="docs-links">
          <a className="docs-link secondary" href="/docs/GUIDE_FOR_BEGINNERS.md" target="_blank" rel="noreferrer">
            はじめての方向け
          </a>
          <a className="docs-link" href="/docs/EVALUATION.md" target="_blank" rel="noreferrer">
            評価ドキュメント
          </a>
        </div>
      </header>

      <nav className="tabs" aria-label="折れ線の表現">
        {chartMeta.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === active ? 'tab active' : 'tab'}
            onClick={() => {
              setActive(item.id);
              setExportMessage(null);
            }}
          >
            <span>{item.label}</span>
            <span className={item.tier === 'Enterprise' ? 'tier ent' : 'tier'}>{item.tier}</span>
          </button>
        ))}
      </nav>

      <p className="chart-desc">{meta.description}</p>

      {showYearSelect && (
        <div className="year-select-row">
          <label htmlFor="year-select">
            年度
            <select
              id="year-select"
              value={selectedYear}
              onChange={(e) => onYearChange(Number(e.target.value) as AvailableYear)}
            >
              {AVAILABLE_YEARS.map((year) => (
                <option key={year} value={year}>
                  {year}年
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      <div className="view-tabs" role="tablist" aria-label="表示切替">
        <button
          type="button"
          role="tab"
          aria-selected={viewMode === 'chart'}
          className={viewMode === 'chart' ? 'view-tab active' : 'view-tab'}
          onClick={() => setViewMode('chart')}
        >
          グラフ
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={viewMode === 'table'}
          className={viewMode === 'table' ? 'view-tab active' : 'view-tab'}
          onClick={() => setViewMode('table')}
        >
          数表
        </button>
      </div>

      {viewMode === 'chart' ? (
        <>
          <div className="export-bar">
            <div className="export-actions">
              <button type="button" disabled={exportBusy} onClick={() => void handleDownloadPng()}>
                PNGダウンロード
              </button>
              <button type="button" disabled={exportBusy} onClick={() => void handleCopyClipboard()}>
                クリップボードにコピー
              </button>
            </div>
            {exportMessage && <p className="export-message">{exportMessage}</p>}
          </div>
          {active === 'sync' && syncSecondaryOptions ? (
            <div className="sync-stack" role="tabpanel" aria-label="同期グラフ">
              <section className="chart-panel sync-panel">
                <AgCharts
                  key={`sync-a-${selectedCount}`}
                  ref={chartRef}
                  options={options}
                  style={{ width: '100%', height: '100%' }}
                />
              </section>
              <section className="chart-panel sync-panel">
                <AgCharts
                  key={`sync-b-${selectedCount}`}
                  ref={syncSecondaryChartRef}
                  options={syncSecondaryOptions}
                  style={{ width: '100%', height: '100%' }}
                />
              </section>
            </div>
          ) : (
            <section className="chart-panel" role="tabpanel" aria-label="グラフ">
              <AgCharts
                key={`${active}-${showYearSelect ? selectedYear : 'na'}`}
                ref={chartRef}
                options={options}
                style={{ width: '100%', height: '100%' }}
              />
            </section>
          )}
        </>
      ) : (
        <section className="data-panel" role="tabpanel" aria-label="数表">
          <div className="data-panel-header">
            <h2>項目選択・数表{showYearSelect ? `（${selectedYear}年）` : ''}</h2>
            <p>
              表示中 {selectedCount} / {source.rows.length} 件
            </p>
            <div className="bulk-actions">
              <button type="button" onClick={() => setAll(true)}>
                全選択
              </button>
              <button type="button" onClick={() => setAll(false)}>
                全解除
              </button>
            </div>
          </div>

          <div className="item-checks">
            {source.rows.map((row) => {
              const id = itemIdOf(row, source.itemKey);
              return (
                <label key={id} className={selected[id] ? 'item-check on' : 'item-check'}>
                  <input
                    type="checkbox"
                    checked={Boolean(selected[id])}
                    onChange={() => toggleItem(id)}
                  />
                  <span>{source.itemLabel(row)}</span>
                </label>
              );
            })}
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">表示</th>
                  {source.columns.map((col) => (
                    <th key={col.key} scope="col">
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {source.rows.map((row) => {
                  const id = itemIdOf(row, source.itemKey);
                  const on = Boolean(selected[id]);
                  return (
                    <tr key={id} className={on ? undefined : 'row-off'}>
                      <td>
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() => toggleItem(id)}
                          aria-label={`${source.itemLabel(row)} を表示`}
                        />
                      </td>
                      {source.columns.map((col) => (
                        <td key={col.key}>
                          {col.format ? col.format(row[col.key]) : formatNullable(row[col.key])}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <footer className="footer">
        <span>折れ線シリーズ（type: line）中心のデモ</span>
        <span>詳細は docs/GUIDE_FOR_BEGINNERS.md / EVALUATION.md</span>
      </footer>
    </div>
  );
}
