/**
 * #12 数値X軸（チャート共通）
 * Community
 */
import { forwardRef, useMemo } from 'react';
import type { AgChartInstance } from 'ag-charts-community';
import { AgCharts } from 'ag-charts-react';
import { numericSeries } from '../data';
import type { ChartDemoProps } from './types';
import { chartBoxStyle } from './chartStyle';
import { withDefaults } from './withDefaults';

export default forwardRef<AgChartInstance, ChartDemoProps>(function ChartDemo(_props, ref) {
  const options = useMemo(() => withDefaults({
    title: { text: '数値X軸' },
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
  }), []);

  return <AgCharts ref={ref} options={options} style={chartBoxStyle} />;
});
