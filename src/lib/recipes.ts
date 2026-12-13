/**
 * AI recipes: the pages under ai/ that use the MCP Server plugin, except the two hub pages that
 * list them (HUBS). A new recipe page is picked up with no extra work.
 *
 * Each recipe gets, from the shared components:
 * - one line under the title that names the assistants it works with (MarkdownContent.astro);
 * - a "Set it up" box at the end with the install guide and the MCP Server plugin (MarkdownContent.astro);
 * - the plugin label and plugin link tagged so marketplace visits from a recipe can be counted.
 */

export const MCP_SERVER_URL = 'https://marketplace.leantime.io/product/mcp-server/';
export const MCP_INSTALL_PATH = '/installation/leantime-mcp/';

/** The first line of every recipe, on the page and in its Markdown copy. */
export const WORKS_WITH = 'Works with Claude, ChatGPT or any AI assistant that supports MCP, on Leantime Cloud or your own server.';

/** Pages about recipes in general, not a recipe themselves. */
const HUBS = new Set(['ai/ai-for-project-management', 'ai/use-leantime-from-your-ai-assistant']);

interface RecipeData {
	plugin?: { name: string; url?: string };
}

/** Whether the page with this id is an AI recipe. */
export function isRecipe(id: string | undefined, data: RecipeData): boolean {
	return Boolean(id && id.startsWith('ai/') && !HUBS.has(id) && data.plugin?.name === 'MCP Server');
}

/** The recipe's slug from its address: ai/emails-to-tasks -> emails-to-tasks. */
export function recipeSlug(id: string): string {
	return id.replace(/^ai\//, '').replace(/\/$/, '');
}

/** The MCP Server plugin page, tagged with the recipe it was opened from. */
export function mcpServerUrl(id: string): string {
	const params = new URLSearchParams({
		utm_source: 'docs',
		utm_medium: 'mcp-recipes',
		utm_campaign: 'mcp',
		utm_content: recipeSlug(id),
	});
	return `${MCP_SERVER_URL}?${params.toString()}`;
}
