import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "portfolio-title",
      transformIndexHtml(html) {
        return html
          .replace("<!-- figma:title -->", "Dhanush A. — Engineering Portfolio")
          .replace("<!-- figma:lang -->", "en")
          .replace("</head>", '<link rel="icon" href="/favicon.png" /></head>');
      },
    },
  ],
});
