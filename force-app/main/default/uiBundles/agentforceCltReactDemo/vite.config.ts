import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import uiBundle from '@salesforce/vite-plugin-ui-bundle';

export default defineConfig({
  plugins: [react(), uiBundle()],
});
