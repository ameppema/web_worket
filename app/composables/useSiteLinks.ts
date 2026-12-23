/** Section and legal links shared by the header and the footer, in the current locale. */
export const useSiteLinks = () => {
    const localePath = useLocalePath()
    const t = useT()

    const section = (hash: string) => localePath({ path: '/', hash })

    const navLinks = computed(() => [
        { label: t.value.nav.how, to: section('#how') },
        { label: t.value.nav.features, to: section('#features') },
        { label: t.value.nav.pricing, to: section('#pricing') },
        { label: t.value.nav.faq, to: section('#faq') },
    ])

    const legalLinks = computed(() => [
        { label: t.value.footer.terms, to: localePath('/terms-and-conditions') },
        { label: t.value.footer.company, to: localePath('/company-details') },
        { label: t.value.footer.privacy, to: localePath('/privacy-policy') },
        { label: t.value.footer.deleteAccount, to: localePath('/delete-account') },
    ])

    return { navLinks, legalLinks }
}
