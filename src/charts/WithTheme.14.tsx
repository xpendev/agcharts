/**
 * #14 テーマ（チャート共通）
 * Community
 * 組み込みテーマの違い + カスタムパレットを、複数折れ線で比較
 */
import { forwardRef, useMemo } from 'react';
import type { AgChartInstance, AgChartOptions, AgChartThemeName } from 'ag-charts-community';
import { AgCharts } from 'ag-charts-react';
import { monthlyMetrics } from '../data';
import type { ChartDemoProps } from './types';
import { chartBoxStyle, syncPanelStyle, syncStackStyle } from './chartStyle';
import { withDefaults } from './withDefaults';

const themeSeries = [
  {
    type: 'line' as const,
    xKey: 'month',
    yKey: 'sales',
    yName: '売上',
    marker: { enabled: true, size: 6 },
    strokeWidth: 2,
  },
  {
    type: 'line' as const,
    xKey: 'month',
    yKey: 'conversions',
    yName: 'CV',
    marker: { enabled: true, size: 6, shape: 'diamond' as const },
    strokeWidth: 2,
  },
  {
    type: 'line' as const,
    xKey: 'month',
    yKey: 'inquiries',
    yName: '問い合わせ',
    marker: { enabled: true, size: 6, shape: 'square' as const },
    strokeWidth: 2,
  },
];

function buildThemeOptions(
  title: string,
  theme: AgChartThemeName | AgChartOptions['theme'],
): AgChartOptions {
  return withDefaults({
    title: { text: title },
    data: monthlyMetrics,
    animation: { enabled: false },
    theme,
    series: themeSeries,
    axes: [
      { type: 'category', position: 'bottom', title: { text: '月' } },
      { type: 'number', position: 'left', title: { text: '値' } },
    ],
    legend: { position: 'bottom' },
  });
}

const builtInThemes: { title: string; theme: AgChartThemeName }[] = [
  { title: 'ag-default（標準）', theme: 'ag-default' },
  { title: 'ag-sheets', theme: 'ag-sheets' },
  { title: 'ag-polychroma', theme: 'ag-polychroma' },
  { title: 'ag-vivid', theme: 'ag-vivid' },
  { title: 'ag-material', theme: 'ag-material' },
];

const customTheme = {
  baseTheme: 'ag-default' as const,
  palette: {
    fills: ['#0d7377', '#e84545', '#f9a825'],
    strokes: ['#0d7377', '#e84545', '#f9a825'],
  },
};

export default forwardRef<AgChartInstance, ChartDemoProps>(function ChartDemo(_props, ref) {
  const builtInOptions = useMemo(
    () => builtInThemes.map((item) => buildThemeOptions(item.title, item.theme)),
    [],
  );

  const customOptions = useMemo(
    () => buildThemeOptions('カスタム（palette 上書き）', customTheme),
    [],
  );

  return (
    <div style={syncStackStyle}>
      {builtInOptions.map((options, index) => (
        <section key={builtInThemes[index].theme} style={syncPanelStyle}>
          <AgCharts
            ref={index === 0 ? ref : undefined}
            options={options}
            style={chartBoxStyle}
          />
        </section>
      ))}
      <section style={syncPanelStyle}>
        <AgCharts options={customOptions} style={chartBoxStyle} />
      </section>
    </div>
  );
});
