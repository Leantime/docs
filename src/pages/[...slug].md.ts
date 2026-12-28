import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { whatsNewMarkdown } from '../lib/whats-new-markdown';
import { pluginUpdatesMarkdown } from '../lib/plugin-updates';
import { pricesMarkdown } from '../lib/prices';
import { needLines } from '../lib/recipe-needs';
import { isRecipe, mcpServerUrl, MCP_INSTALL_PATH, WORKS_WITH } from '../lib/recipes';

const SITE = 'https://docs.leantime.io';

/**
 * A plain Markdown copy of every page at /path/to/page.md, for AI assistants, agents and
 * tools that read Markdown better than HTML. Pages link to it with <link rel="alternate">.
 * The MDX homepage is skipped because its body is components, not text. What's new and Plugin
 * updates are one component each too, so their Markdown is written from the pages' data. The
 * prices page's <PriceBySize /> becomes Markdown tables written from the same price data.
 */
export const getStaticPaths: GetStaticPaths = async () => {
	// The home page's id is '' (and 'index' in some Starlight versions); skip both.
	const entries = await getCollection('docs', (entry) => entry.id !== '' && entry.id !== 'index' && entry.id !== '404' && !entry.data.draft);
	return entries.map((entry) => ({ params: { slug: entry.id }, props: { entry } }));
};

/**
 * MDX pages use components (Steps, Tabs, Cards); keep their text and drop the markup.
 * A tab becomes a bold label line so the alternatives stay apart. Page <style> blocks are dropped.
 */
function plainMarkdown(body: string): string {
	return body
		.replace(/^import .*$/gm, '')
		.replace(/^<style>[\s\S]*?<\/style>[ \t]*$/gm, '')
		.replace(/^[ \t]*<PriceBySize[ \t]*\/>[ \t]*$/gm, () => pricesMarkdown())
		.replace(/^\s*<TabItem[^>]*label=["']([^"']+)["'][^>]*>\s*$/gm, '**$1:**')
		.replace(/^\s*<\/?(Steps|Tabs|TabItem|CardGrid)\b[^>]*>\s*$/gm, '')
		.replace(/^\s*<(Card|LinkCard)\b[^>]*title=["']([^"']+)["'][^>]*href=["']([^"']+)["'][^>]*\/>\s*$/gm, '- [$2]($3)')
		.replace(/\n{3,}/g, '\n\n')
		.trim() + '\n';
}

/**
 * Note boxes (:::note, :::tip, :::caution, :::danger) become Markdown quotes that start with a bold
 * label, like "> **Caution: Archived counts as Done**". Tools that read the copy may not know `:::`.
 */
function noteBoxes(body: string): string {
	return body.replace(
		/^([ \t]*):::(note|tip|caution|danger)(?:\[(.*)\])?[ \t]*\n([\s\S]*?)\n[ \t]*:::[ \t]*$/gm,
		(_box, indent: string, type: string, title: string | undefined, text: string) => {
			const label = type[0].toUpperCase() + type.slice(1);
			const lines = [`**${title ? `${label}: ${title}` : label}**`, '', ...text.trim().split('\n')];
			return lines.map((line) => `${indent}> ${line.startsWith(indent) ? line.slice(indent.length) : line}`.trimEnd()).join('\n');
		},
	);
}

export const GET: APIRoute<{ entry: CollectionEntry<'docs'> }> = ({ props }) => {
	const { entry } = props;
	const url = `${SITE}/${entry.id}/`;
	// Root-relative links and images become absolute, so the file still works when copied elsewhere.
	const source = noteBoxes(entry.body ?? '');
	const absolute = (text: string) => text.replace(/(\]\(|src=["'])\//g, `$1${SITE}/`);
	const text = entry.id === 'whats-new' ? whatsNewMarkdown() : entry.id === 'plugins/whats-new' ? pluginUpdatesMarkdown() : entry.filePath?.endsWith('.mdx') ? plainMarkdown(source) : source;
	// A picture written as <img> to set its width becomes a normal Markdown picture.
	const pictures = (text: string) => text.replace(/<img\b[^>]*?\bsrc="([^"]+)"[^>]*?\balt="([^"]*)"[^>]*>/g, '![$2]($1)');
	// Notes for editors, like <!-- by-hand: 14582 --> on a recipe step, stay out of the copy AI tools read.
	const body = absolute(pictures(text).replace(/[ \t]*<!--[\s\S]*?-->/g, '').replace(/\n{3,}/g, '\n\n'));
	const header = [`# ${entry.data.title}`, ''];
	if (entry.data.description) header.push(`> ${entry.data.description}`, '');
	header.push(`Source: ${url}`, '');
	const { glance, alsoNeeds = [] } = entry.data;
	if (glance) {
		// Same list as the page's At a glance box: glance.needs, then each alsoNeeds entry with its plugin lines.
		const sentence = (line: string) => (/[.!?]$/.test(line) ? line : `${line}.`);
		const needs = [
			...(glance.needs ?? []),
			...alsoNeeds.map((n) => needLines(n.need, n.without, n.for).map(sentence).join(' ')),
		];
		header.push('## At a glance', '');
		if (glance.minutes)
			header.push(`- Time: ${glance.maxMinutes ? `${glance.minutes} to ${glance.maxMinutes}` : `about ${glance.minutes}`} minutes`);
		if (glance.level) header.push(`- Level: ${glance.level}`);
		if (needs.length) header.push(`- You need: ${needs.join('; ')}`);
		if (glance.where?.length) header.push(`- Where you'll work, in order: ${glance.where.map((place, i) => `${i + 1}. ${place}`).join('; ')}`);
		if (glance.result) header.push(`- At the end: ${glance.result}`);
		header.push('');
	}
	// AI recipes: the same first line and "Set it up" links as the page (MarkdownContent.astro).
	const recipe = isRecipe(entry.id, entry.data);
	const intro = recipe ? `${WORKS_WITH}\n\n` : '';
	const setup = recipe
		? [
				'',
				'',
				'## Set it up',
				'',
				`- Leantime Cloud: the MCP server is already on. Connect your assistant: ${SITE}${MCP_INSTALL_PATH}`,
				`- Your own server: get the MCP Server plugin (${mcpServerUrl(entry.id)}), then follow the install guide: ${SITE}${MCP_INSTALL_PATH}`,
				'',
			].join('\n')
		: '';
	return new Response(absolute(header.join('\n')) + '\n' + intro + body + setup, {
		headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
	});
};
