// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },

  modules: ['@nuxt/ui', '@nuxt/eslint', '@nuxt/content', '@nuxtjs/i18n'],

  // Every page lives under /es or /en so it can be shared in a given language.
  // Only the root redirects (saved choice, then browser language, then Spanish).
  // UI copy stays in `useTranslations`; the module handles routing and SEO tags.
  i18n: {
    baseUrl: 'https://worketapp.com',
    strategy: 'prefix',
    defaultLocale: 'es',
    locales: [
      { code: 'es', language: 'es-ES' },
      { code: 'en', language: 'en-GB' },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      // Not `locale`: the old code set that cookie on every visit, chosen or not.
      cookieKey: 'worket_lang',
      redirectOn: 'root',
      fallbackLocale: 'es',
    },
  },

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
    // NUXT_PUBLIC_CMS_ORIGIN: único origen que puede mandar borradores a la vista previa.
    public: { cmsOrigin: 'https://cms.worketapp.com' },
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