import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import svgr from "vite-plugin-svgr";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "path";
// https://vite.dev/config/

const projectRootDir = resolve(__dirname);
export default defineConfig({
  plugins: [react(), svgr({ svgrOptions: {} }), tailwindcss()],
  resolve: {
    alias: {
      "@": resolve(projectRootDir, "src"),
    },
  },
});
