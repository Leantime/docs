import type { APIRoute } from 'astro';
import data from '../../data/whats-new.json';
import { pluginHistory, isSecurityRelease, marketplaceUrl, PLUGIN_UPDATES_PATH } from '../../lib/plugin-updates';

/**
 * The What's new feed, /whats-new/rss.xml: one entry per Leantime release, plugin release and mobile
 * app release or update, newest first, built from
 * the same data as the What's new pages (src/data/whats-new.json and src/data/plugin-updates.json),
 * so it needs no upkeep of its own.
 * Chat tools (Discord, Slack) and feed readers can follow it to hear about each release.
 *
 * Release dates are in whats-new.json under "released". A release that isn't listed there yet takes
 * its date from its GitHub release when the site is built; if GitHub can't be reached, the build date.
 */

const SITE = 'https://docs.leantime.io';
const PAGE = `${SITE}/whats-new/`;

type Item = { since: string; theme: string; title: string; text: string; link?: string; plugin?: string };
type Step = { since: string; text: string; kind?: 'database' | 'security'; plugins?: string };
type MobileEntry = { version: string; update?: number; released: string; requires?: string; items: { title: string; text: string; link?: string; platform?: string }[] };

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
const html = (s: string) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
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

	type Entry = { date: string; order: number; title: string; category: string; guid: string; link: string; parts: string[] };

	// Leantime releases: everything new in that version, and what to do before upgrading.
	const core: Entry[] = versions.map((version, index) => {
		const changes = items.filter((i) => i.since === version);
		const upgrade = steps.filter((s) => s.since === version);
		const security = upgrade.some((s) => s.kind === 'security');
		const previous = versions[index + 1];
		// The page shows everything new since the reader's version: since the release before this one.
		const link = previous ? `${PAGE}?from=${previous}` : PAGE;

		const parts: string[] = [`<p><strong>Leantime release</strong></p>`];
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
		return {
			date: dateOf(version),
			order: 0,
			title: `Leantime ${short(version)}${security ? ': security release' : ''}`,
			category: 'Leantime',
			guid: `leantime-release-${version}`,
			link,
			parts,
		};
	});

	// Plugin releases from src/data/plugin-updates.json, from the day plugin releases first went out on
	// this feed. Older history is on the Plugin updates page only: adding it here would post every old
	// release to the Discord and Slack channels that follow the feed. Guids stay as first published.
	const PLUGIN_FEED_FROM = '2026-11-20';
	const pluginPage = `${SITE}${PLUGIN_UPDATES_PATH}`;
	const plugins: Entry[] = pluginHistory().flatMap((p) =>
		p.releases
			.filter((r) => r.released >= PLUGIN_FEED_FROM)
			.map((r) => {
				const link = `${pluginPage}#${p.id}`;
				const security = isSecurityRelease(r);
				return {
					date: r.released,
					order: 1,
					title: `Plugin · ${p.name} ${r.version}${security ? ': security fix' : ''}`,
					category: 'Plugin',
					guid: `plugin-${p.feedKey ?? p.id}-${r.version}`,
					link,
					parts: [
						`<p><strong>Plugin update</strong>${r.needs ? ` · needs Leantime ${esc(r.needs)} or later` : ''}${r.updateBefore ? ` · update it before Leantime ${esc(r.updateBefore)}` : ''}</p>`,
						`<p>${html(r.text)}</p>`,
						...(r.details ? [`<p>${html(r.details)}</p>`] : []),
						...(r.security ? [`<p><strong>Security:</strong> ${html(r.security)}</p>`] : []),
						// No blanket "update after Leantime": some releases must go first (see the text above).
						`<p><a href="${esc(link)}">Every ${esc(p.name)} release</a> · <a href="${esc(marketplaceUrl(p.marketplace, p.id, 'plugin-updates-rss'))}">${esc(p.name)} on the marketplace</a> · Update it in <strong>My Apps</strong> (see <a href="${SITE}/installation/plugin-licenses/#how-do-plugin-updates-work">How do plugin updates work?</a>)</p>`,
					],
				};
			}),
	);

	// Mobile app releases and updates, as the app's own What's new names them ("1.1.0 update 4").
	const mobile: Entry[] = ((data as { mobile?: MobileEntry[] }).mobile ?? []).map((m) => {
		const name = `${m.version}${m.update ? ` update ${m.update}` : ''}`;
		const how = m.update ? 'arrives by itself the next time you open the app' : 'from the App Store and Google Play';
		return {
			date: m.released,
			order: 2,
			title: `Mobile app · ${name}`,
			category: 'Mobile app',
			guid: `mobile-app-${name.replace(/\s+/g, '-')}`,
			link: `${PAGE}#mobile-app-updates`,
			parts: [
				`<p><strong>Leantime app for iPhone and Android</strong> · ${how}${m.requires ? ` · needs Leantime ${esc(m.requires)} or later on your server (Leantime Cloud has it)` : ''}</p>`,
				`<ul>${m.items
					.map((i) => `<li><strong>${i.link ? `<a href="${esc(absolute(i.link))}">${esc(i.title)}</a>` : esc(i.title)}</strong>${i.platform ? ` (${esc(i.platform)} only)` : ''}: ${html(i.text)}</li>`)
					.join('')}</ul>`,
				`<p><a href="${PAGE}#mobile-app-updates">What's new in the app</a> · <a href="${SITE}/using-leantime/mobile-app-how-to/">Everyday tasks in the app</a></p>`,
			],
		};
	});

	// Newest first; on the same day, Leantime before plugins before the app, newer updates first.
	const all = [...core, ...plugins, ...mobile].sort(
		(a, b) => b.date.localeCompare(a.date) || a.order - b.order || b.guid.localeCompare(a.guid, undefined, { numeric: true }),
	);
	const entries = all.map(
		(e) => `		<item>
			<title>${xml(e.title)}</title>
			<link>${xml(e.link)}</link>
			<guid isPermaLink="false">${xml(e.guid)}</guid>
			<category>${xml(e.category)}</category>
			<pubDate>${new Date(`${e.date}T12:00:00Z`).toUTCString()}</pubDate>
			<description>${xml(e.parts.join(''))}</description>
		</item>`,
	);

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
	<channel>
		<title>What's new in Leantime</title>
		<link>${PAGE}</link>
		<atom:link href="${PAGE}rss.xml" rel="self" type="application/rss+xml" />
		<description>New in Leantime, its plugins and the mobile app: features, fixes and upgrade notes, from the Leantime documentation.</description>
		<language>en</language>
		<lastBuildDate>${new Date(`${all[0].date}T12:00:00Z`).toUTCString()}</lastBuildDate>
${entries.join('\n')}
	</channel>
</rss>
`;
	return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
