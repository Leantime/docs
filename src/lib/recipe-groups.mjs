// The AI recipes, in the groups the menu shows them in. One list for the menu (astro.config.mjs)
// and the breadcrumbs (src/routeData.ts), so the two always agree.
// Each group matches a section of the All recipes page (`anchor` is that section's heading id).
// Group names follow "By type of work" in Start here where they overlap.
// A group's `overview` page, if it has one, comes first in the menu and is the group's breadcrumb.
// "page|Label" sets a shorter menu label; otherwise the page title is used.

export const AI_RECIPES_PAGE = 'ai/recipes';

/** @type {Array<{ label: string; anchor: string; overview?: string; items: string[] }>} */
export const AI_RECIPE_GROUPS = [
	{
		label: 'Everyday project work',
		anchor: 'everyday-project-work',
		items: [
			'ai/meeting-notes-to-todos|Notes to to-dos',
			'ai/photo-to-todos|A photo of your list to to-dos',
			'ai/plan-to-milestone|A plan to a milestone',
			'ai/standup-report|A standup report every morning',
			'ai/weekly-summary|A weekly project summary',
			'ai/assistant-on-a-schedule|On a schedule',
			'ai/log-finished-work|Log your time',
			'ai/emails-to-tasks|Emails to tasks',
			'ai/project-for-someone-else|A project for a teammate',
			'ai/invoice-from-timesheets|An invoice from timesheets',
			'ai/goals-check-in|Goals and a weekly check-in',
		],
	},
	{
		label: 'AI agents',
		anchor: 'work-with-ai-agents',
		items: [
			'ai/coding-agent|To-dos for a coding agent',
			'ai/agent-todo-lists|A to-do list for each agent',
			'ai/agents-hand-off|Agents that hand off work',
			'ai/decision-log|A decision log',
		],
	},
	{
		label: 'When starting is hard',
		anchor: 'when-getting-started-is-the-hard-part',
		items: [
			'ai/brain-dump-to-project|A brain dump to a project',
			'ai/get-unstuck|Get unstuck',
			'ai/set-up-my-week|Plan your week',
			'ai/find-your-why|Find a reason to start',
		],
	},
	{
		label: 'Non-profits and NGOs',
		anchor: 'for-nonprofits-and-grant-funded-programs',
		overview: 'ai/ai-for-nonprofits',
		items: [
			'ai/ai-for-nonprofits|AI for nonprofits: overview',
			'ai/impact-report|An impact report',
			'ai/board-report|A quarterly board report',
			'ai/grant-progress-report|A grant progress report',
			'ai/grant-budget-from-hours|A grant budget from hours',
			'ai/grant-tracking|Track every grant',
			'ai/time-and-effort-reporting|Time and effort reporting',
			'ai/logic-model-from-grant-proposal|A logic model from a proposal',
			'ai/theory-of-change-to-work-plan|A theory of change to a plan',
			'ai/evaluation-plan|An evaluation plan',
			'ai/strategic-plan-goals|Strategic plan goals',
			'ai/staff-and-volunteer-hours|Staff and volunteer hours',
		],
	},
	{
		label: 'Research and academic work',
		anchor: 'for-research-and-grant-work',
		items: [
			'ai/research-timeline-to-milestones|A thesis or grant timeline',
			'ai/specific-aims-to-milestones|Specific aims to milestones',
			'ai/projects-under-one-grant|Several projects, one grant',
			'ai/research-goal-numbers|Research progress as a number',
			'ai/advisor-meeting-to-todos|Advisor meetings to to-dos',
			'ai/research-update|A research update',
		],
	},
	{
		label: 'Your own work and life',
		anchor: 'for-your-life-outside-work',
		items: [
			'ai/plan-a-party|A party or a wedding',
			'ai/bills-and-money-dates|Bills and money dates',
			'ai/home-project|A home project',
			'ai/share-with-your-partner|Home plans with your partner',
			'ai/plans-in-your-phone-calendar|Plans in your phone calendar',
		],
	},
];

/** The group a recipe page is in, or undefined. */
export function recipeGroupOf(slug) {
	return AI_RECIPE_GROUPS.find((group) => group.items.some((entry) => entry.split('|')[0] === slug));
}
