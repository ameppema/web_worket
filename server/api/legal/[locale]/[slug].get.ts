// Legal documents served from Supabase (task EB10).
//
// Reads `legal_documents` through PostgREST with the public anon key (the table
// only allows `select`) and caches the result for a few minutes, so an edit made
// in Supabase shows up on the web quickly without hitting the database on every
// request. If a revalidation fails, the last cached copy keeps being served.
//
// Falls back to Spanish when the requested locale has no row.

const LOCALES = ['es', 'en']
const SLUG = /^[a-z0-9-]+$/

interface LegalRow {
    locale: string
    title: string
    body_md: string
    version: number
    effective_date: string | null
}

export default defineCachedEventHandler(async (event) => {
    const locale = getRouterParam(event, 'locale') ?? ''
    const slug = getRouterParam(event, 'slug') ?? ''
    if (!LOCALES.includes(locale) || !SLUG.test(slug)) {
        throw createError({ statusCode: 404, statusMessage: 'Page not found' })
    }

    const { supabaseUrl, supabaseAnonKey } = useRuntimeConfig(event)
    if (!supabaseUrl || !supabaseAnonKey) {
        throw createError({ statusCode: 500, statusMessage: 'Legal source not configured' })
    }

    const rows = await $fetch<LegalRow[]>(`${supabaseUrl}/rest/v1/legal_documents`, {
        query: {
            select: 'locale,title,body_md,version,effective_date',
            slug: `eq.${slug}`,
            locale: `in.(${locale},es)`,
        },
        headers: { apikey: supabaseAnonKey, Authorization: `Bearer ${supabaseAnonKey}` },
    }).catch(() => {
        throw createError({ statusCode: 502, statusMessage: 'Legal source unavailable' })
    })

    const row = rows.find(r => r.locale === locale) ?? rows.find(r => r.locale === 'es')
    if (!row) {
        throw createError({ statusCode: 404, statusMessage: 'Page not found' })
    }
    return row
}, {
    maxAge: 60 * 5,
    staleMaxAge: 60 * 60 * 24,
    swr: true,
    getKey: event => `legal:${getRouterParam(event, 'locale')}:${getRouterParam(event, 'slug')}`,
})
