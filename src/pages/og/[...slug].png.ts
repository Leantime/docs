import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { previewCard } from '../../lib/preview-card';
import { pageImage } from '../../lib/preview-image';
import { sectionOf, type SectionKey } from '../../lib/sections';

/**
 * /og/<page>.png: the link-preview card for each docs page that has no image of its own (no
 * `previewImage` front matter and no wide screenshot). src/routeData.ts points those pages'
 * og:image here. The home page keeps the site-wide public/og-image.png; drafts get no card.
 */
export const getStaticPaths = (async () => {
	const paths = [];
	// Not the home page, and not drafts: a card would publish a draft's title.
	for (const entry of await getCollection('docs', (entry) => entry.id !== '' && entry.id !== 'index' && entry.id !== '404' && !entry.data.draft)) {
		if (await pageImage(entry.body, entry.data.previewImage, entry.data.title)) continue;
		paths.push({
			params: { slug: entry.id },
			props: { title: entry.data.title, section: sectionOf(entry.id, entry.data.section) },
		});
	}
	return paths;
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
	const { title, section } = props as { title: string; section?: SectionKey };
	let png: Buffer;
	try {
		png = await previewCard(title, section);
	} catch (error) {
		// A card that can't be made shouldn't fail the build: the page gets the site-wide image.
		console.warn(`Link-preview card for "${title}" failed, using og-image.png:`, error);
		png = readFileSync(join(process.cwd(), 'public/og-image.png'));
	}
	return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
