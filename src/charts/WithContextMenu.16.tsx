/**
 * #16 コンテキストメニュー（共通）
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
    title: { text: 'コンテキストメニュー' },
    data: monthlyMetrics,
    animation: { enabled: true },
    contextMenu: {
      enabled: true,
      items: [
        'download',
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
    ],
    axes: [
      { type: 'category', position: 'bottom', title: { text: '月' } },
      { type: 'number', position: 'left', title: { text: '売上（万円）' } },
    ],
    legend: { enabled: false },
  }), []);

  return <AgCharts ref={ref} options={options} style={chartBoxStyle} />;
});
