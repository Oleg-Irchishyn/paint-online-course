import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const port = Number(env.VITE_PORT) || 3000;

  return {
    base: mode === "production" ? "/paint-online-course/" : "/",
    plugins: [react()],
    css: {
      preprocessorOptions: {
        scss: {
          loadPaths: [
            path.resolve(__dirname, "node_modules"),
            path.resolve(__dirname, "src/client/styles"),
          ],
          additionalData: `@use 'variables' as *;`,
          silenceDeprecations: [
            "import",
            "if-function",
            "color-functions",
            "global-builtin",
          ],
          logger: {
            warn(message, options) {
              if (options.deprecation && message.includes("node_modules"))
                return;
              console.warn(message);
            },
          },
        },
      },
    },
   server: {
      port: port,
      strictPort: true,
      proxy: {
        "/api": {
          target: "http://localhost:5000",
          changeOrigin: true,
          secure: false,
        },
        "/websocket": {
          target: "http://localhost:5000",
          changeOrigin: true,
          secure: false,
          ws: true,
        },
      },
    },
  };
});