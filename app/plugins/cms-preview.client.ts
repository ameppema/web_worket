// Vista previa del CMS: solo dentro de un iframe, con `?preview=1`, y solo acepta
// mensajes del origen del panel.
export default defineNuxtPlugin((nuxtApp) => {
  if (window.parent === window || new URLSearchParams(window.location.search).get('preview') !== '1') return

  const { cmsOrigin } = useRuntimeConfig().public
  const preview = usePreviewContent()

  window.addEventListener('message', (event) => {
    if (event.origin !== cmsOrigin || event.source !== window.parent || event.data?.type !== 'worket-preview') return
    const { locale, section, content } = event.data
    preview.value = { locale, content: { [section]: content } }
  })

  nuxtApp.hook('app:mounted', () => window.parent.postMessage({ type: 'worket-preview-ready' }, cmsOrigin))
})
