import assert from 'node:assert/strict';

import { existsSync } from 'node:fs';

import { setTimeout as delay } from 'node:timers/promises';

import { homeSeo, projectSeo } from '../src/data/seoPages.ts';

const baseUrl = process.argv[2] ?? 'http://127.0.0.1:8081';

// send an http request with a timeout
async function request(path, options = {}) {
    return fetch(new URL(path, baseUrl), {
        signal: AbortSignal.timeout(5000),

        ...options,
    });
}

// wait until the production server is available
async function waitForServer() {
    console.log(`Checking production server at ${baseUrl}`);

    for (let attempt = 0; attempt < 30; attempt += 1) {
        try {
            const response = await request('/healthz');

            if (response.ok && (await response.text()).trim() === 'ok') {
                console.log('passed: server health check');

                return;
            }
        } catch {
            // retry while the container starts
        }

        await delay(1000);
    }

    throw new Error(`Production server did not become available at ${baseUrl}.`);
}

// verify a generated html entry document
async function verifyPage(page) {
    const response = await request(page.path, {
        redirect: 'manual',
    });

    assert.equal(response.status, 200, `${page.path} must return HTTP 200`);

    assert.match(
        response.headers.get('content-type') ?? '',
        /text\/html/i,
        `${page.path} must return HTML`,
    );

    const html = await response.text();

    assert.ok(
        html.includes(`<title>${page.title}</title>`),
        `${page.path} must contain its expected title`,
    );

    assert.ok(html.includes('name="description"'), `${page.path} must contain a description`);

    console.log(`passed: ${page.path}`);

    return html;
}

// verify that caddy is running
await waitForServer();

// verify the homepage
const homeHtml = await verifyPage(homeSeo);

// verify every project detail page
for (const project of projectSeo) {
    await verifyPage(project);
}

// verify legacy navigation redirects
for (const section of ['projects', 'skills', 'about', 'contact']) {
    const response = await request(`/${section}`, {
        redirect: 'manual',
    });

    assert.equal(response.status, 308, `/${section} must return HTTP 308`);

    const location = response.headers.get('location');

    assert.ok(location, `/${section} must provide a redirect location`);

    const destination = new URL(location, baseUrl);

    assert.equal(destination.pathname, '/');

    assert.equal(destination.hash, `#${section}`);

    console.log(`passed: /${section} redirect`);
}

// verify project trailing slash normalization
for (const project of projectSeo) {
    const response = await request(`${project.path}/`, {
        redirect: 'manual',
    });

    assert.equal(response.status, 308, `${project.path}/ must return HTTP 308`);

    const location = response.headers.get('location');

    assert.ok(location);

    const destination = new URL(location, baseUrl);

    assert.equal(destination.pathname, project.path);

    console.log(`passed: ${project.path}/ trailing slash redirect`);
}

// verify real not found responses
for (const path of ['/unknown-route', '/projects/unknown-project', '/assets/missing-file.webp']) {
    const response = await request(path, {
        redirect: 'manual',
    });

    assert.equal(response.status, 404, `${path} must return HTTP 404`);

    console.log(`passed: ${path} returns 404`);
}

// verify the not found page metadata
const notFound = await request('/unknown-route', {
    redirect: 'manual',
});

const notFoundHtml = await notFound.text();

assert.ok(notFoundHtml.includes('noindex'), 'the not found page must not be indexed');

console.log('passed: not found metadata');

// verify the favicon
const favicon = await request('/assets/branding/favicon.svg');

assert.equal(favicon.status, 200);

assert.match(favicon.headers.get('content-type') ?? '', /image\/svg\+xml/i);

console.log('passed: favicon asset');

// verify the homepage security headers
const homepage = await request('/');

assert.equal(homepage.headers.get('x-content-type-options'), 'nosniff');

assert.equal(homepage.headers.get('x-frame-options'), 'DENY');

assert.ok(homepage.headers.get('content-security-policy'), 'expected a content security policy');

assert.equal(homepage.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');

assert.ok(homepage.headers.get('permissions-policy'), 'expected a permissions policy');

console.log('passed: security headers');

// verify that html is revalidated
assert.match(homepage.headers.get('cache-control') ?? '', /no-cache/);

console.log('passed: html cache policy');

// find the generated javascript bundle
const bundleMatch = homeHtml.match(/<script\b[^>]*\bsrc="([^"]+\.js)"/i);

assert.ok(bundleMatch?.[1], 'expected a generated javascript bundle');

// verify the javascript bundle
const bundle = await request(bundleMatch[1]);

assert.equal(bundle.status, 200);

assert.match(bundle.headers.get('content-type') ?? '', /javascript/i);

assert.match(bundle.headers.get('cache-control') ?? '', /immutable/);

assert.match(bundle.headers.get('cache-control') ?? '', /max-age=31536000/);

console.log('passed: javascript bundle and cache policy');

// find the generated css bundle
const cssMatch = homeHtml.match(/<link\b[^>]*\bhref="([^"]+\.css)"/i);

assert.ok(cssMatch?.[1], 'expected a generated css bundle');

// verify the css bundle
const css = await request(cssMatch[1]);

assert.equal(css.status, 200);

assert.match(css.headers.get('content-type') ?? '', /text\/css/i);

assert.match(css.headers.get('cache-control') ?? '', /immutable/);

console.log('passed: css bundle and cache policy');

// verify the robots file
const robots = await request('/robots.txt');

assert.equal(robots.status, 200);

const robotsText = await robots.text();

assert.ok(robotsText.includes('User-agent: *'));

console.log('passed: robots.txt');

// verify sitemap availability when the domain is configured
if (robotsText.includes('Sitemap:')) {
    const sitemap = await request('/sitemap.xml');

    assert.equal(sitemap.status, 200);

    const sitemapText = await sitemap.text();

    assert.ok(sitemapText.includes('<urlset'));

    for (const project of projectSeo) {
        assert.ok(sitemapText.includes(project.path), `sitemap must include ${project.path}`);
    }

    console.log('passed: production sitemap');
} else {
    assert.ok(homeHtml.includes('noindex'), 'unconfigured builds must not request indexing');

    console.log('passed: noindex protection for unconfigured domain');
}

// verify resume availability using the expected build input
const resume = await request('/assets/documents/resume.pdf');

const resumeExpectation = process.env.SMOKE_EXPECT_RESUME;

assert.ok(
    resumeExpectation === undefined ||
        resumeExpectation === 'present' ||
        resumeExpectation === 'absent',
    'SMOKE_EXPECT_RESUME must be present or absent',
);

const expectResume =
    resumeExpectation === undefined
        ? existsSync('public/assets/documents/resume.pdf')
        : resumeExpectation === 'present';

assert.equal(
    resume.status,
    expectResume ? 200 : 404,
    'resume availability must match the build input',
);

if (expectResume) {
    assert.match(resume.headers.get('content-type') ?? '', /application\/pdf/i);

    const bytes = Buffer.from(await resume.arrayBuffer());

    assert.equal(
        bytes.subarray(0, 5).toString(),
        '%PDF-',
        'resume must be a valid pdf file header',
    );

    console.log('passed: resume pdf');
} else {
    console.log('passed: unavailable resume returns 404');
}

// report successful completion
console.log('');

console.log('All production HTTP smoke checks passed.');
