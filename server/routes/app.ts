import { APPLE_APP_ID, PLAY_PACKAGE } from '~~/shared/stores'

// The one address printed in the QR: sends each phone to its own store.
// Printed codes cannot be changed, so keep this path alive.
// No country or language in the store URLs: each store uses the visitor's own.
export default defineEventHandler((event) => {
  const userAgent = getRequestHeader(event, 'user-agent') ?? ''

  // 302 and never cached, so no device inherits another one's store.
  setResponseHeader(event, 'Cache-Control', 'no-store')
  setResponseHeader(event, 'Vary', 'User-Agent')

  if (/iPhone|iPad|iPod/i.test(userAgent)) {
    return sendRedirect(event, `https://apps.apple.com/app/id${APPLE_APP_ID}`, 302)
  }
  if (/Android/i.test(userAgent)) {
    return sendRedirect(event, `https://play.google.com/store/apps/details?id=${PLAY_PACKAGE}`, 302)
  }
  // Computers (and iPads posing as Macs) get both buttons; `/` picks the language
  // and the browser keeps the anchor through that redirect.
  return sendRedirect(event, '/#download', 302)
})
