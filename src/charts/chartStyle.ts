import type { CSSProperties } from 'react';

/** AG Charts は親に高さが必要 */
export const chartBoxStyle: CSSProperties = { width: '100%', height: '100%' };

export const chartPanelStyle: CSSProperties = {
  width: '100%',
  height: 420,
  minHeight: 360,
};

export const syncStackStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
};

export const syncPanelStyle: CSSProperties = {
  width: '100%',
  height: 300,
  minHeight: 260,
};
