// The link-preview picture of a shared offer, served from our domain and kept in
// Cloudflare's cache (task EW3). `og-job` draws it on every request, which takes
// long enough for chat apps to send the link without it.
import type { H3Event } from 'h3'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const CODE = /^[0-9a-z]{8}$/i

/** Short on purpose: a removed offer must not keep its picture around. */
const SECONDS = 300

export const isOfferRef = (ref: string) => UUID.test(ref) || CODE.test(ref)

/** The address the apps also request when the user taps Share. */
export const offerImageUrl = (ref: string) => `https://worketapp.com/og/job/${ref.toLowerCase()}`

export async function offerImage(event: H3Event, ref: string): Promise<Response> {
    const { supabaseUrl } = useRuntimeConfig(event)
    // Only Cloudflare has this cache; `nuxt dev` draws every time.
    const cache = (globalThis as { caches?: { default?: Cache } }).caches?.default
    const key = offerImageUrl(ref)

    const hit = await cache?.match(key)
    if (hit) return picture(hit.body, 'HIT')

    const drawn = await fetch(`${supabaseUrl}/functions/v1/og-job?id=${ref.toLowerCase()}`)
    if (!drawn.ok || drawn.headers.get('content-type') !== 'image/png') {
        throw createError({ statusCode: 502, statusMessage: 'Image unavailable' })
    }
    const bytes = await drawn.arrayBuffer()
    await cache?.put(key, picture(bytes, 'HIT'))
    return picture(bytes, 'MISS')
}

const picture = (body: BodyInit | null, cacheState: 'HIT' | 'MISS') =>
    new Response(body, {
        headers: {
            'Content-Type': 'image/png',
            'Cache-Control': `public, max-age=${SECONDS}`,
            'X-Worket-Cache': cacheState,
        },
    })
