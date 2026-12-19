// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },

  modules: ['@nuxt/ui', '@nuxt/eslint', '@nuxt/content'],

  ui: {
    colorMode: false,
  },

  // Resolve Tailwind `--font-*` theme variables so @nuxt/fonts fetches
  // 'Space Grotesk' and 'Funnel Display' from Google Fonts and self-hosts them.
  fonts: {
    experimental: {
      processCSSVariables: true,
    },
  },

  content: {
    renderer: {
      anchorLinks: false,
    },
  },

  // Public Supabase values for the legal texts (EB10). Set them as
  // NUXT_SUPABASE_URL / NUXT_SUPABASE_ANON_KEY (Cloudflare variables). The anon key
  // is public by design: `legal_documents` only allows `select`.
  runtimeConfig: {
    supabaseUrl: '',
    supabaseAnonKey: '',
  },

  css: ['~/assets/css/main.css'],

  compatibilityDate: '2025-07-16',

  nitro: {
    preset: 'cloudflare-module',
    cloudflare: {
      nodeCompat: true,
      deployConfig: true,
      wrangler: {
        name: 'worket',
        observability: {
          logs: {
            enabled: true,
          }
        },
        routes: [
          {
            pattern: 'worketapp.com',
            custom_domain: true,
          },
        ],
        d1_databases: [
          {
            binding: 'DB',
            database_id: import.meta.env.CLOUDFLARE_D1_ID,
          }
        ],
      },
    },
  },
})