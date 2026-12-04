import { readFileSync, readdirSync, statSync } from 'node:fs';

import { join } from 'node:path';

import { gzipSync } from 'node:zlib';

const root = 'dist';

const budgets = {
    javascriptGzip: 350 * 1024,

    cssGzip: 100 * 1024,

    individualArtwork: 700 * 1024,
};

function getFiles(directory) {
    return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
        const path = join(directory, entry.name);

        return entry.isDirectory() ? getFiles(path) : [path];
    });
}

const files = getFiles(root);

function getGzipTotal(extension) {
    return files
        .filter((file) => file.endsWith(extension))
        .reduce((sum, file) => sum + gzipSync(readFileSync(file)).length, 0);
}

const javascript = getGzipTotal('.js');

const css = getGzipTotal('.css');

console.log(`JavaScript gzip: ${(javascript / 1024).toFixed(1)} KiB`);

console.log(`CSS gzip: ${(css / 1024).toFixed(1)} KiB`);

const violations = [];

if (javascript > budgets.javascriptGzip) {
    violations.push('JavaScript budget exceeded.');
}

if (css > budgets.cssGzip) {
    violations.push('CSS budget exceeded.');
}

for (const file of files) {
    if (!/\.(webp|png|jpe?g|svg)$/i.test(file)) {
        continue;
    }

    if (statSync(file).size > budgets.individualArtwork) {
        violations.push(`Oversized artwork: ${file}`);
    }
}

if (violations.length > 0) {
    for (const violation of violations) {
        console.error(violation);
    }

    process.exitCode = 1;
} else {
    console.log('Production asset budgets passed.');
}
