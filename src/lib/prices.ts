import prices from '../data/plugin-prices.json';

/**
 * The rows behind "What Leantime costs for your team", for one team size. PriceBySize.astro
 * renders them as HTML tables, and pricesMarkdown() writes them as Markdown for the page's .md
 * copy, so both always show the same prices from src/data/plugin-prices.json.
 */

export interface OptionRow {
	option: string;
	firstYear: string;
	howYouPay: string;
	whatYouGet: string;
}

export interface PluginRow {
	name: string;
	url: string;
	price: string;
	adds: string;
}

export const sizes: number[] = prices.sizes;
export const DEFAULT_SIZE = 10;

export const usd = (n: number): string => '$' + n.toLocaleString('en-US');

export const sizeLabel = (n: number): string => `up to ${n} users`;

export const checkedDate: string = new Date(`${prices.checked}T12:00:00Z`).toLocaleDateString('en-US', {
	month: 'long',
	day: 'numeric',
	year: 'numeric',
	timeZone: 'UTC',
});

export const PLUGIN_CAPTION_TAIL = 'for your own server. Each price includes the first year of updates.';

export const NOTE_TEXT =
	'The first-year price puts every option on the same footing. Plugins and the bundle are paid once and include the first year of updates. Their updates plan then renews each year until you cancel it. Leantime Cloud is per user, every month or every year.';

export const PRICING_URL = 'https://leantime.io/pricing/';
export const MARKETPLACE_URL = 'https://marketplace.leantime.io/';

/** The "Your options" rows for team size n. */
export function optionRows(n: number): OptionRow[] {
	const i = sizes.indexOf(n);
	const bundle = (prices.bundle.prices as Record<string, number>)[String(n)];
	const everyPlugin = prices.plugins.reduce((sum, p) => sum + p.prices[i], 0);
	const { yearlyPerUserPerMonth: yearly, monthlyPerUser: monthly } = prices.cloud;
	return [
		{
			option: 'Leantime Cloud, yearly',
			firstYear: usd(yearly * 12 * n),
			howYouPay: `Billed yearly: ${usd(yearly)} per user per month, for ${n} users`,
			whatYouGet: 'Every plugin except Advanced Authentication. We host and update it.',
		},
		{
			option: 'Leantime Cloud, monthly',
			firstYear: usd(monthly * 12 * n),
			howYouPay: `Billed monthly: ${usd(monthly * n)} a month (${usd(monthly)} per user), for ${n} users`,
			whatYouGet: 'The same as yearly',
		},
		{
			option: 'Open source',
			firstYear: '$0',
			howYouPay: 'Free (AGPLv3)',
			whatYouGet: 'All core features. You host it.',
		},
		{
			option: 'Open source + the plugin bundle',
			firstYear: bundle ? usd(bundle) : 'Not sold',
			howYouPay: bundle ? 'One-time, includes the first year of updates' : 'The bundle goes up to 100 users. Buy plugins one by one.',
			whatYouGet: 'Every plugin, on your own server',
		},
		{
			option: 'Open source + every plugin bought one by one',
			firstYear: usd(everyPlugin),
			howYouPay: 'One-time, includes the first year of updates',
			whatYouGet: 'Every plugin, on your own server',
		},
	];
}

/** One row per plugin for team size n. */
export function pluginRows(n: number): PluginRow[] {
	const i = sizes.indexOf(n);
	return prices.plugins.map((p) => ({
		name: p.name,
		url: p.url,
		price: p.prices[i] === 0 ? 'Free' : usd(p.prices[i]),
		adds: p.adds,
	}));
}

/** Every team size as Markdown tables, for the page's .md copy. */
export function pricesMarkdown(): string {
	const cell = (text: string) => text.replace(/\|/g, '\\|');
	const out: string[] = [];
	for (const n of sizes) {
		out.push(`### Prices for ${sizeLabel(n)}`, '');
		out.push(`Your options for ${sizeLabel(n)}:`, '');
		out.push('| Option | First-year price | How you pay | What you get |', '| --- | --- | --- | --- |');
		for (const r of optionRows(n)) out.push(`| ${cell(r.option)} | ${r.firstYear} | ${cell(r.howYouPay)} | ${cell(r.whatYouGet)} |`);
		out.push('', `Single plugins for ${sizeLabel(n)}, ${PLUGIN_CAPTION_TAIL}`, '');
		out.push('| Plugin | One-time price | What it adds |', '| --- | --- | --- |');
		for (const p of pluginRows(n)) out.push(`| [${cell(p.name)}](${p.url}) | ${p.price} | ${cell(p.adds)} |`);
		out.push('');
	}
	out.push(`${NOTE_TEXT} Prices checked on ${checkedDate}. For current prices, see the [pricing page](${PRICING_URL}) and the [Leantime Marketplace](${MARKETPLACE_URL}).`);
	return out.join('\n');
}
