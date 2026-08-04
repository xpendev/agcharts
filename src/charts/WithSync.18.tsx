/**
 * #18 同期（共通）
 * Enterprise
 * 同じ月軸・異なる指標の3チャートを Zoom 連動
 */
import { forwardRef, useMemo } from 'react';
import type { AgChartInstance } from 'ag-charts-community';
import { AgCharts } from 'ag-charts-react';
import { syncConversions, syncSales, syncVisitors } from '../data';
import type { SyncChartProps } from './types';
import { chartBoxStyle, syncPanelStyle, syncStackStyle } from './chartStyle';
import { withDefaults } from './withDefaults';

const SYNC_GROUP = 'spike-sync';

export default forwardRef<AgChartInstance, SyncChartProps>(function WithSync(
  { secondaryRef, tertiaryRef },
  ref,
) {
  const salesOptions = useMemo(
    () =>
      withDefaults({
        title: { text: '同期' },
        data: syncSales,
        animation: { enabled: true },
        zoom: { enabled: true, axes: 'x' },
        sync: { enabled: true, groupId: SYNC_GROUP, axes: 'x', zoom: true },
        series: [
          {
            type: 'line',
            xKey: 'month',
            yKey: 'sales',
            yName: '売上',
            marker: { enabled: true, size: 7 },
            interpolation: { type: 'smooth' },
            strokeWidth: 2.5,
          },
        ],
        axes: [
          { type: 'category', position: 'bottom', title: { text: '月' } },
          { type: 'number', position: 'left', title: { text: '万円' } },
        ],
        legend: { enabled: false },
      }),
    [],
  );

  const visitorsOptions = useMemo(
    () =>
      withDefaults({
        title: { text: '同期' },
        data: syncVisitors,
        animation: { enabled: true },
        zoom: { enabled: true, axes: 'x' },
        sync: { enabled: true, groupId: SYNC_GROUP, axes: 'x', zoom: true },
        series: [
          {
            type: 'line',
            xKey: 'month',
            yKey: 'visitors',
            yName: '訪問者',
            marker: { enabled: true, size: 7, shape: 'diamond' },
            interpolation: { type: 'smooth' },
            strokeWidth: 2.5,
          },
        ],
        axes: [
          { type: 'category', position: 'bottom', title: { text: '月' } },
          { type: 'number', position: 'left', title: { text: '人' } },
        ],
        legend: { enabled: false },
      }),
    [],
  );

  const conversionsOptions = useMemo(
    () =>
      withDefaults({
        title: { text: '同期' },
        data: syncConversions,
        animation: { enabled: true },
        zoom: { enabled: true, axes: 'x' },
        sync: { enabled: true, groupId: SYNC_GROUP, axes: 'x', zoom: true },
        series: [
          {
            type: 'line',
            xKey: 'month',
            yKey: 'conversions',
            yName: 'CV',
            marker: { enabled: true, size: 7, shape: 'square' },
            interpolation: { type: 'smooth' },
            strokeWidth: 2.5,
          },
        ],
        axes: [
          { type: 'category', position: 'bottom', title: { text: '月' } },
          { type: 'number', position: 'left', title: { text: '件' } },
        ],
        legend: { enabled: false },
      }),
    [],
  );

  return (
    <div style={syncStackStyle}>
      <section style={syncPanelStyle}>
        <AgCharts ref={ref} options={salesOptions} style={chartBoxStyle} />
      </section>
      <section style={syncPanelStyle}>
        <AgCharts ref={secondaryRef} options={visitorsOptions} style={chartBoxStyle} />
      </section>
      <section style={syncPanelStyle}>
        <AgCharts ref={tertiaryRef} options={conversionsOptions} style={chartBoxStyle} />
      </section>
    </div>
  );
});
