import { existsSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

/**
 * The image a page shows in link previews (og:image) and in its structured data. In order:
 * 1. the page's `previewImage` front matter, an image in public/_images/;
 * 2. its first screenshot that's wide enough;
 * 3. a title card made for the page at build time (src/pages/og/[...slug].png.ts).
 * Shared by src/routeData.ts (the meta tags) and the card endpoint (which pages get a card).
 */

export const SITE = 'https://docs.leantime.io';

export type PreviewImage = { url: string; width: number; height: number; alt: string };

const imageSizes = new Map<string, Promise<{ width: number; height: number } | null>>();

/** Width and height of an image in public/, read once per image. */
function imageSize(src: string): Promise<{ width: number; height: number } | null> {
	if (!imageSizes.has(src)) {
		const file = join(process.cwd(), 'public', decodeURI(src));
		imageSizes.set(
			src,
			existsSync(file)
				? sharp(file)
						.metadata()
						.then(({ width, height }) => (width && height ? { width, height } : null))
						.catch(() => null)
				: Promise.resolve(null),
		);
	}
	return imageSizes.get(src)!;
}

/**
 * The page's own image: its `previewImage` front matter, else its first screenshot. Link previews
 * crop to a wide box, so tall screenshots (the phone app) and small ones are skipped.
 */
export async function pageImage(body: string | undefined, chosen?: string, title = ''): Promise<PreviewImage | null> {
	if (chosen) {
		const size = await imageSize(chosen);
		if (size) return { url: `${SITE}${chosen}`, alt: title, ...size };
	}
	if (!body) return null;
	for (const [, alt, src] of body.matchAll(/!\[([^\]]*)\]\((\/_images\/[^)\s]+\.(?:webp|png|jpe?g))\)/g)) {
		const size = await imageSize(src);
		if (size && size.width >= 600 && size.width >= size.height) return { url: `${SITE}${src}`, alt, ...size };
	}
	return null;
}

/** The address of the title card made for a page that has no image of its own. */
export function cardImage(id: string, title: string): PreviewImage {
	return { url: `${SITE}/og/${id}.png`, width: 1200, height: 630, alt: `${title}: Leantime Documentation` };
}
