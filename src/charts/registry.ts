/**
 * 各デモは `Name.N.tsx`（意味上の #N）。
 * ファイル名にリテラル `#` を入れると Vite が URL ハッシュと誤認するため使わない。
 */
import type { ChartDemoComponent } from './chartComponentType';
import type { ChartId } from './types';
import SingleLine from './SingleLine.1';
import WithMarkers from './WithMarkers.2';
import WithStroke from './WithStroke.3';
import WithInterpolation from './WithInterpolation.4';
import WithLabels from './WithLabels.5';
import WithMissingData from './WithMissingData.6';
import WithErrorBars from './WithErrorBars.7';
import MultiLine from './MultiLine.8';
import WithThreshold from './WithThreshold.9';
import WithDualAxis from './WithDualAxis.10';
import WithTimeAxis from './WithTimeAxis.11';
import WithNumberX from './WithNumberX.12';
import WithTooltip from './WithTooltip.13';
import WithTheme from './WithTheme.14';
import WithZoomNavCrosshair from './WithZoomNavCrosshair.15';
import WithContextMenu from './WithContextMenu.16';
import WithAnnotations from './WithAnnotations.17';
import WithSync from './WithSync.18';
import WithHoverReadout from './WithHoverReadout.19';

export const chartRegistry: Record<ChartId, ChartDemoComponent> = {
  'single-line': SingleLine,
  markers: WithMarkers,
  stroke: WithStroke,
  interpolation: WithInterpolation,
  labels: WithLabels,
  'missing-data': WithMissingData,
  'error-bars': WithErrorBars,
  'multi-line': MultiLine,
  threshold: WithThreshold,
  'dual-axis': WithDualAxis,
  'time-axis': WithTimeAxis,
  'number-x': WithNumberX,
  tooltip: WithTooltip,
  theme: WithTheme,
  'zoom-nav-crosshair': WithZoomNavCrosshair,
  'context-menu': WithContextMenu,
  annotations: WithAnnotations,
  sync: WithSync,
  'hover-readout': WithHoverReadout,
};
