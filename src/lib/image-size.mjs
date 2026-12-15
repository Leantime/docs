// Gives every docs screenshot its real width and height, so the browser reserves the space before
// the image loads and the text doesn't jump (layout shift). Starlight's CSS (max-width: 100%;
// height: auto) scales them down, and the two attributes only set the aspect ratio.
//
// The first screenshot on a page is usually in view when the page opens, so it loads right away with
// high priority; every screenshot after it loads lazily, as the reader scrolls towards it.
//
// Wide screenshots (most are taken at 2x, up to 2560 pixels) also get smaller copies, 640 to 1920
// pixels wide, written next to the original in the built site as name-640w.webp. The srcset lets a
// phone download a copy that fits its screen instead of the full file. The full size stays at the
// original address, and the click-to-zoom view opens that.
//
// Images stay in public/_images, so their addresses (and names) don't change. This runs on the built
// HTML (after `astro build`), because the default Markdown processor doesn't run rehype plugins.
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const IMG = /<img\b[^>]*\bsrc="(\/_images\/[^"?#]+)[^"]*"[^>]*>/g;
const sizes = new Map();
const copies = new Map();

// Widths of the smaller copies. Only those narrower than the original are made.
const COPY_WIDTHS = [640, 960, 1280, 1920];
// The content column: 56rem on wide screens, 40rem from 50rem up, the full width on phones.
const SIZES = '(min-width: 72rem) 56rem, (min-width: 50rem) 40rem, 100vw';

/** Makes the smaller copies of one WebP screenshot once, and returns its srcset (or null). */
function copiesOf(publicDir, outDir, src, width) {
	if (!copies.has(src)) {
		const widths = COPY_WIDTHS.filter((w) => w < width * 0.9);
		copies.set(
			src,
			!/\.webp$/i.test(src) || !widths.length
				? Promise.resolve(null)
				: (async () => {
						const file = join(publicDir, decodeURI(src));
						const made = [];
						for (const w of widths) {
							const name = src.replace(/\.webp$/i, `-${w}w.webp`);
							const out = join(outDir, decodeURI(name));
							await mkdir(dirname(out), { recursive: true });
							await sharp(file).resize({ width: w }).webp({ quality: 80 }).toFile(out);
							made.push(`${name} ${w}w`);
						}
						return [...made, `${src} ${width}w`].join(', ');
					})().catch(() => null),
		);
	}
	return copies.get(src);
}

function sizeOf(publicDir, src) {
	if (!sizes.has(src)) {
		const file = join(publicDir, decodeURI(src));
		sizes.set(
			src,
			existsSync(file)
				? sharp(file)
						.metadata()
						.then(({ width, height }) => (width && height ? { width, height } : null))
						.catch(() => null)
				: Promise.resolve(null),
		);
	}
	return sizes.get(src);
}

async function htmlFiles(dir) {
	const out = [];
	for (const entry of await readdir(dir, { withFileTypes: true })) {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) out.push(...(await htmlFiles(path)));
		else if (entry.name.endsWith('.html')) out.push(path);
	}
	return out;
}

async function sizePage(html, publicDir, outDir) {
	const tags = [...html.matchAll(IMG)];
	if (!tags.length) return null;
	let first = true;
	let out = '';
	let last = 0;
	for (const m of tags) {
		let tag = m[0];
		const extra = [];
		if (!/\swidth=/.test(tag) || !/\sheight=/.test(tag)) {
			const size = await sizeOf(publicDir, m[1]);
			if (size) {
				extra.push(`width="${size.width}"`, `height="${size.height}"`);
				// The shape, for the height limit in custom.css (a screenshot never fills the whole window).
				if (!/\sstyle=/.test(tag)) extra.push(`style="--lt-w:${size.width};--lt-h:${size.height}"`);
			}
		}
		if (!/\sdecoding=/.test(tag)) extra.push('decoding="async"');
		// Small inline icons (the integration logos next to headings) don't count as the page's first screenshot.
		const isIcon = /class="[^"]*heading-icon/.test(tag);
		if (!isIcon && !/\ssrcset=/.test(tag)) {
			const size = await sizeOf(publicDir, m[1]);
			const srcset = size ? await copiesOf(publicDir, outDir, m[1], size.width) : null;
			if (srcset) extra.push(`srcset="${srcset}"`, `sizes="${SIZES}"`);
		}
		if (first && !isIcon) {
			if (!/\sfetchpriority=/.test(tag)) extra.push('fetchpriority="high"');
			first = false;
		} else if (!/\sloading=/.test(tag)) {
			extra.push('loading="lazy"');
		}
		if (extra.length) tag = tag.replace(/^<img\b/, `<img ${extra.join(' ')}`);
		out += html.slice(last, m.index) + tag;
		last = m.index + m[0].length;
	}
	return out + html.slice(last);
}

/** Astro integration: sizes and lazy-loads the screenshots in the built pages. */
export default function imageSize() {
	let publicDir;
	return {
		name: 'leantime-image-size',
		hooks: {
			'astro:config:done': ({ config }) => {
				publicDir = fileURLToPath(config.publicDir);
			},
			'astro:build:done': async ({ dir, logger }) => {
				let pages = 0;
				const outDir = fileURLToPath(dir);
				for (const file of await htmlFiles(outDir)) {
					const html = await readFile(file, 'utf8');
					const sized = await sizePage(html, publicDir, outDir);
					if (sized && sized !== html) {
						await writeFile(file, sized);
						pages++;
					}
				}
				const missing = [...sizes].length;
				const made = (await Promise.all(copies.values())).filter(Boolean).length;
				logger.info(`Sized and lazy-loaded the screenshots on ${pages} pages (${missing} images, ${made} with smaller copies).`);
			},
		},
	};
}
