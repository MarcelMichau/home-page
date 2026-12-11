import { defineConfig } from "cf/config";

// Assets-only Worker: no entrypoint, so Workers Static Assets serves src/
// (including the _headers rules). The assets directory lives in
// wrangler.config.ts because cf builds this project with Wrangler.
export default defineConfig({
  accountId: "58ac02314ef1f46bc0027b2a13d3025b",
  worker: {
    name: "home-page",
    // Keep this date aligned with the newest compatibility date supported by
    // the Wrangler version pinned in pnpm-lock.yaml. Update it periodically as
    // Wrangler releases add support for newer Workers runtime dates.
    compatibilityDate: "2026-12-08",
    domains: ["marcelmichau.dev"],
    // Adding domains turns workers.dev and Preview URLs off by default; keep
    // them on so branch Previews (cf previews deploy) still get URLs.
    workersDev: true,
    previewUrls: true,
  },
});
