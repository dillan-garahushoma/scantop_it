import path from "node:path";
import { fileURLToPath } from "node:url";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import { discoveryAssets } from "./scripts/discovery-assets.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({mode}) => ({
  plugins: [
    tanstackRouter({
      target: "react",
      autoCodeSplitting: true,
      routesDirectory: "./src/routes",
      generatedRouteTree: "./src/routeTree.gen.ts",
    }),
    react(),
    {name:'scantop-discovery-assets',generateBundle(){
      const assets=discoveryAssets(loadEnv(mode,process.cwd(),'VITE_').VITE_SITE_ORIGIN);
      for(const [fileName,source] of Object.entries(assets))this.emitFile({type:'asset',fileName,source});
    }},
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
