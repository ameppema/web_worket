// The one address the apps share: `/job/<id>`, without a language. A browser
// (or a link-preview bot) is sent to the page in its language; with the app
// installed the system opens the app and never gets here.
export default defineEventHandler((event) => {
  const saved = getCookie(event, 'worket_lang')
  const preferred = saved ?? getRequestHeader(event, 'accept-language') ?? 'es'
  // Spanish unless the first choice is clearly something else.
  const lang = /^(es|ca|gl|eu)\b/i.test(preferred) ? 'es' : 'en'

  setResponseHeader(event, 'Cache-Control', 'no-store')
  setResponseHeader(event, 'Vary', 'Accept-Language, Cookie')
  const id = encodeURIComponent(getRouterParam(event, 'id') ?? '')
  return sendRedirect(event, `/${lang}/job/${id}`, 302)
})
