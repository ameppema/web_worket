import { APPLE_APP_ID, PLAY_PACKAGE } from '~~/shared/stores'
import type { Locale } from './useSiteLocale'

/**
 * Single source of truth for the App Store and Google Play download links.
 *
 * 👉 To change where the CTA buttons point, edit the values below
 * (app ids live in `shared/stores.ts`).
 */
const STORE_COUNTRY = 'es' //          Storefront country (Spain)
const APP_SLUG = 'worket' //           Slug in the listing URL (cosmetic)

// Per-locale display language for the listing (Apple `l` query param).
// Spanish uses the storefront default, so it needs no override.
const LANG_PARAM: Partial<Record<Locale, string>> = {
  en: 'en-GB',
}

/** Reactive store URLs, localized to the current site locale. */
export const useAppStore = () => {
  const { locale } = useSiteLocale()

  const url = computed(() => {
    const base = `https://apps.apple.com/${STORE_COUNTRY}/app/${APP_SLUG}/id${APPLE_APP_ID}`
    const lang = LANG_PARAM[locale.value]
    return lang ? `${base}?l=${lang}` : base
  })

  const playUrl = computed(() =>
    `https://play.google.com/store/apps/details?id=${PLAY_PACKAGE}&hl=${locale.value}`)

  return { url, playUrl }
}
