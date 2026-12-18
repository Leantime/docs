// @ts-check
import { existsSync, readdirSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import starlightLlmsTxt from 'starlight-llms-txt';
import imageSize from './src/lib/image-size.mjs';
import noTranslateCode from './src/lib/no-translate.mjs';
import { AI_RECIPE_GROUPS, AI_RECIPES_PAGE, AI_RECIPES_LABEL as AI_RECIPES_PAGE_LABEL } from './src/lib/recipe-groups.mjs';

const SITE = 'https://docs.leantime.io';

// "Use Leantime" is grouped by task, like the app's own menu. A page shows up once its file exists,
// so pages from content PRs appear as soon as they're merged and converted. Every page in
// using-leantime/ must be in one of these groups: the build stops and names any page that isn't.
// "page|Label" sets a shorter menu label in the app's words; otherwise the page title is used.
const DOCS_DIR = new URL('./src/content/docs/', import.meta.url);
const pageExists = (slug) =>
	['.md', '.mdx', '/index.md', '/index.mdx'].some((ext) => existsSync(new URL(slug + ext, DOCS_DIR)));
const USE_LEANTIME_GROUPS = [
	['Your day', ['my-work-dashboard', 'weekly-planner', 'search', 'calendars', 'timesheets|Time tracking', 'start-a-timer|Start a timer', 'notes', 'notifications', 'reminders']],
	['Your account and phone', ['account-settings|Your account', 'missing-emails|Missing emails', 'mobile-app|On your phone', 'mobile-app-how-to|Everyday tasks in the app', 'keyboard-shortcuts', 'accessibility']],
	['Plan and track', ['managing-projects', 'task-management|To-Dos', 'swimlanes|Kanban swimlanes', 'tags', 'custom-fields|Custom Fields', 'roadmap-planning|Milestones', 'sprints', 'goals']],
	['Above your projects', ['programs', 'strategies']],
	['Think', ['idea-management|Ideas', 'blueprints', 'whiteboards', 'retrospectives']],
	['Write and share', ['comments|Comments and @mentions', 'docs', 'files', 'reports']],
	['Your team and company', ['managing-clients', 'user-management', 'custom-roles', 'company-settings', 'integrations|Chat tool updates', 'import-csv', 'move-from-trello', 'export-data|Export your data']],
];
// using-leantime pages that sit in another menu group instead (the Leantime Cloud group).
const PLACED_ELSEWHERE = ['delete-cloud-account', 'cloud-billing', 'cloud-security'];
const placedPages = new Set([
	...USE_LEANTIME_GROUPS.flatMap(([, pages]) => pages.map((entry) => entry.split('|')[0])),
	...PLACED_ELSEWHERE,
]);
const unplacedPages = readdirSync(new URL('using-leantime/', DOCS_DIR))
	.filter((file) => /\.mdx?$/.test(file))
	.map((file) => file.replace(/\.mdx?$/, ''))
	.filter((page) => !placedPages.has(page));
if (unplacedPages.length) {
	throw new Error(`Add ${unplacedPages.map((p) => `using-leantime/${p}`).join(', ')} to a group in USE_LEANTIME_GROUPS (astro.config.mjs).`);
}
// "Start here" in reading order: how to begin, what Leantime does, how to organize (with the
// examples by type of work nested under it), the first project and the FAQ.
// Pages appear once their file exists (some come from open content PRs).
const WORK_TYPES_LABEL = 'By type of work';
const WORK_TYPES = [
	'getting-started/client-work|Client work',
	'getting-started/product-and-game-development|Product and game development',
	'getting-started/nonprofits|Non-profits and NGOs',
	'getting-started/research|Research and academic work',
	'getting-started/teaching|Teaching and courses',
	'getting-started/your-own-work|Your own work',
];
// Self-hosting next to the header's Sign up (Leantime Cloud): the download page on leantime.io.
const DOWNLOAD_LABEL = 'Download Leantime';
const START_HERE = [
	'getting-started/get-started',
	DOWNLOAD_LABEL,
	'getting-started/features',
	'getting-started/organize-your-work',
	WORK_TYPES_LABEL,
	'getting-started/switch-from-jira|Switch from Jira',
	'installation/frequently-asked-questions|FAQ',
];
const menuEntries = (entries) =>
	entries
		.map((entry) => entry.split('|'))
		.filter(([slug]) => pageExists(slug))
		.map(([slug, menuLabel]) => (menuLabel ? { slug, label: menuLabel } : { slug }));
const workTypeItems = menuEntries(WORK_TYPES);
const startHereItems = START_HERE.flatMap((entry) => {
	if (entry === DOWNLOAD_LABEL) return [{ label: DOWNLOAD_LABEL, link: 'https://leantime.io/download-leantime/' }];
	if (entry !== WORK_TYPES_LABEL) return menuEntries([entry]);
	return workTypeItems.length ? [{ label: WORK_TYPES_LABEL, items: workTypeItems }] : [];
});

// Pages nested under a Use Leantime page in the menu, like the Blueprint templates under Blueprints.
const CHILD_PAGES = {
	blueprints: [
		'blueprints/project-value-canvas',
		'blueprints/project-brief',
		'blueprints/swot-analysis',
		'blueprints/lean-canvas',
		'blueprints/business-model-canvas',
		'blueprints/risk-analysis',
		'blueprints/environment-analysis',
		'blueprints/insights|Observe / Learn: Insights',
		'blueprints/logic-model|Logic Model',
	],
};
const useLeantimeEntry = ([page, menuLabel]) => {
	const entry = menuLabel ? { slug: `using-leantime/${page}`, label: menuLabel } : { slug: `using-leantime/${page}` };
	const children = menuEntries(CHILD_PAGES[page] ?? []);
	if (!children.length) return entry;
	return { label: menuLabel ?? page.charAt(0).toUpperCase() + page.slice(1), collapsed: true, items: [{ ...entry, label: 'Overview' }, ...children] };
};
const useLeantimeGroups = USE_LEANTIME_GROUPS.map(([label, pages]) => ({
	label,
	items: pages
		.map((entry) => entry.split('|'))
		.filter(([page]) => pageExists(`using-leantime/${page}`))
		.map(useLeantimeEntry),
})).filter((group) => group.items.length > 0);

// AI, plugins and project management concepts, in reading order. Pages appear once their file exists.
// AI with Leantime is its own top-level group. The AI guides sit in it at AI_GUIDES_SLOT's place, one level down:
// AI guides (ai/guides), then one collapsed group per section of that page (src/lib/recipe-groups.mjs, which the
// breadcrumbs in src/routeData.ts read too). Every page in ai/ must be in a group or in AI_PAGES.
const AI_GUIDES_SLOT = 'AI guides and their groups';
const AI_PAGES = [
	'ai|Overview',
	'ai/use-leantime-from-your-ai-assistant',
	'ai/agents|How Leantime works with AI agents',
	'ai/use-ai-safely|Use AI assistants and agents safely',
	AI_GUIDES_SLOT,
	'ai/leantime-cloud-ai|L.E.O. in Leantime Cloud',
	'installation/leantime-mcp|MCP server: connect your assistant',
	'ai/working-with-ai',
	'ai/glossary|Glossary',
];
const aiRecipeItems = [
	...menuEntries([`${AI_RECIPES_PAGE}|${AI_RECIPES_PAGE_LABEL}`]),
	...AI_RECIPE_GROUPS.map((group) => ({ label: group.label, collapsed: true, items: menuEntries(group.items) })).filter(
		(group) => group.items.length > 0,
	),
];
const placedAiPages = new Set([
	AI_RECIPES_PAGE,
	...AI_PAGES.filter((entry) => entry !== AI_GUIDES_SLOT).map((entry) => entry.split('|')[0]),
	...AI_RECIPE_GROUPS.flatMap((group) => group.items.map((entry) => entry.split('|')[0])),
]);
const unplacedAiPages = readdirSync(new URL('ai/', DOCS_DIR))
	.filter((file) => /\.mdx?$/.test(file) && !/^index\.mdx?$/.test(file))
	.map((file) => `ai/${file.replace(/\.mdx?$/, '')}`)
	.filter((page) => !placedAiPages.has(page));
if (unplacedAiPages.length) {
	throw new Error(`Add ${unplacedAiPages.join(', ')} to a group in src/lib/recipe-groups.mjs (or to AI_PAGES in astro.config.mjs).`);
}
const aiItems = AI_PAGES.flatMap((entry) => {
	if (entry !== AI_GUIDES_SLOT) return menuEntries([entry]);
	return aiRecipeItems;
});
// Plugins sit under Self-host Leantime: on Leantime Cloud they're already on, and how to use each one is under Use Leantime.
const PLUGIN_PAGES = [
	'installation/using-plugins|Overview',
	'installation/buy-plugins|Buying plugins',
	'installation/plugin-installation|Installing plugins',
	'installation/plugin-licenses|Licenses and updates',
	'plugins/whats-new|What\'s new in plugins',
	'plugins/strategy-pro',
	'plugins/programs',
	'plugins/whiteboards',
	'plugins/custom-fields',
	'plugins/recurring-todos',
	'plugins/notes',
	'plugins/pomodoro',
	'plugins/daily-intentions',
	'plugins/weekly-planner',
	'plugins/advanced-authentication',
	'plugins/custom-roles',
	'plugins/caldav|CalDAV Calendar Sync',
];
const CONCEPT_PAGES = [
	'knowledge-base|Overview',
	'knowledge-base/whatislean|Lean',
	'knowledge-base/agile|Agile',
	'knowledge-base/scrum',
	'knowledge-base/kanban',
	'knowledge-base/phasesofproject',
	'knowledge-base/idea-development',
	'knowledge-base/logic-model|Logic models',
	'knowledge-base/timeboxing|Time boxing',
];

/**
 * Site-wide structured data: who publishes the docs, the product they describe and its source code.
 * The Organization @id matches the one on leantime.io, so search engines join the two sites.
 * Per-page data (TechArticle / APIReference, BreadcrumbList, FAQPage) is added in src/routeData.ts.
 */
const siteSchema = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'Organization',
			'@id': 'https://leantime.io/#organization',
			name: 'Leantime',
			url: 'https://leantime.io/',
			logo: 'https://leantime.io/wp-content/uploads/2023/03/leantime-gradient-logo-350-100-transparent.webp',
			sameAs: [
				'https://github.com/Leantime',
				'https://www.linkedin.com/company/leantime/',
				'https://x.com/intheleantime',
				'https://facebook.com/intheleantime',
				'https://hub.docker.com/r/leantime/leantime',
			],
		},
		{
			'@type': 'WebSite',
			'@id': `${SITE}/#website`,
			name: 'Leantime Documentation',
			url: `${SITE}/`,
			description: 'Documentation for Leantime, the open source project management system: self-hosting, configuration, SSO, plugins, the API and the MCP server.',
			inLanguage: 'en',
			about: { '@id': 'https://leantime.io/#software' },
			publisher: { '@id': 'https://leantime.io/#organization' },
		},
		{
			'@type': 'SoftwareApplication',
			'@id': 'https://leantime.io/#software',
			name: 'Leantime',
			description:
				'Open source project management system for non-project managers. Combines strategy, planning and execution, and is designed for people with ADHD, dyslexia and autism. Self-hosted or cloud.',
			applicationCategory: 'BusinessApplication',
			applicationSubCategory: 'Project management software',
			operatingSystem: 'Linux, Windows, macOS (Docker, or PHP 8.2+ with MySQL or MariaDB)',
			softwareRequirements: 'PHP 8.2 or later and MySQL 8.0+ or MariaDB 10.6+, or Docker',
			featureList: [
				'Task management with kanban boards, lists and Gantt timelines',
				'Milestones, sprints and roadmaps',
				'Goals and strategy boards (Lean Canvas, SWOT, idea boards)',
				'Timesheets and time tracking',
				'Docs and wiki',
				'Single sign-on with OpenID Connect and LDAP',
				'JSON-RPC API and MCP server for AI assistants',
				'Plugins and marketplace',
			],
			keywords: 'open source project management, self-hosted project management, kanban, agile, scrum, Jira alternative, Asana alternative, ClickUp alternative, neurodiversity-friendly',
			url: 'https://leantime.io/',
			downloadUrl: 'https://github.com/Leantime/leantime/releases',
			installUrl: `${SITE}/installation/installation-types/`,
			license: 'https://www.gnu.org/licenses/agpl-3.0.en.html',
			isAccessibleForFree: true,
			offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', description: 'Free and open source to self-host' },
			publisher: { '@id': 'https://leantime.io/#organization' },
			sameAs: ['https://github.com/Leantime/leantime', 'https://hub.docker.com/r/leantime/leantime'],
		},
		{
			'@type': 'SoftwareSourceCode',
			'@id': 'https://github.com/Leantime/leantime#code',
			name: 'Leantime',
			codeRepository: 'https://github.com/Leantime/leantime',
			programmingLanguage: ['PHP', 'JavaScript'],
			runtimePlatform: 'PHP 8.2+',
			license: 'https://www.gnu.org/licenses/agpl-3.0.en.html',
			targetProduct: { '@id': 'https://leantime.io/#software' },
			author: { '@id': 'https://leantime.io/#organization' },
		},
	],
};

/**
 * Old docsify links: /#/installation/x?id=y and /installation/x?id=y.
 * Hash fragments never reach the server, so this has to happen in the browser.
 */
const legacyRedirect = `(function(){try{
var h=location.hash;
if(h.indexOf('#/')===0){var p=h.slice(2),id='',q=p.indexOf('?id=');
if(q>-1){id=p.slice(q+4);p=p.slice(0,q);}
p=p.replace(/\\.md$/,'').replace(/(^|\\/)README$/i,'').replace(/^\\/+|\\/+$/g,'');
// Same slug rules as the migrated pages: decoded, lower case, spaces as hyphens.
try{p=decodeURIComponent(p);}catch(e){}
p=p.toLowerCase().replace(/\\s+/g,'-');
location.replace('/'+(p?p+'/':'')+(id?'#'+id:''));return;}
var m=location.search.match(/[?&]id=([^&]+)/);
if(m){var a=decodeURIComponent(m[1]);history.replaceState(null,'',location.pathname+'#'+m[1]);
document.addEventListener('DOMContentLoaded',function(){var el=document.getElementById(a);if(el)el.scrollIntoView();});}
}catch(e){}})();`;

/**
 * Easy-read text (src/components/ThemeSelect.astro): apply the saved choice before the page
 * paints, and load Atkinson Hyperlegible only for readers who chose it.
 */
const readingMode = `(function(){
window.ltLoadReadingFont=function(){if(document.getElementById('lt-reading-font'))return;
var l=document.createElement('link');l.id='lt-reading-font';l.rel='stylesheet';
l.href='https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&display=swap';
document.head.appendChild(l);};
try{if(localStorage.getItem('lt-reading')==='easy'){document.documentElement.dataset.reading='easy';window.ltLoadReadingFont();}}catch(e){}
})();`;

/**
 * "On this page" hidden (src/components/TableOfContents.astro): apply the saved choice before
 * the page paints, so the text column doesn't jump.
 */
const tocState = `try{if(localStorage.getItem('lt-toc')==='collapsed')document.documentElement.dataset.ltToc='collapsed';}catch(e){}`;

// A box that scrolls sideways needs to be a keyboard stop with a name, or keyboard users can't scroll
// it and screen readers announce several identical regions (WCAG 2.1.1, 4.1.2).
// Code: Expressive Code adds role="region" and tabindex="0" while a block scrolls, but no name, so
// name it then: "Code example 3, nginx". Tables: Starlight lets wide tables scroll, but leaves them
// out of the tab order, so do both while a table is wider than its column: "Table 2".
// The numbers keep the names unique on the page.
const scrollRegionLabels = `(function(){try{
var LANG={ini:'settings',bash:'terminal',sh:'terminal',shell:'terminal',yaml:'YAML',json:'JSON',nginx:'nginx',apache:'Apache',text:'text',php:'PHP',js:'JavaScript',sql:'SQL'};
function nth(sel,el){return Array.prototype.indexOf.call(document.querySelectorAll(sel),el)+1;}
function codeName(pre){var l=pre.getAttribute('data-language');return 'Code example '+nth('.expressive-code pre',pre)+(l&&LANG[l]?', '+LANG[l]:'');}
new MutationObserver(function(ms){ms.forEach(function(m){var el=m.target;if(!el.matches||!el.matches('.expressive-code pre'))return;
if(el.getAttribute('role')==='region')el.setAttribute('aria-label',codeName(el));else el.removeAttribute('aria-label');});})
.observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['role']});
var T='.sl-markdown-content table';
function tables(){document.querySelectorAll(T).forEach(function(t){var wide=t.scrollWidth>t.clientWidth+1;
if(wide&&!t.hasAttribute('tabindex')){t.setAttribute('tabindex','0');t.setAttribute('role','region');t.setAttribute('aria-label','Table '+nth(T,t));}
else if(!wide&&t.getAttribute('role')==='region'){t.removeAttribute('tabindex');t.removeAttribute('role');t.removeAttribute('aria-label');}});}
var timer;function later(){clearTimeout(timer);timer=setTimeout(tables,150);}
document.addEventListener('DOMContentLoaded',tables);window.addEventListener('resize',later);
}catch(e){}})();`;

const crisp = `window.$crisp=[];window.CRISP_WEBSITE_ID="-K4sjRan9gm59MvONQG-";(function(){var d=document,s=d.createElement("script");s.src="https://client.crisp.chat/l.js";s.async=1;d.getElementsByTagName("head")[0].appendChild(s);})();`;

// Analytics get the page address with the search page's words (?q=) cleaned the same way as
// src/lib/search-privacy.ts, so an email or token typed into search isn't sent. u(address) cleans one.
const cleanAddress = `function c(t){return t.trim().replace(/\\S+@\\S+\\.\\S+/g,'[email]').replace(/\\S{30,}/g,function(w){return /^[A-Z_]+$/.test(w)?w:'[long text]';}).replace(/\\s+/g,' ').slice(0,100);}
function u(v){try{var x=new URL(v);var q=x.searchParams.get('q');if(q===null)return v;x.searchParams.set('q',c(q));return x.toString();}catch(e){return v;}}`;

// Google Analytics gets the cleaned page address and referrer.
const gtag = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());
(function(){${cleanAddress}
var o={page_location:u(location.href)};if(document.referrer)o.page_referrer=u(document.referrer);gtag('config','G-FKZP7LPS4X',o);})();`;

// Ahrefs Web Analytics: cookieless visitor counts, same key as leantime.io. It reports the cleaned page
// address (data-page-location). The referrer can't hold search words: the search page sends only
// its origin (src/pages/search.astro). Not loaded on local previews, like PostHog.
const ahrefs = `(function(){var h=location.hostname;if(h==='localhost'||h==='127.0.0.1'||h==='[::1]'||h==='::1'||h.endsWith('.localhost'))return;
${cleanAddress}
var s=document.createElement('script');s.async=true;s.src='https://analytics.ahrefs.com/analytics.js';
s.setAttribute('data-key','KwMOgn/djxjyxKE5XtW8qg');s.setAttribute('data-page-location',u(location.href));
document.head.appendChild(s);})();`;

export default defineConfig({
	site: SITE,
	// Pages that moved after the first docsify-to-Starlight conversion. Old docsify hash links
	// (/#/ai/keycloak-sso) reach these paths through legacyRedirect first.
	redirects: {
		// Leantime 3.18 moved the Reminders service into Notifications (leantime.rpc.Notifications.Reminders).
		'/api/classes/leantime/domain/reminders/services/reminders': '/api/classes/leantime/domain/notifications/services/reminders/',
		'/ai/keycloak-sso': '/installation/keycloak-sso/',
		// Pages retired in docs#136. Old walkthroughs with Leantime 2.x screenshots: creating projects is on Projects,
		// the research board is the Blueprints templates (Lean Canvas, Project Value Canvas, Insights), and
		// time-management was only a heading ("Agile in Leantime"); it goes to Time boxing once that page is merged.
		'/getting-started/new-project': '/using-leantime/managing-projects/',
		'/using-leantime/research-boards': '/using-leantime/blueprints/',
		'/knowledge-base/time-management': pageExists('knowledge-base/timeboxing') ? '/knowledge-base/timeboxing/' : '/knowledge-base/agile/',
		// Old concept pages retired in docs#99; their topics live on these pages now.
		'/knowledge-base/system-roles': '/using-leantime/user-management/',
		'/knowledge-base/wheretostart': '/getting-started/get-started/',
		'/knowledge-base/product-validation': '/using-leantime/blueprints/',
		'/knowledge-base/team-happiness': '/using-leantime/retrospectives/',
		// docsify pages removed or renamed before the conversion; old links and search results still point here.
		'/getting-started/agencies': '/getting-started/client-work/',
		'/getting-started/product-managers': '/getting-started/product-and-game-development/',
		'/getting-started/startups': '/getting-started/product-and-game-development/',
		'/getting-started/quick-start': '/getting-started/get-started/',
		'/installation/advanced': '/installation/other-methods/',
		'/installation/plugin-configuration': '/plugins/advanced-authentication/',
		'/installation/quick-installation': '/installation/package-installation/',
		// Everyday workflows became the AI guides page; its two workflows have their own pages now.
		'/ai/everyday-workflows': '/ai/guides/',
		'/ai/recipes': '/ai/guides/',
	},
	integrations: [
		// Starlight adds this itself unless it's listed here. It's listed to leave out the search page
		// (src/pages/search.astro), which is noindex.
		sitemap({ filter: (page) => new URL(page).pathname !== '/search/' }),
		starlight({
			title: 'Leantime Documentation',
			description:
				'Install, configure and use Leantime, the open source project management system for non-project managers. Self-hosting, Docker, SSO, plugins, API and MCP.',
			// Dark mode uses the app's white logo; the gradient one is hard to read on dark.
			logo: { light: './src/assets/leantime-logo.webp', dark: './src/assets/leantime-logo-white.svg', alt: 'Leantime', replacesTitle: true },
			favicon: '/favicon.ico',
			customCss: ['./src/styles/custom.css'],
			expressiveCode: {
				// docs use these fence labels for .env and server config snippets
				shiki: { langAlias: { env: 'ini', '.env': 'ini', dotenv: 'ini', 'leantime.conf': 'nginx', leantime: 'nginx' } },
			},
			editLink: { baseUrl: 'https://github.com/Leantime/docs/edit/master/' },
			lastUpdated: true,
			// No Previous/Next links: the sidebar isn't a sequence, so they often pointed somewhere unrelated.
			pagination: false,
			routeMiddleware: './src/routeData.ts',
			components: {
				Header: './src/components/Header.astro',
				Footer: './src/components/Footer.astro',
				PageTitle: './src/components/PageTitle.astro',
				MarkdownContent: './src/components/MarkdownContent.astro',
				ThemeSelect: './src/components/ThemeSelect.astro',
				TableOfContents: './src/components/TableOfContents.astro',
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/Leantime/leantime' },
				{ icon: 'discord', label: 'Community chat', href: 'https://discord.gg/4zMzJtAq9z' },
			],
			head: [
				{ tag: 'script', content: legacyRedirect },
				{ tag: 'script', content: readingMode },
				{ tag: 'script', content: tocState },
				{ tag: 'script', content: scrollRegionLabels },
				{ tag: 'script', attrs: { type: 'application/ld+json' }, content: JSON.stringify(siteSchema) },
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
				{ tag: 'meta', attrs: { property: 'og:image', content: `${SITE}/og-image.png` } },
				{ tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
				{ tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
				{ tag: 'meta', attrs: { property: 'og:image:alt', content: 'Leantime Documentation' } },
				{ tag: 'link', attrs: { rel: 'alternate', type: 'text/plain', title: 'llms.txt', href: '/llms.txt' } },
				// Feed readers and browsers find the What's new feed from any page.
				{ tag: 'link', attrs: { rel: 'alternate', type: 'application/rss+xml', title: "What's new in Leantime", href: '/whats-new/rss.xml' } },
				{ tag: 'script', attrs: { async: true, src: 'https://www.googletagmanager.com/gtag/js?id=G-FKZP7LPS4X' } },
				{ tag: 'script', content: gtag },
				{ tag: 'script', content: crisp },
				{ tag: 'script', content: ahrefs },
			],
			// The menu is sorted by who it's for: everyone (Start here, Use Leantime), people who run
			// their own Leantime (Self-host), Leantime Cloud customers, and developers (Build on).
			// The label row under each page title says whether a page is core or a plugin and where it
			// applies (src/lib/availability.ts).
			sidebar: [
				{
					label: 'Start here',
					items: startHereItems,
				},
				{
					label: 'Use Leantime',
					items: [
						...useLeantimeGroups,
					],
				},
				{
					label: 'AI with Leantime',
					items: aiItems,
				},
				{
					label: 'Project management concepts',
					collapsed: true,
					items: menuEntries(CONCEPT_PAGES),
				},
				{
					label: 'Self-host Leantime',
					items: [
						{ label: 'System Requirements', slug: 'installation/system-requirements' },
						{
							label: 'Installation',
							items: [
								{ label: 'Overview', slug: 'installation/installation-types' },
								{ label: 'Package based', slug: 'installation/package-installation' },
								{ label: 'Shared hosting (cPanel)', slug: 'installation/shared-hosting' },
								{ label: 'Docker', slug: 'installation/docker' },
								{ label: 'Docker Troubleshooting', slug: 'installation/docker-troubleshooting' },
								{ label: 'Synology NAS', slug: 'installation/synology' },
								{ label: 'Kubernetes', slug: 'installation/kubernetes' },
								{ label: 'Subfolder', slug: 'installation/subfolder' },
								{ label: 'Portainer', slug: 'installation/portainer' },
								{ label: 'Unraid', slug: 'installation/unraid' },
								{ label: 'TrueNAS, Raspberry Pi', slug: 'installation/other-methods' },
								...menuEntries(['installation/one-click-installs|One-click installs']),
							],
						},
						{
							label: 'Configuration',
							items: [
								{ label: 'Overview', slug: 'installation/configuration' },
								{ label: 'Email', slug: 'installation/email-configuration' },
								{ label: 'Authentication', slug: 'installation/authentication-configuration' },
								{ label: 'Keycloak SSO', slug: 'installation/keycloak-sso' },
								...menuEntries(['installation/reverse-proxy|Reverse proxy']), // appears once docs#102 is converted
								...menuEntries(['installation/scheduled-jobs-and-redis|Scheduled jobs and Redis']),
								{ label: 'Mobile app', slug: 'installation/mobile-app-setup' },
							],
						},
						{ label: 'Plugins', items: menuEntries(PLUGIN_PAGES) },
						...menuEntries(['installation/security-checklist|Secure your server']),
						{ label: 'Backup & Restore', slug: 'installation/backup-restore' },
						{ label: 'Move to a new server', slug: 'installation/move-server' },
						{ label: "What's new", slug: 'whats-new' },
						{ label: 'Upgrade Leantime', slug: 'installation/upgrade-guide' },
						{ label: 'Common Issues', slug: 'installation/common-issues' },
					],
				},
				{
					label: 'Leantime Cloud',
					items: [
						// Cloud pages (account, billing, what's included, support hours) once they're written.
						{ label: 'Try Leantime Cloud', link: 'https://accounts.leantime.io/accounts/register' },
						...menuEntries(['using-leantime/cloud-billing|Billing and plans']),
						...menuEntries(['using-leantime/cloud-security|Security and privacy']),
						...menuEntries(['using-leantime/delete-cloud-account|Delete your account']),
						{ label: 'Contact support', link: 'mailto:support@leantime.io' },
					],
				},
				{
					label: 'Build on Leantime',
					items: [
						{ label: 'Development / Local', slug: 'installation/development' },
						{ label: 'Use the API', slug: 'api/usage' },
						{ label: 'Using the Leantime CLI', slug: 'development/commandline' },
						{ label: 'Plugin Development', slug: 'development/plugin-development' },
						{ label: 'Contributing', slug: 'development/contributing' },
						{ label: 'Translate Leantime', slug: 'development/translations' },
						{ label: 'Report a security issue', slug: 'development/security' },
						{
							label: 'References',
							collapsed: true,
							items: [
								{ label: 'API Endpoints', slug: 'api' },
								{ label: 'API Classes', collapsed: true, items: [{ autogenerate: { directory: 'api/classes' } }] },
								{ label: 'Event Hooks / Filters', slug: 'technical/hooks' },
								{ label: 'Source Code', link: 'https://github.com/Leantime/leantime/tree/master/app' },
							],
						},
					],
				},
			],
			plugins: [
				starlightLinksValidator({ errorOnRelativeLinks: false, errorOnLocalLinks: false }),
				starlightLlmsTxt({
					projectName: 'Leantime',
					description:
						'Leantime is an open source (AGPL-3.0) project management system for non-project managers, built with PHP (Laravel) and MySQL/MariaDB. It can be self-hosted with Docker or the release package, or used as Leantime Cloud. These docs cover installing and configuring self-hosted Leantime, single sign-on, plugins, the JSON-RPC API, the MCP server, and how to use Leantime.',
					details: [
						'Terms and facts that help when answering questions about Leantime:',
						'',
						'- "To-dos" are tasks. Milestones group to-dos on a timeline. "Blueprints" are strategy boards such as Lean Canvas and SWOT.',
						'- Self-hosted settings are environment variables prefixed `LEAN_`, set in `config/.env` or in the container environment.',
						'- Roles, from least to most access: Read Only, Commenter, Editor, Manager, Administrator, Owner.',
						'- Plugins (for example AdvancedAuth, MCP Server, Leantime Strategies, Custom Fields) come from the marketplace at marketplace.leantime.io when you self-host; most are paid and need a license key. Leantime Cloud includes them, except Advanced Authentication, which is self-hosted only. OpenID Connect and LDAP sign-in are also self-hosted only.',
						'- The AI features inside Leantime are only on Leantime Cloud. Connecting your own AI assistant through the MCP Server works on Cloud and self-hosted.',
						'- To use an AI assistant (Claude, ChatGPT or any assistant that supports MCP) for project work in Leantime, start at https://docs.leantime.io/ai/guides/: what the assistant can do, requests to copy, and step-by-step guides. Setup is at https://docs.leantime.io/installation/leantime-mcp/.',
						'- Every page is also available as Markdown: add `.md` to the page path, e.g. https://docs.leantime.io/installation/docker.md',
						'- For bugs, use GitHub issues at https://github.com/Leantime/leantime/issues. Report security issues privately as described at https://docs.leantime.io/development/security/.',
					].join('\n'),
					customSets: [
						{ label: 'Self-hosting', description: 'install, configure, upgrade, back up and troubleshoot self-hosted Leantime, and buy and install plugins', paths: ['installation/**', 'plugins/**'] },
						{ label: 'Using Leantime', description: 'user guides, AI and MCP, and project management concepts', paths: ['using-leantime/**', 'getting-started/**', 'knowledge-base/**', 'ai/**', 'blueprints/**', 'installation/leantime-mcp'] },
						{ label: 'AI and recipes', description: 'use Claude, ChatGPT or another AI assistant with Leantime: the MCP server, what it can do, and step-by-step recipes', paths: ['ai/**', 'installation/leantime-mcp'] },
						{ label: 'Developers', description: 'JSON-RPC API, CLI, plugin development and event hooks', paths: ['api', 'api/usage', 'development/**', 'technical/**', 'installation/development'] },
					],
					demote: ['api/classes/**', 'technical/hooks'],
					// The "page not found" page isn't documentation.
					exclude: ['404'],
					optionalLinks: [
						{ label: 'Leantime website', url: 'https://leantime.io/', description: 'product overview, pricing and Leantime Cloud' },
						{ label: 'Source code', url: 'https://github.com/Leantime/leantime', description: 'the open source repository' },
						{ label: 'Plugin marketplace', url: 'https://marketplace.leantime.io/', description: 'plugins and license keys' },
					],
				}),
			],
		}),
		// Screenshots get their real width and height (no layout shift) and load lazily below the first one.
		imageSize(),
		// Browser translators leave commands, settings and file names as written.
		noTranslateCode(),
	],
});
