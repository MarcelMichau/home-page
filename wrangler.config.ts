import { defineWranglerConfig } from "wrangler/experimental-config";

// Build and dev-server settings for `cf dev` and `cf build`. This file format
// is experimental in Wrangler and can change between releases.
export default defineWranglerConfig({
  assetsDirectory: "./src",
  dev: { port: 8788 },
  types: { generate: false },
});
