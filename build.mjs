// Puts the finished site in dist/: the page, its stylesheet and icon, and the four font files.
import { cpSync, mkdirSync, rmSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/fonts', { recursive: true });
for (const f of ['index.html', 'styles.css', 'favicon.svg']) cpSync(f, 'dist/' + f);

const a = 'node_modules/@fontsource/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-';
cpSync('node_modules/@fontsource/zilla-slab/files/zilla-slab-latin-700-normal.woff2', 'dist/fonts/zilla-slab-700.woff2');
for (const w of [400, 600, 700]) cpSync(a + w + '-normal.woff2', 'dist/fonts/atkinson-' + w + '.woff2');
