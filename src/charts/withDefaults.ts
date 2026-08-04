import type { AgChartOptions } from 'ag-charts-community';

/** Enterprise では contextMenu がデフォルト有効なので、明示的に落とす。#16 のみ enabled: true で上書き。 */
export function withDefaults(options: AgChartOptions): AgChartOptions {
  return {
    ...options,
    contextMenu: {
      enabled: false,
      ...options.contextMenu,
    },
  };
}
