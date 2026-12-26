// The one address the apps share: `/job/<id>`, without a language. A browser
// is sent to the page in its language; with the app installed the system opens
// the app and never gets here. Link-preview bots get that page directly, without
// the extra round trip of a redirect (EW3).
const PREVIEW_BOT = /WhatsApp|facebookexternalhit|Twitterbot|TelegramBot|Slackbot|Discordbot|LinkedInBot|SkypeUriPreview/i

export default defineEventHandler((event) => {
  const saved = getCookie(event, 'worket_lang')
  const preferred = saved ?? getRequestHeader(event, 'accept-language') ?? 'es'
  // Spanish unless the first choice is clearly something else.
  const lang = /^(es|ca|gl|eu)\b/i.test(preferred) ? 'es' : 'en'

  setResponseHeader(event, 'Cache-Control', 'no-store')
  setResponseHeader(event, 'Vary', 'Accept-Language, Cookie, User-Agent')
  const id = encodeURIComponent(getRouterParam(event, 'id') ?? '')
  if (PREVIEW_BOT.test(getRequestHeader(event, 'user-agent') ?? '')) {
    return useNitroApp().localFetch(`/${lang}/job/${id}`, { headers: { 'accept-language': lang } })
  }
  return sendRedirect(event, `/${lang}/job/${id}`, 302)
})
