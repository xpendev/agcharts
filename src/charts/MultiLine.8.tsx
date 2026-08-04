/**
 * #8 折れ線（複数）（折れ線固有）
 * Community
 * 6系列 = 補間3種×2。高帯 / 中帯 / 低帯で推移
 */
import { forwardRef, useMemo } from 'react';
import type { AgChartInstance } from 'ag-charts-community';
import { AgCharts } from 'ag-charts-react';
import { monthlyMetrics } from '../data';
import type { ChartDemoProps } from './types';
import { chartBoxStyle } from './chartStyle';
import { withDefaults } from './withDefaults';

const multiLineData = monthlyMetrics.map((_, i) => {
  // 月ごとの変化を大きくする（帯は概ね維持）
  const zigzag = i % 2 === 0 ? 1 : -1;
  const swing = zigzag * (55 + (i % 4) * 18);
  const wave = Math.round(Math.sin(i * 0.9) * 70);
  const stepBump = (i % 3) * 35 - 35;
  return {
    month: monthlyMetrics[i].month,
    // 高帯 〜700–1000
    highLinear: Math.min(1000, Math.max(700, Math.round(880 + swing + wave * 0.6))),
    highSmooth: Math.min(1000, Math.max(680, Math.round(840 - swing * 0.9 + wave))),
    // 中帯 〜280–650
    midStep: Math.min(650, Math.max(280, Math.round(480 + swing + stepBump))),
    midLinear: Math.min(620, Math.max(250, Math.round(450 - swing * 0.85 + wave * 0.7))),
    // 低帯 〜30–280
    lowSmooth: Math.min(280, Math.max(30, Math.round(150 + swing * 0.55 + wave * 0.5))),
    lowStep: Math.min(260, Math.max(20, Math.round(120 - swing * 0.45 + stepBump * 0.8))),
  };
});

export default forwardRef<AgChartInstance, ChartDemoProps>(function ChartDemo(_props, ref) {
  const options = useMemo(() => withDefaults({
    title: { text: '折れ線（複数）' },
    data: multiLineData,
    animation: { enabled: true },
    series: [
      {
        type: 'line',
        xKey: 'month',
        yKey: 'highLinear',
        yName: '高・linear',
        stroke: '#2563eb',
        strokeWidth: 2,
        interpolation: { type: 'linear' },
        marker: { enabled: true, shape: 'circle', size: 7, fill: '#2563eb' },
      },
      {
        type: 'line',
        xKey: 'month',
        yKey: 'highSmooth',
        yName: '高・smooth',
        stroke: '#dc2626',
        strokeWidth: 3,
        interpolation: { type: 'smooth' },
        marker: { enabled: true, shape: 'diamond', size: 8, fill: '#dc2626' },
      },
      {
        type: 'line',
        xKey: 'month',
        yKey: 'midStep',
        yName: '中・step',
        stroke: '#16a34a',
        strokeWidth: 1,
        interpolation: { type: 'step' },
        marker: { enabled: true, shape: 'square', size: 7, fill: '#16a34a' },
      },
      {
        type: 'line',
        xKey: 'month',
        yKey: 'midLinear',
        yName: '中・linear',
        stroke: '#ca8a04',
        strokeWidth: 6,
        interpolation: { type: 'linear' },
        marker: { enabled: true, shape: 'triangle', size: 8, fill: '#ca8a04' },
      },
      {
        type: 'line',
        xKey: 'month',
        yKey: 'lowSmooth',
        yName: '低・smooth',
        stroke: '#9333ea',
        strokeWidth: 2,
        interpolation: { type: 'smooth' },
        marker: { enabled: true, shape: 'cross', size: 8, fill: '#9333ea' },
      },
      {
        type: 'line',
        xKey: 'month',
        yKey: 'lowStep',
        yName: '低・step',
        stroke: '#0891b2',
        strokeWidth: 3,
        interpolation: { type: 'step' },
        marker: { enabled: true, shape: 'plus', size: 8, fill: '#0891b2' },
      },
    ],
    axes: [
      { type: 'category', position: 'bottom', title: { text: '月' } },
      { type: 'number', position: 'left', title: { text: '値' }, min: 0, max: 1000 },
    ],
    legend: { position: 'bottom' },
  }), []);

  return <AgCharts ref={ref} options={options} style={chartBoxStyle} />;
});
