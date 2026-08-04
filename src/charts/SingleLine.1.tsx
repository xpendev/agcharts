/**
 * #1 折れ線（一本）（折れ線固有・最小構成）
 * Community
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
    title: { text: '折れ線（一本）' },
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
  }), []);

  return <AgCharts ref={ref} options={options} style={chartBoxStyle} />;
});
