import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  devtools: { enabled: false },
  ssr: true,
  modules: ['@pinia/nuxt', '@nuxtjs/tailwindcss'],
  css: ['~/assets/css/app.css'],
  app: {
    head: {
      title: 'SubscriptIQ - B2B SaaS Subscription Management',
      meta: [
        { name: 'description', content: 'B2B SaaS subscription management dashboard with analytics and role-based access.' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },
  runtimeConfig: {
    public: {
      appName: 'SubscriptIQ'
    }
  },
  typescript: {
    strict: true
  }
})
