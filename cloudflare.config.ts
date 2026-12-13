import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  accountId: "5066c7b87b14cacd85077043db05ef6e",
  worker: {
    name: "abdeen-dev",
    entrypoint: "worker/index.ts",
    compatibilityDate: "2026-11-13",
    assets: {
      // Only the API invokes the Worker; every other request is a static asset.
      runWorkerFirst: ["/api/*"],
      // Unmatched paths get out/404.html with status 404.
      notFoundHandling: "404-page",
      // /tools serves tools.html; /tools.html redirects to /tools.
      htmlHandling: "drop-trailing-slash",
    },
    env: {
      ASSETS: bindings.assets(),
    },
    domains: ["abdeen.dev"],
    // The custom domain is the only public entry point.
    workersDev: false,
    previewUrls: false,
  },
});
