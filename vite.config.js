// Local development: forward /api requests to `npm run dev:api` (Cloudflare Pages Functions emulator).
export default {
  server: { proxy: { "/api": "http://127.0.0.1:8788" } }
};
