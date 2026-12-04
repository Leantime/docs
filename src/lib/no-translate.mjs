// Keeps code out of browser translation. When someone reads the docs through their browser's
// translator (Chrome, Edge, Safari), commands, settings and file names stay exactly as written, so
// `docker compose up` or `LEAN_EMAIL_SMTP_HOST` never comes out half translated. The text around them
// is still translated, and so are the code blocks' buttons (Copy).
//
// translate="no" is the standard HTML attribute for this, and every browser translator respects it.
// It goes on every <pre> (code blocks) and <code> (code blocks and inline code). This runs on the built
// HTML (after `astro build`), like image-size.mjs, because the default Markdown processor doesn't run
// rehype plugins.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// An opening <pre> or <code> tag that doesn't say translate="…" yet.
const TAG = /<(pre|code)\b(?![^>]*\stranslate=)/g;

async function htmlFiles(dir) {
	const out = [];
	for (const entry of await readdir(dir, { withFileTypes: true })) {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) out.push(...(await htmlFiles(path)));
		else if (entry.name.endsWith('.html')) out.push(path);
	}
	return out;
}

/** @returns {import('astro').AstroIntegration} */
export default function noTranslateCode() {
	return {
		name: 'leantime-no-translate-code',
		hooks: {
			'astro:build:done': async ({ dir, logger }) => {
				let pages = 0;
				let tags = 0;
				for (const file of await htmlFiles(fileURLToPath(dir))) {
					const html = await readFile(file, 'utf8');
					let count = 0;
					const out = html.replace(TAG, (match) => {
						count++;
						return `${match} translate="no"`;
					});
					if (count) {
						await writeFile(file, out);
						pages++;
						tags += count;
					}
				}
				logger.info(`Kept code out of browser translation on ${pages} pages (${tags} code tags).`);
			},
		},
	};
}
