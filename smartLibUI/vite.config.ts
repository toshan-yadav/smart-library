import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,  // so you can access externally
    allowedHosts: [
      'expiration-limousines-bucks-erik.trycloudflare.com', // add your Cloudflare URL
      '*.trycloudflare.com'                                // allow all cloudflare URLs
    ]
  }
});
