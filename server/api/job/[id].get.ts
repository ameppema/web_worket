// Public summary of one shared offer (task EW1), read through the
// `public_job_preview` RPC with the anon key. Not cached: an offer that was just
// assigned or removed must stop showing at once.

// The link carries the offer's short code; older links carry its id.
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const CODE = /^[0-9a-z]{8}$/i

interface JobPreview {
    status: 'available' | 'unavailable'
    title: string | null
    details: string | null
    city: string | null
    expires_at: string | null
    /** Link-preview picture, served by `/og/job` (EW3). */
    image?: string
}

const UNAVAILABLE: JobPreview = { status: 'unavailable', title: null, details: null, city: null, expires_at: null }

export default defineEventHandler(async (event) => {
    setResponseHeader(event, 'Cache-Control', 'no-store')

    // iOS sends uppercase UUIDs; anything else is just a broken link.
    const ref = getRouterParam(event, 'id') ?? ''
    const byId = UUID.test(ref)
    if (!byId && !CODE.test(ref)) return UNAVAILABLE

    const { supabaseUrl, supabaseAnonKey } = useRuntimeConfig(event)
    if (!supabaseUrl || !supabaseAnonKey) {
        throw createError({ statusCode: 500, statusMessage: 'Offer source not configured' })
    }

    const rows = await $fetch<JobPreview[]>(`${supabaseUrl}/rest/v1/rpc/public_job_preview${byId ? '' : '_by_code'}`, {
        method: 'POST',
        body: byId ? { p_job_id: ref } : { p_code: ref },
        headers: { apikey: supabaseAnonKey, Authorization: `Bearer ${supabaseAnonKey}` },
    }).catch(() => {
        throw createError({ statusCode: 502, statusMessage: 'Offer source unavailable' })
    })

    const job = rows[0] ?? UNAVAILABLE
    // Start drawing now, so the picture is ready when the chat app asks for it.
    if (job.status === 'available') {
        event.waitUntil(offerImage(event, ref).catch(() => {}))
    }
    return { ...job, image: offerImageUrl(ref) }
})
