import type { ForwardRefExoticComponent, RefAttributes } from 'react';
import type { AgChartInstance } from 'ag-charts-community';
import type { ChartDemoProps, SyncChartProps } from './types';

export type ChartDemoComponent = ForwardRefExoticComponent<
  (ChartDemoProps & SyncChartProps) & RefAttributes<AgChartInstance>
>;
