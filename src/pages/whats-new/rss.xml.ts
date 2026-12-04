import type { APIRoute } from 'astro';
import data from '../../data/whats-new.json';

/**
 * The What's new feed, /whats-new/rss.xml: one entry per Leantime release, newest first, built from
 * the same data as the What's new page (src/data/whats-new.json), so it needs no upkeep of its own.
 * Chat tools (Discord, Slack) and feed readers can follow it to hear about each release.
 *
 * Release dates are in whats-new.json under "released". A release that isn't listed there yet takes
 * its date from its GitHub release when the site is built; if GitHub can't be reached, the build date.
 */

const SITE = 'https://docs.leantime.io';
const PAGE = `${SITE}/whats-new/`;

type Item = { since: string; theme: string; title: string; text: string; link?: string; plugin?: string };
type Step = { since: string; text: string; kind?: 'database' | 'security'; plugins?: string };

const cmp = (a: string, b: string) => {
	const x = a.split('.').map(Number);
	const y = b.split('.').map(Number);
	for (let i = 0; i < 3; i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) - (y[i] ?? 0);
	return 0;
};
const xml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]!);
// The description is HTML inside the XML: escape for HTML first (no &apos;, which older readers
// show as text), then the whole description once more for the XML. `backticks` mark setting names.
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const html = (s: string) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
const absolute = (link: string) => (link.startsWith('/') ? SITE + link : link);
const short = (v: string) => v.replace(/\.0$/, '');

/** Release dates GitHub knows, for releases not yet in whats-new.json. */
async function githubDates(): Promise<Record<string, string>> {
	try {
		const headers: Record<string, string> = { Accept: 'application/vnd.github+json', 'User-Agent': 'leantime-docs-build' };
		if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
		const response = await fetch('https://api.github.com/repos/Leantime/leantime/releases?per_page=100', { headers, signal: AbortSignal.timeout(5000) });
		if (!response.ok) return {};
		const releases = (await response.json()) as { tag_name: string; published_at: string | null }[];
		return Object.fromEntries(releases.filter((r) => r.published_at).map((r) => [r.tag_name.replace(/^v/, ''), r.published_at!.slice(0, 10)]));
	} catch {
		return {};
	}
}

export const GET: APIRoute = async () => {
	const items = data.items as Item[];
	const steps = data.steps as Step[];
	const themes = new Map(data.themes.map((t) => [t.id, t.title]));
	const known = (data as { released?: Record<string, string> }).released ?? {};

	const versions = [...new Set([...items.map((i) => i.since), ...steps.map((s) => s.since)])].sort((a, b) => cmp(b, a));
	const missing = versions.some((v) => !known[v]);
	const fromGitHub = missing ? await githubDates() : {};
	const today = new Date().toISOString().slice(0, 10);
	const dateOf = (v: string) => known[v] ?? fromGitHub[v] ?? fromGitHub[short(v)] ?? today;

	const entries = versions.map((version, index) => {
		const changes = items.filter((i) => i.since === version);
		const upgrade = steps.filter((s) => s.since === version);
		const security = upgrade.some((s) => s.kind === 'security');
		const previous = versions[index + 1];
		// The page shows everything new since the reader's version: since the release before this one.
		const link = previous ? `${PAGE}?from=${previous}` : PAGE;

		const parts: string[] = [];
		if (changes.length) {
			parts.push(
				`<ul>${changes
					.map((c) => {
						const title = c.link ? `<a href="${esc(absolute(c.link))}">${esc(c.title)}</a>` : esc(c.title);
						const theme = themes.get(c.theme);
						// Same labels as the page: the theme, and the plugin a feature needs.
						const labels = [theme, c.plugin ? `${c.plugin} plugin` : undefined].filter(Boolean).map((l) => esc(l!));
						return `<li><strong>${title}</strong>${labels.length ? ` (${labels.join(', ')})` : ''}: ${html(c.text)}</li>`;
					})
					.join('')}</ul>`,
			);
		}
		if (upgrade.length) {
			// Each step's plugin note too (versions a release needs, plugins that stop running), as on the page.
			parts.push(
				`<p><strong>Before you upgrade:</strong></p><ul>${upgrade
					.map((s) => `<li>${html(s.text)}${s.plugins ? `<br>Plugins: ${html(s.plugins)}` : ''}</li>`)
					.join('')}</ul>`,
			);
		}
		parts.push(
			`<p><a href="${esc(link)}">What's new in Leantime</a> · <a href="https://github.com/Leantime/leantime/releases/tag/v${esc(version)}">Release notes on GitHub</a></p>`,
		);

		const title = `Leantime ${short(version)}${security ? ': security release' : ''}`;
		return `		<item>
			<title>${xml(title)}</title>
			<link>${xml(link)}</link>
			<guid isPermaLink="false">leantime-release-${xml(version)}</guid>
			<pubDate>${new Date(`${dateOf(version)}T12:00:00Z`).toUTCString()}</pubDate>
			<description>${xml(parts.join(''))}</description>
		</item>`;
	});

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
	<channel>
		<title>What's new in Leantime</title>
		<link>${PAGE}</link>
		<atom:link href="${PAGE}rss.xml" rel="self" type="application/rss+xml" />
		<description>New features, fixes and upgrade notes for each Leantime release, from the Leantime documentation.</description>
		<language>en</language>
		<lastBuildDate>${new Date(`${dateOf(versions[0])}T12:00:00Z`).toUTCString()}</lastBuildDate>
${entries.join('\n')}
	</channel>
</rss>
`;
	return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
