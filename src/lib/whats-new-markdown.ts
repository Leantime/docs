import data from '../data/whats-new.json';

/**
 * The What's new page as plain Markdown, for /whats-new.md and "Copy page for AI". The page itself
 * is one component (WhatsNew.astro) that filters by version in the browser, so its MDX source has
 * no text. This writes the full, unfiltered list from the same data, in the page's order, and
 * says the version that added each change so a reader (or an AI) can filter it.
 */
type Item = { since: string; theme: string; title: string; text: string; link?: string; plugin?: string; requested?: unknown; highlight?: boolean };
type Step = { since: string; text: string; kind?: 'database' | 'security'; plugins?: string };
type Plugin = { name: string; version: string; released?: string; needs: string | null; text: string; link?: string };
type MobileEntry = { version: string; update?: number; released: string; requires?: string; items: { title: string; text: string; link?: string }[] };

function cmp(a: string, b: string) {
	const x = a.split('.').map(Number);
	const y = b.split('.').map(Number);
	for (let i = 0; i < 3; i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) - (y[i] ?? 0);
	return 0;
}
const short = (v: string) => v.replace(/\.0$/, '');

function itemLine(i: Item): string {
	const name = i.link ? `[${i.title}](${i.link})` : i.title;
	const labels = [`Leantime ${short(i.since)}`, ...(i.plugin ? [`${i.plugin} plugin`] : [])].join(', ');
	return `- **${name}** (${labels}): ${i.text}`;
}

export function whatsNewMarkdown(): string {
	const items = (data.items as Item[]).slice().sort((a, b) => cmp(b.since, a.since));
	const steps = (data.steps as Step[]).slice().sort((a, b) => cmp(a.since, b.since));
	// Each plugin's newest release, as on the page.
	const plugins = [...new Map((data.plugins as Plugin[]).slice().sort((a, b) => cmp(a.version, b.version)).map((p) => [p.name, p])).values()].sort((a, b) => a.name.localeCompare(b.name));
	const mobile = ((data as { mobile?: MobileEntry[] }).mobile ?? []).slice().sort((a, b) => b.released.localeCompare(a.released) || (b.update ?? 0) - (a.update ?? 0));
	const out: string[] = [];

	out.push(
		`Every change since Leantime ${data.oldest}, with the version that added it. You get the changes newer than the version you're on. To see only those, open https://docs.leantime.io/whats-new/?from=3.10 with your own version. In Leantime, your version is under **?** (top right), then **System**.`,
		'',
		`## Getting to Leantime ${data.latest}`,
		'',
		"One upgrade takes you straight there. You don't need the versions in between. On Leantime 2.x? Read [From 2.x to 3.x](/installation/upgrade-guide/#from-2x-to-3x) first.",
		'',
		'1. **Back up** your database and files (see [Backup and restore](/installation/backup-restore/)).',
		'2. **Update.** With Docker: `docker compose pull`, then `docker compose up -d`. Other installs: see [Upgrade Leantime](/installation/upgrade-guide/).',
		'3. **Open Leantime** and select **Update Now!** if it asks. Then sign in again.',
		'',
		'### Before you start',
		'',
		'Only the steps for versions newer than yours apply.',
		'',
	);
	for (const s of steps) {
		const kind = s.kind === 'database' ? ' (database update)' : s.kind === 'security' ? ' (security release)' : '';
		out.push(`- **Leantime ${short(s.since)}**${kind}: ${s.text}${s.plugins ? ` Plugins: ${s.plugins}` : ''}`);
	}
	out.push(
		'',
		`[Download Leantime ${data.latest}](https://github.com/Leantime/leantime/releases/latest) · [Full upgrade guide](/installation/upgrade-guide/)`,
		'',
		"Need a hand? Ask the [Leantime community on Discord](https://discord.gg/4zMzJtAq9z), or see the [Leantime team's paid services](https://marketplace.leantime.io/product-category/services/). On Leantime Cloud you're always on the latest version.",
		'',
		'## The biggest changes',
		'',
		...items.filter((i) => i.highlight).map(itemLine),
		'',
		'## From your requests',
		'',
		'These started as requests on GitHub.',
		'',
		...items.filter((i) => i.requested).map(itemLine),
		'',
		`## Everything new (${items.length})`,
		'',
	);
	for (const t of data.themes) {
		const list = items.filter((i) => i.theme === t.id);
		if (!list.length) continue;
		out.push(`### ${t.title}`, '', ...list.map(itemLine), '');
	}
	out.push(
		'## Plugin updates',
		'',
		'Plugins have their own versions. Update them in **My Apps** after you update Leantime (see [How do plugin updates work?](/installation/plugin-licenses/#how-do-plugin-updates-work)). The latest version of each plugin:',
		'',
		...plugins.map((p) => `- **${p.link ? `[${p.name}](${p.link})` : p.name} ${p.version}**${p.needs ? ` (needs Leantime ${p.needs})` : ''}: ${p.text}`),
	);
	if (mobile.length) {
		out.push(
			'',
			'## Mobile app updates',
			'',
			'The Leantime app for iPhone and Android has its own versions. Some updates arrive by themselves the next time you open the app; new versions come from the App Store or Google Play (see [Leantime on your phone](/using-leantime/mobile-app/)).',
			'',
			...mobile.flatMap((m) =>
				m.items.map((i) => `- **${i.link ? `[${i.title}](${i.link})` : i.title}** (app ${m.version}${m.update ? ` update ${m.update}` : ''}${m.requires ? `, needs Leantime ${m.requires}` : ''}): ${i.text}`),
			),
		);
	}
	return out.join('\n') + '\n';
}
