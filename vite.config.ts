import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // ag-charts 本体が大きいため、警告しきい値を上げる
    chunkSizeWarningLimit: 2500,
  },
});
