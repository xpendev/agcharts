/**
 * #6 欠損値（折れ線固有）
 * Community
 * 同一欠損パターンで「途切れ」と「接続」を見せる。視認用に接続側を縦オフセット
 */
import { forwardRef, useMemo } from 'react';
import type { AgChartInstance } from 'ag-charts-community';
import { AgCharts } from 'ag-charts-react';
import { monthlyWithGaps } from '../data';
import type { ChartDemoProps } from './types';
import { chartBoxStyle } from './chartStyle';
import { withDefaults } from './withDefaults';

/** 比較しやすいよう、接続側だけ +80 して線をずらす（欠損位置は同じ） */
const OFFSET = 80;
const demoData = monthlyWithGaps.map((row) => ({
  month: row.month,
  gap: row.store,
  connected: row.store == null ? null : row.store + OFFSET,
}));

export default forwardRef<AgChartInstance, ChartDemoProps>(function ChartDemo(_props, ref) {
  const options = useMemo(() => withDefaults({
    title: { text: '欠損値' },
    data: demoData,
    animation: { enabled: true },
    series: [
      {
        type: 'line',
        xKey: 'month',
        yKey: 'gap',
        yName: 'ギャップ（途切れ）',
        connectMissingData: false,
        strokeWidth: 3,
        marker: { enabled: true, size: 8, shape: 'circle' },
      },
      {
        type: 'line',
        xKey: 'month',
        yKey: 'connected',
        yName: '接続（前後をつなぐ）',
        connectMissingData: true,
        strokeWidth: 3,
        lineDash: [8, 4],
        marker: { enabled: true, size: 8, shape: 'diamond' },
      },
    ],
    axes: [
      { type: 'category', position: 'bottom', title: { text: '月' } },
      { type: 'number', position: 'left', title: { text: '売上（万円）' } },
    ],
    legend: { position: 'bottom' },
  }), []);

  return <AgCharts ref={ref} options={options} style={chartBoxStyle} />;
});
