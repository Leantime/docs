/**
 * Search words can hold things people shouldn't have typed: an email address, a token, a pasted
 * log line. Before search words leave the browser for analytics, in an event or in an address,
 * they go through cleanSearch. The analytics snippets in astro.config.mjs (Google Analytics, Ahrefs)
 * repeat the same rules inline (cleanAddress), because they run before any module loads; keep them in step.
 */

/**
 * Trims to 100 characters and replaces email addresses and unbroken strings of 30+ characters
 * (tokens, keys, pasted log lines). Setting names in capitals and underscores, like
 * LEAN_OIDC_REQUIRE_VERIFIED_EMAIL, are kept: people search for them, and they're not secret.
 */
export const cleanSearch = (text: string) =>
	text
		.trim()
		.replace(/\S+@\S+\.\S+/g, '[email]')
		.replace(/\S{30,}/g, (word) => (/^[A-Z_]+$/.test(word) ? word : '[long text]'))
		.replace(/\s+/g, ' ')
		.slice(0, 100);

/** The same address with its `q` (the search page's words) cleaned. Anything else is left alone. */
export const cleanSearchUrl = (value: string) => {
	try {
		const url = new URL(value);
		const q = url.searchParams.get('q');
		if (q === null) return value;
		url.searchParams.set('q', cleanSearch(q));
		return url.toString();
	} catch {
		return value;
	}
};
