// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  app: {
    head: {
      link: [
        {
          rel: 'stylesheet',
          href: "https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&display=swap"
        }
      ]
    }
  },
  devServer: {
    host: '0.0.0.0',
    port: 3000,
  },
})
