/**
 * #5 ラベル（折れ線固有）
 * Community
 * 一部の点だけ任意文字列＋色付きラベルを表示
 */
import { forwardRef, useMemo } from 'react';
import type { AgChartInstance } from 'ag-charts-community';
import { AgCharts } from 'ag-charts-react';
import { monthlyMetrics } from '../data';
import type { ChartDemoProps } from './types';
import { chartBoxStyle } from './chartStyle';
import { withDefaults } from './withDefaults';

type SalesDatum = (typeof monthlyMetrics)[number];

export default forwardRef<AgChartInstance, ChartDemoProps>(function ChartDemo(_props, ref) {
  const options = useMemo(() => withDefaults({
    title: { text: 'ラベル' },
    data: monthlyMetrics,
    animation: { enabled: true },
    series: [
      {
        type: 'line',
        xKey: 'month',
        yKey: 'sales',
        yName: '売上（万円）',
        marker: { enabled: true, size: 7 },
        label: {
          enabled: true,
          fontWeight: 'bold',
          fontSize: 12,
          formatter: ({ datum, value }) => {
            const row = datum as SalesDatum;
            if (row.month === '1月') return `開始 ${value}`;
            if (row.month === '7月') return 'ピーク注意';
            if (row.month === '12月') return `着地 ${value}`;
            return '';
          },
          itemStyler: ({ datum }) => {
            const row = datum as SalesDatum;
            if (row.month === '1月') return { color: '#0369a1' };
            if (row.month === '7月') return { color: '#c2410c', fontSize: 13 };
            if (row.month === '12月') return { color: '#047857' };
            // それ以外の点はラベル非表示
            return { enabled: false };
          },
        },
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
