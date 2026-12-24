export interface SiteContent {
  locale: string
  content: Record<string, unknown>
}

/** Textos publicados desde el CMS para el idioma activo. */
export const usePublishedContent = () => useState<SiteContent | null>('site-content', () => null)

/** Borrador que manda el CMS a su vista previa; nunca sale del navegador. */
export const usePreviewContent = () => useState<SiteContent | null>('site-preview', () => null)

/**
 * Superpone `over` a `base` sin cambiar su forma: lo que falte o no encaje
 * (otro tipo, lista de otra longitud) se queda con el texto incluido.
 */
export function mergeContent<T>(base: T, over: unknown): T {
  if (Array.isArray(base)) {
    return (Array.isArray(over) && over.length === base.length
      ? base.map((item, i) => mergeContent(item, over[i]))
      : base) as T
  }
  if (base && typeof base === 'object') {
    if (!over || typeof over !== 'object') return base
    const source = over as Record<string, unknown>
    return Object.fromEntries(
      Object.entries(base).map(([key, value]) => [key, mergeContent(value, source[key])]),
    ) as T
  }
  return (typeof over === typeof base ? over : base) as T
}
