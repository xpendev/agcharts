/**
 * #3 線種（折れ線固有）
 * Community
 * 実線・破線・点線を並べて比較（lineDash で表現）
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
    title: { text: '線種' },
    data: monthlyMetrics,
    animation: { enabled: true },
    series: [
      {
        type: 'line',
        xKey: 'month',
        yKey: 'sales',
        yName: '実線（売上）',
        strokeWidth: 3,
        marker: { enabled: false },
      },
      {
        type: 'line',
        xKey: 'month',
        yKey: 'conversions',
        yName: '破線（CV）',
        strokeWidth: 3,
        lineDash: [10, 6],
        marker: { enabled: false },
      },
      {
        type: 'line',
        xKey: 'month',
        yKey: 'inquiries',
        yName: '点線（問い合わせ）',
        strokeWidth: 3,
        lineDash: [2, 4],
        marker: { enabled: false },
      },
    ],
    axes: [
      { type: 'category', position: 'bottom', title: { text: '月' } },
      { type: 'number', position: 'left', title: { text: '値' } },
    ],
    legend: { position: 'bottom' },
  }), []);

  return <AgCharts ref={ref} options={options} style={chartBoxStyle} />;
});
