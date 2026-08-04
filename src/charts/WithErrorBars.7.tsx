/**
 * #7 誤差範囲（折れ線固有）
 * Enterprise
 */
import { forwardRef, useMemo } from 'react';
import type { AgChartInstance } from 'ag-charts-community';
import { AgCharts } from 'ag-charts-react';
import { measuredSeries } from '../data';
import type { ChartDemoProps } from './types';
import { chartBoxStyle } from './chartStyle';
import { withDefaults } from './withDefaults';

export default forwardRef<AgChartInstance, ChartDemoProps>(function ChartDemo(_props, ref) {
  const options = useMemo(() => withDefaults({
    title: { text: '誤差範囲' },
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
  }), []);

  return <AgCharts ref={ref} options={options} style={chartBoxStyle} />;
});
