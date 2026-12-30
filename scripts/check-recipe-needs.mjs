// Fails the build when the recipes table's "Also needs" tags don't match each recipe's `alsoNeeds`
// front matter (src/lib/recipe-needs.ts). Run by `npm run build`.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const DIR = 'src/content/docs/ai';
const TAGS = {
	photos: 'Photos',
	schedule: 'Schedule',
	files: 'Files',
	gmail: 'Gmail',
	'coding-agent': 'Coding agent',
	'recurring-tasks': 'Recurring Tasks',
	caldav: 'CalDAV',
	'strategy-pro': 'Strategy Pro',
	programs: 'Programs',
	notes: 'Notes',
	'custom-fields': 'Custom Fields',
	whiteboards: 'Whiteboards',
};

const fromFrontMatter = {};
for (const file of readdirSync(DIR).filter((f) => /\.mdx?$/.test(f))) {
	const text = readFileSync(join(DIR, file), 'utf8');
	const front = text.startsWith('---') ? text.split('---')[1] : '';
	// Quoted or not: need: photos, need: "photos" and need: 'photos' are the same value.
	const keys = [...front.matchAll(/^ {2}- need: *(["']?)([\w-]+)\1 *$/gm)].map((m) => m[2]);
	for (const key of keys) if (!TAGS[key]) throw new Error(`${file}: unknown need "${key}"`);
	fromFrontMatter[file.replace(/\.mdx?$/, '')] = keys.map((k) => TAGS[k]).sort();
}

const table = readFileSync(join(DIR, 'guides.md'), 'utf8');
const problems = [];
for (const line of table.split('\n')) {
	const slug = line.startsWith('| ') && line.match(/\]\(\/ai\/([^/)]+)\/\)/)?.[1];
	if (!slug) continue;
	const cells = line.split(' | ');
	const tags = [...cells[cells.length - 1].matchAll(/<span class="lt-pill">([^<]+)<\/span>/g)].map((m) => m[1]).sort();
	const expected = fromFrontMatter[slug] ?? [];
	if (tags.join(',') !== expected.join(',')) {
		problems.push(`ai/guides.md: "${slug}" shows [${tags.join(', ')}] but its front matter says [${expected.join(', ')}]`);
	}
}
if (problems.length) {
	console.error(`Recipe "Also needs" mismatch:\n${problems.join('\n')}`);
	process.exit(1);
}
console.log('Recipe "Also needs" tags match the recipes.');
