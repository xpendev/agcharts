/**
 * #13 ツールチップ（チャート共通）
 * Community
 * tooltip.renderer で表示内容を任意に組み立てる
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
    title: { text: 'ツールチップ' },
    data: monthlyMetrics,
    animation: { enabled: true },
    series: [
      {
        type: 'line',
        xKey: 'month',
        yKey: 'sales',
        yName: '売上（万円）',
        marker: { enabled: true, size: 8 },
        interpolation: { type: 'smooth' },
        tooltip: {
          renderer: ({ datum }) => {
            const row = datum as SalesDatum;
            const perVisitor =
              row.visitors > 0 ? (row.sales / row.visitors).toFixed(3) : '—';
            return {
              heading: `${row.month} の詳細`,
              title: '月次KPI',
              data: [
                { label: '売上', value: `${row.sales} 万円` },
                { label: '訪問者', value: `${row.visitors.toLocaleString()} 人` },
                { label: 'CV', value: `${row.conversions} 件` },
                { label: '問い合わせ', value: `${row.inquiries} 件` },
                { label: '更新', value: `${row.renewals} 件` },
                { label: 'トライアル', value: `${row.trials} 件` },
                { label: '売上/訪問', value: `${perVisitor} 万円/人` },
              ],
            };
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
