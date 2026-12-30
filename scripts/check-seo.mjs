// Lists search and cross-linking gaps in the pages. Broken links and anchors are already
// caught by starlight-links-validator during the build; this checks what it doesn't:
//
//   - a page without a hand-written description (missing, or the first paragraph cut off with "…")
//   - a description outside 110-160 characters, or a search title over 65 characters
//   - a page no other page links to (only the menu reaches it)
//   - an FAQ written as bold questions (3 or more `**Question?**` lines): question headings
//     (`### Question?`) give the page FAQPage data (src/routeData.ts) and an anchor per answer
//
// It also prints notes, which never fail the check:
//   - words from the search title (before any colon) that the page text never uses. Search
//     engines and AI answers look for those words on the page, not only in the title.
//
// It prints warnings and doesn't stop the build; with --strict it exits with an error instead,
// for checking a content PR before it merges. Generated reference pages (api/classes,
// technical/classes) and drafts are skipped.
//
// Run on its own with: node scripts/check-seo.mjs [--strict]
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = 'src/content/docs';
const SKIP = [/^api\/classes\//i, /^technical\/classes\//i, /^404\.mdx?$/i];
const strict = process.argv.includes('--strict');

function* files(dir) {
	for (const name of readdirSync(dir)) {
		const path = join(dir, name);
		if (statSync(path).isDirectory()) yield* files(path);
		else if (/\.mdx?$/.test(name)) yield path;
	}
}

// 'using-leantime/goals.md' -> '/using-leantime/goals/', 'ai/index.md' -> '/ai/'
const routeOf = (rel) => ('/' + rel.replace(/\.mdx?$/, '').replace(/(^|\/)index$/, '') + '/').replace(/\/+/g, '/').toLowerCase();
const front = (text, key) => text.match(new RegExp(`^${key}:\\s*"?(.*?)"?\\s*$`, 'm'))?.[1] ?? '';

const pages = new Map(); // route -> { rel, front, body }
for (const path of files(ROOT)) {
	const rel = relative(ROOT, path);
	if (SKIP.some((re) => re.test(rel))) continue;
	const text = readFileSync(path, 'utf8');
	const match = text.match(/^---\n([\s\S]*?)\n---\n/);
	if (match && /^draft:\s*true/m.test(match[1])) continue;
	pages.set(routeOf(rel), { rel, front: match ? match[1] : '', body: match ? text.slice(match[0].length) : text });
}

const warnings = [];
const notes = [];
// Words too common to expect on the page.
const STOP = new Set('a an and or the to of in on for with by your you from is are how do can my its at as be this that into more leantime'.split(' '));
const inbound = new Map([...pages.keys()].map((route) => [route, 0]));

for (const [route, page] of pages) {
	const description = front(page.front, 'description');
	if (!description || description.endsWith('…')) {
		warnings.push(`${page.rel}: no hand-written description (add one in the front matter)`);
	} else if (description.length < 110 || description.length > 160) {
		warnings.push(`${page.rel}: description is ${description.length} characters (aim for 110-160)`);
	}
	const searchTitle = page.front.match(/^\s+content:\s*"(.*)"\s*$/m)?.[1] || front(page.front, 'title');
	if (searchTitle.length > 65) warnings.push(`${page.rel}: search title is ${searchTitle.length} characters (aim for 65 or fewer)`);

	const body = page.body.replace(/^\s{0,3}(```|~~~)[\s\S]*?^\s{0,3}\1/gm, '');

	const boldQuestions = body.match(/^\*\*[^*\n]+\?\*\*\s*$/gm) ?? [];
	if (boldQuestions.length >= 3) {
		warnings.push(`${page.rel}: ${boldQuestions.length} questions in bold text (make them ### headings, for FAQ data and anchors)`);
	}

	// The words a reader sees, including sample prompts in code blocks: link labels stay, link and
	// image addresses go.
	const visible = page.body.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\]\([^)]*\)/g, ']');
	const text = (visible + ' ' + front(page.front, 'title')).toLowerCase();
	const titleWords = searchTitle.split(':')[0].toLowerCase().replace(/[^a-z0-9 -]/g, ' ').split(/\s+/)
		.filter((word) => word.length > 2 && !STOP.has(word));
	// Whole words only, so "plan" doesn't match "planet". Singular and plural count as the same
	// word in both directions: task/tasks, box/boxes, strategy/strategies, process/processes.
	const escape = (word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
	const forms = (word) => {
		const all = new Set([word, `${word}s`, `${word}es`]);
		if (word.endsWith('ies')) all.add(`${word.slice(0, -3)}y`);
		if (word.endsWith('y')) all.add(`${word.slice(0, -1)}ies`);
		// Only plurals that add -es: boxes, processes, watches, statuses. Not notes (note, not "not").
		if (/(ss|x|z|ch|sh|[^aeiou]us)es$/.test(word)) all.add(word.slice(0, -2));
		if (word.endsWith('s') && !word.endsWith('ss')) all.add(word.slice(0, -1));
		return [...all];
	};
	const missing = titleWords.filter((word) => !new RegExp(`\\b(${forms(word).map(escape).join('|')})\\b`).test(text));
	if (missing.length) notes.push(`${page.rel}: search title word${missing.length > 1 ? 's' : ''} not on the page: ${missing.join(', ')}`);
	const linked = new Set();
	for (const [, target] of body.matchAll(/\]\((\/[^)\s#]*)/g)) {
		const to = target.replace(/\/?$/, '/').toLowerCase();
		if (to !== route && inbound.has(to)) linked.add(to);
	}
	for (const to of linked) inbound.set(to, inbound.get(to) + 1);
}

for (const [route, count] of inbound) {
	if (count === 0 && route !== '/') warnings.push(`${pages.get(route).rel}: no other page links here (link it from the pages that mention it)`);
}

for (const warning of warnings.sort()) console.warn(`SEO: ${warning}`);
for (const note of notes.sort()) console.log(`SEO note: ${note}`);
console.log(`check-seo: ${pages.size} pages checked, ${warnings.length} to look at, ${notes.length} notes`);
if (strict && warnings.length) process.exit(1);
