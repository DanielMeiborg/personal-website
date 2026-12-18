export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ["@nuxtjs/tailwindcss", "nuxt-icon", "@nuxt/image"],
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
