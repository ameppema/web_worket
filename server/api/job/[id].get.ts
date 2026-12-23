// Public summary of one shared offer (task EW1), read through the
// `public_job_preview` RPC with the anon key. Not cached: an offer that was just
// assigned or removed must stop showing at once.

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

interface JobPreview {
    status: 'available' | 'unavailable'
    title: string | null
    details: string | null
    city: string | null
    expires_at: string | null
}

const UNAVAILABLE: JobPreview = { status: 'unavailable', title: null, details: null, city: null, expires_at: null }

export default defineEventHandler(async (event) => {
    setResponseHeader(event, 'Cache-Control', 'no-store')

    // iOS sends uppercase UUIDs; anything else is just a broken link.
    const id = getRouterParam(event, 'id') ?? ''
    if (!UUID.test(id)) return UNAVAILABLE

    const { supabaseUrl, supabaseAnonKey } = useRuntimeConfig(event)
    if (!supabaseUrl || !supabaseAnonKey) {
        throw createError({ statusCode: 500, statusMessage: 'Offer source not configured' })
    }

    const rows = await $fetch<JobPreview[]>(`${supabaseUrl}/rest/v1/rpc/public_job_preview`, {
        method: 'POST',
        body: { p_job_id: id },
        headers: { apikey: supabaseAnonKey, Authorization: `Bearer ${supabaseAnonKey}` },
    }).catch(() => {
        throw createError({ statusCode: 502, statusMessage: 'Offer source unavailable' })
    })

    return rows[0] ?? UNAVAILABLE
})
