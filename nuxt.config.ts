// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  runtimeConfig: {
      public: {
          apiBase: 'http://localhost:8000/api/checkout/',
      }
  },
  app: {
    head: {
      link: [
        { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css' }
      ],
      script: [
        { src: 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js', tagPosition: 'bodyClose' }
      ]
      }
  },
  modules: ['@unlok-co/nuxt-stripe'],
  stripe: {
    client: {
        key: 'pk_test_51SPjoVCXoKg46GYReVhyJ8b4t2pfMD0P0A0ltZlqAZ2kanV6NQBX2ge6UKIVVqaWykvkOcbVySmauo8R3fUFad1o00zjSBjRD6'
    }
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  devServer: {
    port: 5000
  },
})