// Textos de la web publicados desde el CMS (tarea EC2), en `site_content`.
//
// Mismo patrón que los legales: clave anon, caché de un minuto y, si Supabase
// falla, se sigue sirviendo la última copia. Si no hay ninguna se lanza error
// (nunca se cachea una respuesta vacía) y la web usa los textos incluidos.

const LOCALES = ['es', 'en']

export default defineCachedEventHandler(async (event) => {
    const locale = getRouterParam(event, 'locale') ?? ''
    if (!LOCALES.includes(locale)) {
        throw createError({ statusCode: 404, statusMessage: 'Not found' })
    }

    const { supabaseUrl, supabaseAnonKey } = useRuntimeConfig(event)
    if (!supabaseUrl || !supabaseAnonKey) {
        throw createError({ statusCode: 500, statusMessage: 'Content source not configured' })
    }

    const rows = await $fetch<{ section: string, content: Record<string, unknown> }[]>(`${supabaseUrl}/rest/v1/site_content`, {
        query: { select: 'section,content', locale: `eq.${locale}` },
        headers: { apikey: supabaseAnonKey, Authorization: `Bearer ${supabaseAnonKey}` },
        timeout: 2500,
        retry: 0,
    }).catch(() => {
        throw createError({ statusCode: 502, statusMessage: 'Content source unavailable' })
    })
    if (!rows.length) {
        throw createError({ statusCode: 502, statusMessage: 'Content source empty' })
    }

    return { locale, content: Object.fromEntries(rows.map(row => [row.section, row.content])) }
}, {
    maxAge: 60,
    staleMaxAge: 60 * 60 * 24,
    swr: true,
    getKey: event => `content:${getRouterParam(event, 'locale')}`,
})
