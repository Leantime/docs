/**
 * What a recipe needs besides Leantime connected to an AI assistant (every recipe needs that).
 * Set on a recipe page as front matter, e.g.
 *
 *   alsoNeeds:
 *     - need: recurring-tasks
 *       for: for bills that repeat
 *       without: add each bill as its own to-do
 *
 * The recipe's "At a glance" box lists each one under "You need", and the recipes table
 * (src/content/docs/ai/guides.md) shows its tag in the "Also needs" column.
 * scripts/check-recipe-needs.mjs fails the build when the two disagree.
 */
export type NeedKey = 'photos' | 'schedule' | 'files' | 'gmail' | 'coding-agent' | 'recurring-tasks' | 'caldav' | 'strategy-pro' | 'programs' | 'notes' | 'custom-fields' | 'whiteboards';

export interface Need {
	/** The word in the recipes table's "Also needs" column. */
	tag: string;
	/** The line in "You need", in the same Markdown as glance.needs. */
	line: string;
	/** For plugins: how Leantime Cloud and your own server get it. */
	plugin?: { name: string; url: string; free?: boolean };
}

export const NEEDS: Record<NeedKey, Need> = {
	photos: { tag: 'Photos', line: 'An assistant that accepts photos (see [Which assistant can do what?](/ai/guides/#which-assistant-can-do-what))' },
	schedule: { tag: 'Schedule', line: 'To run on its own: an assistant that can work on a schedule (see [Have your AI assistant check in on a schedule](/ai/assistant-on-a-schedule/))' },
	files: { tag: 'Files', line: 'For a PDF or spreadsheet: an assistant that makes files (see [Which assistant can do what?](/ai/guides/#which-assistant-can-do-what))' },
	gmail: { tag: 'Gmail', line: 'Gmail connected to your assistant' },
	'coding-agent': { tag: 'Coding agent', line: 'A coding agent, like Claude Code' },
	'recurring-tasks': {
		tag: 'Recurring Tasks',
		line: '**Recurring Tasks plugin**',
		plugin: { name: 'Recurring Tasks', url: 'https://marketplace.leantime.io/product/recurring-tasks/' },
	},
	'strategy-pro': {
		tag: 'Strategy Pro',
		line: '**Strategy Pro plugin** (Leantime Strategies on the marketplace)',
		plugin: { name: 'Strategy Pro', url: 'https://marketplace.leantime.io/product/leantime-strategies/' },
	},
	programs: {
		tag: 'Programs',
		line: '**Programs plugin** (Program Plans on the marketplace)',
		plugin: { name: 'Programs', url: 'https://marketplace.leantime.io/product/leantime-program-plans/' },
	},
	notes: {
		tag: 'Notes',
		line: '**Notes plugin**',
		plugin: { name: 'Notes', url: 'https://marketplace.leantime.io/product/leantime-notes/' },
	},
	'custom-fields': {
		tag: 'Custom Fields',
		line: '**Custom Fields plugin**',
		plugin: { name: 'Custom Fields', url: 'https://marketplace.leantime.io/product/leantime-customfields/' },
	},
	whiteboards: {
		tag: 'Whiteboards',
		line: '**Whiteboards plugin**',
		plugin: { name: 'Whiteboards', url: 'https://marketplace.leantime.io/product/leantime-whiteboards/' },
	},
	caldav: {
		tag: 'CalDAV',
		line: '**CalDAV Calendar Sync plugin**',
		plugin: { name: 'CalDAV Calendar Sync', url: 'https://marketplace.leantime.io/product/caldav-calendar-sync/', free: true },
	},
};

/** The lines a need adds to "You need": the need itself, then for a plugin where it comes from and what to do without it. */
export function needLines(need: NeedKey, without?: string, purpose?: string): string[] {
	const n = NEEDS[need];
	const first = purpose ? `${n.line}, ${purpose}` : n.line;
	if (!n.plugin) return [without ? `${first}. Without it: ${without}.` : first];
	return [
		first,
		'Leantime Cloud: included.',
		n.plugin.free ? `Your own server: free on the [Marketplace](${n.plugin.url}).` : `Your own server: buy it on the [Marketplace](${n.plugin.url}).`,
		...(without ? [`Without it: ${without}.`] : []),
	];
}
