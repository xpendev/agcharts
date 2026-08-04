/**
 * #2 マーカー（折れ線固有）
 * Community
 * 組み込み shape を系列ごとに変えて比較
 * （circle / diamond / square / triangle / cross / plus。カスタム shape も可だが本デモでは省略）
 */
import { forwardRef, useMemo } from 'react';
import type { AgChartInstance } from 'ag-charts-community';
import { AgCharts } from 'ag-charts-react';
import { monthlyMetrics } from '../data';
import type { ChartDemoProps } from './types';
import { chartBoxStyle } from './chartStyle';
import { withDefaults } from './withDefaults';

export default forwardRef<AgChartInstance, ChartDemoProps>(function ChartDemo(_props, ref) {
  const options = useMemo(() => withDefaults({
    title: { text: 'マーカー' },
    data: monthlyMetrics,
    animation: { enabled: true },
    series: [
      {
        type: 'line',
        xKey: 'month',
        yKey: 'sales',
        yName: 'circle（売上）',
        marker: { enabled: true, shape: 'circle', size: 9 },
      },
      {
        type: 'line',
        xKey: 'month',
        yKey: 'conversions',
        yName: 'diamond（CV）',
        marker: { enabled: true, shape: 'diamond', size: 9 },
      },
      {
        type: 'line',
        xKey: 'month',
        yKey: 'inquiries',
        yName: 'square（問い合わせ）',
        marker: { enabled: true, shape: 'square', size: 9 },
      },
      {
        type: 'line',
        xKey: 'month',
        yKey: 'renewals',
        yName: 'triangle（更新）',
        marker: { enabled: true, shape: 'triangle', size: 9 },
      },
      {
        type: 'line',
        xKey: 'month',
        yKey: 'trials',
        yName: 'cross（トライアル）',
        marker: { enabled: true, shape: 'cross', size: 9 },
      },
      {
        type: 'line',
        xKey: 'month',
        yKey: 'visitors',
        yName: 'plus（訪問）',
        marker: { enabled: true, shape: 'plus', size: 9 },
      },
    ],
    axes: [
      { type: 'category', position: 'bottom', title: { text: '月' } },
      {
        type: 'number',
        position: 'left',
        keys: ['sales', 'conversions', 'inquiries', 'renewals', 'trials'],
        title: { text: 'KPI' },
      },
      {
        type: 'number',
        position: 'right',
        keys: ['visitors'],
        title: { text: '訪問者' },
      },
    ],
    legend: { position: 'bottom' },
  }), []);

  return <AgCharts ref={ref} options={options} style={chartBoxStyle} />;
});
