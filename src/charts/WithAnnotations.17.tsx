/**
 * #17 アノテーション（共通）
 * Enterprise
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
    title: { text: 'アノテーション' },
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
  }), []);

  return <AgCharts ref={ref} options={options} style={chartBoxStyle} />;
});
