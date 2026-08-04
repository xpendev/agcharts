/**
 * #11 時系列軸（チャート共通）
 * Community
 */
import { forwardRef, useMemo } from 'react';
import type { AgChartInstance } from 'ag-charts-community';
import { AgCharts } from 'ag-charts-react';
import { dailySeries } from '../data';
import type { ChartDemoProps } from './types';
import { chartBoxStyle } from './chartStyle';
import { withDefaults } from './withDefaults';

export default forwardRef<AgChartInstance, ChartDemoProps>(function ChartDemo(_props, ref) {
  const options = useMemo(() => withDefaults({
    title: { text: '時系列軸' },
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
  }), []);

  return <AgCharts ref={ref} options={options} style={chartBoxStyle} />;
});
