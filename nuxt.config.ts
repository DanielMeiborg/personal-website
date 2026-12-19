import tailwindcss from "@tailwindcss/vite"

export default defineNuxtConfig({
  compatibilityDate: "2026-12-19",
  devtools: { enabled: true },
  modules: ["@nuxt/image"],
  css: ["~/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  typescript: {
    strict: true,
  },
  image: {
    presets: {
      default: {
        modifiers: {
          format: "webp",
        }
      }
    }
  }
})
