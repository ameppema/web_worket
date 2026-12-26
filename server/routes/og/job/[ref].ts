// Link-preview picture of one shared offer (task EW3).
export default defineEventHandler((event) => {
    const ref = getRouterParam(event, 'ref') ?? ''
    if (!isOfferRef(ref)) throw createError({ statusCode: 404, statusMessage: 'Not found' })
    return offerImage(event, ref)
})
