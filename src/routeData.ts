import { getCollection } from 'astro:content';
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { SITE, cardImage, pageImage } from './lib/preview-image';
import { AI_RECIPES_LABEL, AI_RECIPES_PAGE, recipeGroupOf } from './lib/recipe-groups.mjs';
import { softwareSchema } from './lib/software-schema';

/** Section names for breadcrumbs and articleSection, keyed by the first URL segment. They match the menu's group names. */
const SECTIONS: Record<string, string> = {
	installation: 'Self-host Leantime',
	'using-leantime': 'Use Leantime',
	'getting-started': 'Start here',
	'knowledge-base': 'Project management concepts',
	ai: 'AI with Leantime',
	plugins: 'Plugins',
	blueprints: 'Blueprints',
	development: 'Build on Leantime',
	api: 'API',
	technical: 'References',
};

/** Pages for administrators and developers; everything under these is marked proficiencyLevel Expert. */
const EXPERT = ['api/', 'development/', 'technical/', 'installation/development'];
const BEGINNER = ['using-leantime/', 'getting-started/', 'knowledge-base/'];

let pageIds: Promise<Set<string>> | undefined;
/** Ids of every built page, so breadcrumbs only link to URLs that exist. */
function existingPages(): Promise<Set<string>> {
	pageIds ??= getCollection('docs').then((entries) => new Set(entries.map((entry) => entry.id)));
	return pageIds;
}

/** Plain text from a Markdown fragment, for FAQ answers. */
function plainText(markdown: string): string {
	return markdown
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/<[^>]+>/g, ' ')
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/[*_`>#|]/g, '')
		.replace(/^\s*[-+]\s+/gm, '')
		.replace(/\s+/g, ' ')
		.trim();
}

/**
 * Question headings ("### How do I ...?") and the text under them, for FAQPage data.
 * Only used when a page has at least three, so a stray question heading doesn't turn a guide into an FAQ.
 */
function faqEntries(body: string): Array<{ question: string; answer: string }> {
	const lines = body.split('\n');
	const entries: Array<{ question: string; answer: string }> = [];
	let inFence = false;
	let current: { question: string; level: number; text: string[] } | undefined;
	const close = () => {
		if (current) {
			const answer = plainText(current.text.join('\n'));
			if (answer) entries.push({ question: current.question, answer: answer.length > 1200 ? answer.slice(0, 1197) + '...' : answer });
		}
		current = undefined;
	};
	for (const line of lines) {
		if (/^\s*```/.test(line)) inFence = !inFence;
		const heading = inFence ? null : line.match(/^(#{2,4})\s+(.+?)\s*#*\s*$/);
		if (heading) {
			const level = heading[1].length;
			if (current && level > current.level) {
				current.text.push(line);
				continue;
			}
			close();
			const text = plainText(heading[2]);
			if (text.endsWith('?')) current = { question: text, level, text: [] };
			continue;
		}
		current?.text.push(line);
	}
	close();
	return entries.length >= 3 ? entries : [];
}

type HeadTag = { tag: string; attrs?: Record<string, string | boolean | undefined>; content?: string };

/**
 * Open Graph tags as link previews (LinkedIn, Slack) expect them. Starlight marks every page
 * an article, writes the locale as "en" and uses the short title.
 * - The home page is a website, not an article.
 * - og:locale takes a language and region.
 * - A page with its own search title (head: title in the frontmatter) shares that title too.
 */
function fixShareTags(head: HeadTag[], pageHead: HeadTag[] | undefined, isHome: boolean): void {
	const meta = (property: string) => head.find((tag) => tag.tag === 'meta' && tag.attrs?.property === property);
	const searchTitle = pageHead?.find((tag) => tag.tag === 'title')?.content;
	const ogType = meta('og:type');
	if (isHome && ogType?.attrs) ogType.attrs.content = 'website';
	const ogLocale = meta('og:locale');
	if (ogLocale?.attrs) ogLocale.attrs.content = 'en_US';
	const ogTitle = meta('og:title');
	if (searchTitle && ogTitle?.attrs) ogTitle.attrs.content = searchTitle;
}

/**
 * Per-page structured data and the Markdown alternate link.
 * Site-wide Organization / WebSite data lives in astro.config.mjs. The product and its source code
 * (src/lib/software-schema.ts) are added on the home page only.
 */
/**
 * Menu groups start collapsed so the menu fits on one screen; Starlight opens whichever group holds
 * the current page. On the home page "Start here" is open. "By type of work" opens with "Start here",
 * so the examples show as a sub-list under "How should I organize my work?".
 */
type SidebarEntry = { type: 'link' } | { type: 'group'; label: string; collapsed: boolean; entries: SidebarEntry[] };
const OPEN_ON_HOME = new Set(['Start here']);
const OPEN_NESTED = new Set(['By type of work']);
function collapseMenu(entries: SidebarEntry[], isHome: boolean, topLevel = true): void {
	for (const entry of entries) {
		if (entry.type !== 'group') continue;
		entry.collapsed = !(topLevel ? isHome && OPEN_ON_HOME.has(entry.label) : OPEN_NESTED.has(entry.label));
		collapseMenu(entry.entries, isHome, false);
	}
}

export const onRequest = defineRouteMiddleware(async (context) => {
	const route = context.locals.starlightRoute;
	const { entry } = route;
	const { title, description } = entry.data;
	const id = entry.id;

	// The home page (src/content/docs/index.mdx) has the empty id.
	const isHome = id === '' || id === 'index';

	collapseMenu(route.sidebar as unknown as SidebarEntry[], isHome);

	fixShareTags(route.head, entry.data.head, isHome);

	if (isHome) {
		route.head.push({
			tag: 'script',
			attrs: { type: 'application/ld+json' },
			content: JSON.stringify({ '@context': 'https://schema.org', '@graph': softwareSchema }),
		});
	}

	// The 404 page gets nothing below either: no Markdown copy, card or breadcrumbs exist for it.
	if (isHome || id === '404') {
		return;
	}

	const url = `${SITE}/${id}/`;
	const section = SECTIONS[id.split('/')[0]];
	const pages = await existingPages();

	// Breadcrumbs: Docs > [section] > [parent pages that exist] > this page.
	const breadcrumbs = [{ name: 'Docs', item: `${SITE}/` }];
	const segments = id.split('/');
	let path = '';
	segments.slice(0, -1).forEach((segment) => {
		path = path ? `${path}/${segment}` : segment;
		if (pages.has(path)) {
			breadcrumbs.push({ name: path === segments[0] && section ? section : segment, item: `${SITE}/${path}/` });
		}
	});
	// AI recipes: a short trail that names the recipe's group, Docs > AI for grant writing > this page.
	// Search results cut long trails off, and "AI with Leantime > AI guides" said AI twice.
	// The group links to its overview page, or to its section of ai/guides. A group's overview page sits
	// under AI guides instead. Groups live in src/lib/recipe-groups.mjs.
	const group = recipeGroupOf(id);
	if (group && pages.has(AI_RECIPES_PAGE)) {
		breadcrumbs.splice(1);
		if (group.overview === id) {
			breadcrumbs.push({ name: AI_RECIPES_LABEL, item: `${SITE}/${AI_RECIPES_PAGE}/` });
		} else {
			const groupUrl = group.overview && pages.has(group.overview) ? `${SITE}/${group.overview}/` : `${SITE}/${AI_RECIPES_PAGE}/#${group.anchor}`;
			breadcrumbs.push({ name: group.label, item: groupUrl });
		}
	}
	breadcrumbs.push({ name: title, item: url });

	const isApiReference = id === 'api' || id.startsWith('api/classes/');
	const article: Record<string, unknown> = {
		// Article as well: TechArticle and APIReference are kinds of Article, but some tools only look for the word.
		'@type': [isApiReference ? 'APIReference' : 'TechArticle', 'Article'],
		'@id': `${url}#article`,
		headline: title,
		url,
		mainEntityOfPage: url,
		inLanguage: 'en',
		isPartOf: { '@id': `${SITE}/#website` },
		about: { '@id': 'https://leantime.io/#software' },
		author: { '@id': 'https://leantime.io/#organization' },
		publisher: { '@id': 'https://leantime.io/#organization' },
		wordCount: entry.body ? entry.body.split(/\s+/).filter(Boolean).length : undefined,
		// The docs are CC BY 4.0; the generated API reference follows Leantime's AGPLv3 (see LICENSE).
		license: id.startsWith('api/classes/')
			? 'https://www.gnu.org/licenses/agpl-3.0.en.html'
			: 'https://creativecommons.org/licenses/by/4.0/',
	};
	// The page's own image, else its title card (src/pages/og/[...slug].png.ts).
	const preview = (await pageImage(entry.body, entry.data.previewImage, title)) ?? cardImage(id, title);
	article.image = { '@type': 'ImageObject', url: preview.url, width: preview.width, height: preview.height, caption: preview.alt };
	const meta: Record<string, string> = {
		'og:image': preview.url,
		'og:image:width': String(preview.width),
		'og:image:height': String(preview.height),
		'og:image:alt': preview.alt,
	};
	for (const tag of route.head) {
		const property = tag.tag === 'meta' ? String(tag.attrs?.property ?? '') : '';
		if (property in meta && tag.attrs) tag.attrs.content = meta[property];
	}
	if (description) article.description = description;
	if (section) article.articleSection = section;
	if (route.lastUpdated) article.dateModified = route.lastUpdated.toISOString();
	const { glance } = entry.data;
	if (glance?.level === 'Beginner') article.proficiencyLevel = 'Beginner';
	else if (glance?.level === 'Advanced') article.proficiencyLevel = 'Expert';
	else if (EXPERT.some((prefix) => id.startsWith(prefix))) article.proficiencyLevel = 'Expert';
	else if (BEGINNER.some((prefix) => id.startsWith(prefix))) article.proficiencyLevel = 'Beginner';
	if (glance?.level) article.educationalLevel = glance.level;
	if (glance?.minutes) article.timeRequired = `PT${glance.maxMinutes ?? glance.minutes}M`;
	if (isApiReference) {
		article.programmingModel = 'JSON-RPC 2.0';
		article.targetPlatform = 'Leantime';
	}

	const graph: Array<Record<string, unknown>> = [
		article,
		{
			'@type': 'BreadcrumbList',
			itemListElement: breadcrumbs.map((crumb, index) => ({
				'@type': 'ListItem',
				position: index + 1,
				name: crumb.name,
				item: crumb.item,
			})),
		},
	];

	const faq = entry.body ? faqEntries(entry.body) : [];
	if (faq.length) {
		graph.push({
			'@type': 'FAQPage',
			'@id': `${url}#faq`,
			url,
			isPartOf: { '@id': `${SITE}/#website` },
			mainEntity: faq.map(({ question, answer }) => ({
				'@type': 'Question',
				name: question,
				acceptedAnswer: { '@type': 'Answer', text: answer },
			})),
		});
	}

	route.head.push(
		{
			tag: 'script',
			attrs: { type: 'application/ld+json' },
			content: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }),
		},
		// Plain Markdown copy of this page for AI assistants and tools (src/pages/[...slug].md.ts).
		{ tag: 'link', attrs: { rel: 'alternate', type: 'text/markdown', href: `/${id}.md` } },
	);
});
