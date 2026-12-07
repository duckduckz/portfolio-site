import { getPageCanonicalUrl, getPageSeo } from '@/data/seoPages';

import { siteMetadata } from '@/data/siteMetadata';

function setMeta(attribute: 'name' | 'property', key: string, value: string | undefined) {
    const existing = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);

    if (value === undefined) {
        existing?.remove();

        return;
    }

    const meta = existing ?? document.createElement('meta');

    meta.setAttribute(attribute, key);

    meta.content = value;

    if (!existing) {
        document.head.append(meta);
    }
}

function setCanonical(url: string | undefined) {
    const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (!url) {
        existing?.remove();

        return;
    }

    const link = existing ?? document.createElement('link');

    link.rel = 'canonical';

    link.href = url;

    if (!existing) {
        document.head.append(link);
    }
}

export function applyPageMetadata(pathname: string) {
    const page = getPageSeo(pathname);

    const origin = siteMetadata.canonicalOrigin;

    const canonical = getPageCanonicalUrl(
        origin,
        page.path,
        import.meta.env.BASE_URL,
        import.meta.env.VITE_DEPLOY_TARGET === 'pages',
    );

    document.title = page.title;

    setMeta('name', 'description', page.description);

    setMeta('name', 'robots', canonical ? 'index, follow' : 'noindex, nofollow');

    setMeta('property', 'og:type', 'website');

    setMeta('property', 'og:title', page.title);

    setMeta('property', 'og:description', page.description);

    setMeta('property', 'og:url', canonical);

    setCanonical(canonical);
}
