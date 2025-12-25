// ts-lint
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { globSync } from "glob";
import { defineConfig } from "vite";

// Вычисляем все html файлы для билда
const __dirname = dirname(fileURLToPath(import.meta.url));

const htmlFiles = globSync("pages/**/*.html")
  .map((file) => file.replace(/\\/g, "/")) // для Windows
  .reduce<Record<string, string>>((acc, file) => {
    // Убираем 'src/' и расширение .html
    const name = file.replace(/^src\//, "").replace(/\.html$/, "");
    acc[name] = resolve(__dirname, file);
    return acc;
  }, {});

// Добавляем корневой index.html отдельно
htmlFiles["index"] = resolve(__dirname, "index.html");

// https://vite.dev/config/
export default defineConfig({
  envDir: ".",
  root: "./",
  base: "./",
  publicDir: "./public",
  server: {
    host: true,
  },
  build: {
    emptyOutDir: true,
    outDir: "./dist",
    target: "esnext",
    sourcemap: false,

    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      input: htmlFiles,
      output: {
        assetFileNames: (assetInfo) => {
          let extType = assetInfo.names[0].split(".").at(1);

          if (extType && /png|jpe?g|svg|gif|tiff|bmp/i.test(extType)) {
            extType = "images";
          } else if (extType && /ttf|woff/i.test(extType)) {
            extType = "fonts";
          }
          return `assets/${extType}/[name]-[hash][extname]`;
        },
        chunkFileNames: "assets/js/[name]-[hash].js",
        entryFileNames: "assets/js/[name]-[hash].js",
      },
    },
  },
  plugins: [],
  resolve: {
    alias: [{ find: "@", replacement: "/src" }],
  },
});
