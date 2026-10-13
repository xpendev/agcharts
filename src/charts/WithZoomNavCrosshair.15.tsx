/**
 * #15 Zoom / Navigator / Crosshair（共通）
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
    title: { text: 'Zoom' },
    data: monthlyMetrics,
    animation: { enabled: true },
    zoom: {
      enabled: true,
      axes: 'x',
      enableScrolling: false, // ホイールで拡大
      enablePanning: false, //  拡大中にドラッグで移動可否
      enableSelecting: false, // 範囲をドラッグして拡大
      enableDoubleClickToReset: false, //  ダブルクリックで全体表示に戻す
      buttons: { enabled: false }, // 拡大・縮小ボタン
    },
    navigator: { enabled: true, miniChart: { enabled: true } },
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
      {
        type: 'category',
        position: 'bottom',
        title: { text: '月' },
        crosshair: { enabled: true, label: { enabled: true } },
      },
      {
        type: 'number',
        position: 'left',
        title: { text: '売上（万円）' },
        crosshair: { enabled: true, label: { enabled: true } },
      },
    ],
    legend: { enabled: false },
  }), []);

  return <AgCharts ref={ref} options={options} style={chartBoxStyle} />;
});
