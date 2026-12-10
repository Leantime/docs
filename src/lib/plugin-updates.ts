import data from '../data/plugin-updates.json';

/**
 * Plugin release history (src/data/plugin-updates.json), shared by the Plugin updates page, the
 * What's new page's plugin box, the RSS feed and the Markdown copies.
 */
export type PluginRelease = {
	version: string;
	released: string;
	needs: string | null;
	kind: 'feature' | 'fix' | 'security' | 'compatibility' | 'maintenance';
	text: string;
	details?: string;
	security?: string;
	updateBefore?: string;
};
export type PluginHistory = {
	id: string;
	name: string;
	marketplaceName?: string;
	/** What the plugin does, for the latest-versions list when no release since May 2026 adds a feature. */
	about?: string;
	/** The release to feature in "The latest version of each plugin", when it isn't the newest feature release. */
	highlight?: string;
	/** The RSS guid key, when it differs from id (items already published keep their guid). */
	feedKey?: string;
	link: string;
	marketplace: string;
	releases: PluginRelease[];
};

export const PLUGIN_UPDATES_PATH = '/plugins/whats-new/';
export const MARKETPLACE_HOME = 'https://marketplace.leantime.io/';

/**
 * A marketplace link tagged like the recipes' links (src/lib/recipes.ts), so PostHog (leantime-oss)
 * shows which plugin and which place on the page or feed sent the visit:
 * utm_source=docs, utm_medium=plugin-updates or plugin-updates-rss, utm_content=<plugin id>.
 */
export function marketplaceUrl(url: string, content: string, medium: 'plugin-updates' | 'plugin-updates-rss' = 'plugin-updates'): string {
	const params = new URLSearchParams({ utm_source: 'docs', utm_medium: medium, utm_campaign: 'plugins', utm_content: content });
	return `${url}?${params.toString()}`;
}

export function cmpVersion(a: string, b: string): number {
	const x = a.split('.').map(Number);
	const y = b.split('.').map(Number);
	for (let i = 0; i < 3; i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) - (y[i] ?? 0);
	return 0;
}

/** Every plugin, A to Z, with its releases newest first. */
export function pluginHistory(): PluginHistory[] {
	return (data.plugins as PluginHistory[])
		.map((p) => ({ ...p, releases: p.releases.slice().sort((a, b) => cmpVersion(b.version, a.version)) }))
		.sort((a, b) => a.name.localeCompare(b.name));
}

export const isSecurityRelease = (r: PluginRelease) => r.kind === 'security' || !!r.security;

/**
 * The release that shows what a plugin can do now: the one named in `highlight`, else the newest
 * feature release, else the newest release. "Dialogs look like the rest of Leantime" doesn't sell a plugin.
 */
export function featuredRelease(p: PluginHistory): PluginRelease | undefined {
	return p.releases.find((r) => r.version === p.highlight) ?? p.releases.find((r) => r.kind === 'feature');
}

/** The line for a plugin in the latest-versions list: its featured release, else what it does, else its newest release. */
export function featuredLine(p: PluginHistory): { text: string; newIn?: string } {
	const f = featuredRelease(p);
	if (f) return { text: f.text, newIn: f.version !== p.releases[0].version ? f.version : undefined };
	return { text: p.about ?? p.releases[0].text };
}

/** The page as plain Markdown, for /plugins/whats-new.md and "Copy page for AI". */
export function pluginUpdatesMarkdown(): string {
	const plugins = pluginHistory();
	const out: string[] = [
		'Every plugin release, newest first, with the Leantime version it needs. Update plugins in **My Apps** (see [How do plugin updates work?](/installation/plugin-licenses/#how-do-plugin-updates-work)). To see only what is newer than your version, open https://docs.leantime.io/plugins/whats-new/?plugin=programs&from=1.5.1 with your plugin and version.',
		'',
		'## Security and privacy fixes',
		'',
	];
	plugins
		.flatMap((p) => p.releases.filter(isSecurityRelease).map((r) => ({ p, r })))
		.sort((a, b) => b.r.released.localeCompare(a.r.released))
		.forEach(({ p, r }) => out.push(`- **${p.name} ${r.version}** (${r.released}${r.needs ? `, needs Leantime ${r.needs}` : ''}): ${r.security ?? r.text}`));
	out.push(
		'',
		'## How do I update a plugin?',
		'',
		'On Leantime Cloud, plugins update for you. On your own server:',
		'',
		"1. **Check the Leantime version it needs.** If your Leantime is older, update Leantime first (see [Upgrade Leantime](/installation/upgrade-guide/)).",
		"2. **Open Company → Leantime Apps → My Apps** and click **Update** next to the plugin. Leantime keeps the version you had and puts it back if the new one doesn't load.",
		'3. **Or let Leantime do it.** Turn on **Update plugins automatically** in My Apps. Minor and patch updates then install by themselves. A new major version waits for you.',
		'',
		...plugins.flatMap((p) => p.releases.filter((r) => r.updateBefore).map((r) => `- **${p.name} ${r.version}**: update before Leantime ${r.updateBefore}. ${r.text}`)),
		'- Your license includes one year of updates. After that you can renew on the marketplace for newer versions.',
	);
	out.push('', '## The latest version of each plugin, and what it can do', '');
	plugins.forEach((p) => {
		const f = featuredLine(p);
		out.push(`- **[${p.name}](${p.link}) ${p.releases[0].version}** (${p.releases[0].released}):${f.newIn ? ` New in ${f.newIn}:` : ''} ${f.text} [Get it on the marketplace](${marketplaceUrl(p.marketplace, p.id)})`);
	});
	for (const p of plugins) {
		out.push('', `## ${p.name}`, '');
		out.push(`${p.marketplaceName ? `Called ${p.marketplaceName} on the marketplace. ` : ''}[About ${p.name}](${p.link}) · [${p.name} on the Leantime Marketplace](${marketplaceUrl(p.marketplace, p.id)})`, '');
		for (const r of p.releases) {
			const labels = [r.released, ...(r.needs ? [`needs Leantime ${r.needs}`] : []), ...(isSecurityRelease(r) ? ['security fix'] : []), ...(r.updateBefore ? [`update before Leantime ${r.updateBefore}`] : [])];
			out.push(`- **${r.version}** (${labels.join(', ')}): ${r.text}${r.details ? ` ${r.details}` : ''}${r.security ? ` Security: ${r.security}` : ''}`);
		}
	}
	return out.join('\n') + '\n';
}
