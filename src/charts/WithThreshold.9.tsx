/**
 * #9 閾値ライン / Cross Lines（チャート共通）
 * Community
 * crossLines の代表オプションをまとめて見せる（line / range、縦軸・横軸、見た目・ラベル）
 */
import { forwardRef, useMemo } from 'react';
import type { AgChartInstance, AgChartOptions } from 'ag-charts-community';
import { AgCharts } from 'ag-charts-react';
import { monthlyMetrics } from '../data';
import type { ChartDemoProps } from './types';
import { chartBoxStyle } from './chartStyle';
import { withDefaults } from './withDefaults';

export default forwardRef<AgChartInstance, ChartDemoProps>(function ChartDemo(_props, ref) {
  const options = useMemo(() => withDefaults({
    title: { text: '閾値ライン' },
    data: monthlyMetrics,
    animation: { enabled: true },
    series: [
      {
        type: 'line',
        xKey: 'month',
        yKey: 'sales',
        yName: '売上（万円）',
        marker: { enabled: true, size: 7 },
        interpolation: { type: 'smooth' },
        strokeWidth: 2.5,
      },
    ],
    axes: [
      {
        type: 'category',
        position: 'bottom',
        title: { text: '月' },
        crossLines: [
          {
            // 横軸の帯（期間）
            type: 'range',
            range: ['6月', '8月'],
            fill: '#f59e0b',
            fillOpacity: 0.12,
            stroke: '#d97706',
            strokeWidth: 1,
            strokeOpacity: 0.6,
            label: {
              enabled: true,
              text: '繁忙期（横軸 range）',
              position: 'inside-top',
              color: '#92400e',
              fontSize: 11,
              fontWeight: 'bold',
              padding: 6,
            },
          },
        ],
      },
      {
        type: 'number',
        position: 'left',
        title: { text: '売上（万円）' },
        crossLines: [
          {
            // 実線のしきい値
            type: 'line',
            value: 700,
            enabled: true,
            stroke: '#dc2626',
            strokeWidth: 2,
            strokeOpacity: 1,
            label: {
              text: '警戒 700（実線）',
              position: 'right',
              color: '#dc2626',
              fontSize: 12,
              fontWeight: 'bold',
              padding: 4,
            },
          },
          {
            // 破線のしきい値
            type: 'line',
            value: 600,
            stroke: '#2563eb',
            strokeWidth: 2,
            lineDash: [8, 4],
            label: {
              text: '目標 600（破線）',
              position: 'right',
              color: '#1d4ed8',
              fontSize: 12,
              fontWeight: 'bold',
              padding: 4,
            },
          },
          {
            // 縦軸の帯（低迷）
            type: 'range',
            range: [300, 420],
            fill: '#64748b',
            fillOpacity: 0.14,
            strokeWidth: 0,
            label: {
              text: '低迷帯（縦軸 range）',
              position: 'inside-left',
              color: '#334155',
              fontSize: 11,
              fontStyle: 'italic',
              padding: 6,
            },
          },
          {
            // 縦軸の帯（好調）
            type: 'range',
            range: [750, 900],
            fill: '#22c55e',
            fillOpacity: 0.1,
            stroke: '#16a34a',
            strokeWidth: 1,
            lineDash: [2, 3],
            label: {
              text: '好調帯',
              position: 'inside-top-right',
              color: '#15803d',
              fontSize: 11,
              fontWeight: 'bold',
              padding: 4,
            },
          },
        ],
      },
    ],
    legend: { enabled: false },
  } as AgChartOptions), []);

  return <AgCharts ref={ref} options={options} style={chartBoxStyle} />;
});
