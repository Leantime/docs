// Fails the build when a docs address that Leantime or the marketplace links to is gone.
//
// Released versions of Leantime keep these links for years, so a page or a #section in this
// list must keep existing. Renamed a heading? Put <span id="old-id"></span> above it.
// Moved a page? Add a redirect in astro.config.mjs and point the entry here at the new place.
//
// Runs after `astro build`, on the built pages in dist/, so it sees the real heading ids.
// Run on its own (after a build) with: node scripts/check-app-links.mjs
import { existsSync, readFileSync } from 'node:fs';

const LINKS = {
	// Leantime (core): links in the app and its language files.
	core: [
		'/using-leantime/company-settings/#telemetry',
		'/using-leantime/user-management/#roles',
		'/using-leantime/calendars/#how-do-i-see-my-google-outlook-or-apple-calendar-in-leantime',
		'/using-leantime/import-csv/',
		'/plugins/daily-intentions/',
	],
	// Leantime (core): help links in setup, update and plugin error messages.
	errors: [
		'/installation/common-issues/#install-database-connection',
		'/installation/common-issues/#install-incomplete',
		'/installation/common-issues/#install-has-data',
		'/installation/backup-restore/#backup-before-update-failed',
		'/installation/upgrade-guide/#database-update-failed',
		'/installation/email-configuration/#email-not-sent',
		'/installation/plugin-installation/#marketplace-unreachable',
		'/installation/plugin-installation/#plugin-wont-enable',
		'/installation/plugin-installation/#plugin-not-supported-on-server',
		'/installation/scheduled-jobs-and-redis/#jobs-not-running',
		// "Plugin could not be turned on" when its files are missing.
		'/installation/plugin-installation/#plugin-disappears-after-container-restart',
	],
	// marketplace.leantime.io: help links for each reason a license is refused.
	marketplace: [
		'/installation/plugin-licenses/#where-do-i-find-my-license-key',
		'/installation/plugin-licenses/#what-happens-when-we-have-more-users-than-the-license-allows',
		'/installation/plugin-licenses/#what-are-installations',
		'/installation/plugin-licenses/#can-i-move-a-plugin-license-to-another-server',
		'/installation/plugin-licenses/#what-happens-to-plugins-when-i-update-leantime',
		'/installation/plugin-licenses/#how-do-plugin-updates-work',
		'/installation/plugin-licenses/#where-can-i-get-help-with-a-plugin',
		'/installation/buy-plugins/#i-bought-a-bundle-which-key-do-i-use',
		'/installation/buy-plugins/#do-i-have-to-pay-every-year',
	],
};

const problems = [];
for (const [source, links] of Object.entries(LINKS)) {
	for (const link of links) {
		const [path, id] = link.split('#');
		const file = new URL(`../dist${path.replace(/\/?$/, '/')}index.html`, import.meta.url);
		if (!existsSync(file)) {
			problems.push(`${link} (${source}): the page doesn't exist`);
			continue;
		}
		if (id && !readFileSync(file, 'utf8').includes(`id="${id}"`)) {
			problems.push(`${link} (${source}): no element with id="${id}" on the page`);
		}
	}
}

if (problems.length) {
	console.error('Docs addresses that Leantime or the marketplace links to are missing:\n');
	for (const problem of problems) console.error(`  ${problem}`);
	console.error('\nKeep them working: see the comment at the top of scripts/check-app-links.mjs.');
	process.exit(1);
}
console.log(`check-app-links: all ${Object.values(LINKS).flat().length} linked docs addresses exist.`);
