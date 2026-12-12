import { defineConfig } from 'vite-plus';
export default defineConfig({ server: { host: 'localhost', port: 5176, strictPort: true }, preview: { host: 'localhost', port: 4176, strictPort: true } });
