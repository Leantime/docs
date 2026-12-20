/**
 * The product the docs describe and its source code, as structured data.
 * It goes on the home page only (src/routeData.ts). Every other page points to it by @id
 * (the WebSite's and each article's "about"). Google checks a full SoftwareApplication for
 * star ratings, which the docs don't have, so carrying it on every page flagged every page.
 */
import { SITE } from './preview-image';

export const softwareSchema: Array<Record<string, unknown>> = [
	{
		'@type': 'SoftwareApplication',
		'@id': 'https://leantime.io/#software',
		name: 'Leantime',
		description:
			'Open source project management system for non-project managers. Combines strategy, planning and execution, and is designed for people with ADHD, dyslexia and autism. Self-hosted or cloud.',
		applicationCategory: 'BusinessApplication',
		applicationSubCategory: 'Project management software',
		operatingSystem: 'Linux, Windows, macOS',
		softwareRequirements:
			'PHP 8.2 or later, or Docker. A database: MySQL 8.0+, MariaDB 10.6+ or PostgreSQL (from Leantime 3.7).',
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
];
