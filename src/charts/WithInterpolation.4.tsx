/**
 * #4 補間（折れ線固有）
 * Community
 * 同一データを3本重ね、つなぎ方の違いだけを比較する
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
    title: { text: '補間' },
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
  }), []);

  return <AgCharts ref={ref} options={options} style={chartBoxStyle} />;
});
