import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

import { dirname, resolve } from 'node:path';

import { loadEnv } from 'vite';

import {
    getPageCanonicalUrl,
    getSiteOrigin,
    homeSeo,
    notFoundSeo,
    projectSeo,
    publicSeoPages,
} from '../src/data/seoPages.ts';

const dist = resolve('dist');

const indexPath = resolve(dist, 'index.html');

const sourceHtml = readFileSync(indexPath, 'utf8');

const env = loadEnv('production', process.cwd(), 'VITE_');

const configuredOrigin = env.VITE_SITE_ORIGIN ?? '';

const origin = getSiteOrigin(configuredOrigin);

const basePath = process.env.VITE_BASE_PATH || '/';

const isPagesDeployment = env.VITE_DEPLOY_TARGET === 'pages';

if (configuredOrigin.trim() && !origin) {
    throw new Error('VITE_SITE_ORIGIN must be a valid HTTPS origin without a path.');
}

function escapeHtml(value) {
    return value
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

function renderHtml(page) {
    const canonical = getPageCanonicalUrl(origin, page.path, basePath, isPagesDeployment);

    const title = escapeHtml(page.title);

    const description = escapeHtml(page.description);

    const extraTags = [
        `<meta name="robots" content="${canonical ? 'index, follow' : 'noindex, nofollow'}" />`,

        '<meta property="og:type" content="website" />',

        `<meta property="og:title" content="${title}" />`,

        `<meta property="og:description" content="${description}" />`,
    ];

    if (canonical) {
        const url = escapeHtml(canonical);

        extraTags.push(
            `<link rel="canonical" href="${url}" />`,

            `<meta property="og:url" content="${url}" />`,
        );
    }

    return sourceHtml
        .replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${title}</title>`)
        .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
            () => `<meta name="description" content="${description}" />`,
        )
        .replace('</head>', () => `    ${extraTags.join('\n    ')}\n</head>`);
}

function writePage(path, page) {
    mkdirSync(dirname(path), {
        recursive: true,
    });

    writeFileSync(path, renderHtml(page), 'utf8');
}

// generate the homepage entry document
writePage(indexPath, homeSeo);

// generate independent project entry documents
for (const page of projectSeo) {
    const target = resolve(dist, page.path.slice(1), 'index.html');

    writePage(target, page);
}

// generate legacy route entries for static hosting
if (isPagesDeployment) {
    const legacySections = ['projects', 'skills', 'about', 'contact'];

    for (const section of legacySections) {
        const target = resolve(dist, section, 'index.html');

        writePage(target, {
            title: homeSeo.title,

            description: homeSeo.description,
        });
    }
}

// generate the not found entry document
writePage(resolve(dist, '404.html'), notFoundSeo);

// generate sitemap only for a configured public origin
const sitemapPath = resolve(dist, 'sitemap.xml');

const robotsPath = resolve(dist, 'robots.txt');

if (origin) {
    const entries = publicSeoPages.map((page) => {
        const url = getPageCanonicalUrl(origin, page.path, basePath, isPagesDeployment);

        return `    <url><loc>${escapeHtml(url)}</loc></url>`;
    });

    const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',

        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',

        ...entries,

        '</urlset>',

        '',
    ].join('\n');

    writeFileSync(sitemapPath, sitemap, 'utf8');

    const sitemapUrl = new URL(`${basePath}sitemap.xml`, origin).href;

    writeFileSync(robotsPath, `User-agent: *\nAllow: /\nSitemap: ${sitemapUrl}\n`, 'utf8');
} else {
    rmSync(sitemapPath, {
        force: true,
    });

    writeFileSync(robotsPath, 'User-agent: *\nAllow: /\n', 'utf8');
}

console.log(`Generated ${publicSeoPages.length} portfolio entry documents and a 404 page.`);

console.log(
    origin
        ? `Public origin: ${origin}`
        : 'No public origin configured; HTML pages are marked noindex.',
);
