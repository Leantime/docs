// The AI recipes, in the groups the menu shows them in. One list for the menu (astro.config.mjs)
// and the breadcrumbs (src/routeData.ts), so the two always agree.
// Each group matches a section of the AI guides page (ai/guides; `anchor` is that
// section's heading id). Labels are "AI for …" in the words people search for.
// A group's `overview` page, if it has one, comes first in the menu and is the group's breadcrumb.
// "page|Label" sets a shorter menu label; otherwise the page title is used.

export const AI_RECIPES_PAGE = 'ai/guides';

/** The label of the AI recipes page in the menu and the breadcrumbs. */
export const AI_RECIPES_LABEL = 'AI guides';

/** @type {Array<{ label: string; anchor: string; overview?: string; items: string[] }>} */
export const AI_RECIPE_GROUPS = [
	{
		label: 'AI for work',
		anchor: 'ai-for-work',
		items: [
			'ai/meeting-notes-to-todos|Notes to to-dos',
			'ai/photo-to-todos|A photo of your list to to-dos',
			'ai/flowchart-from-description|Draw a flowchart',
			'ai/notes-and-work-log|Notes and a work log',
			'ai/todos-from-attached-file|An attached file to to-dos',
			'ai/plan-to-milestone|A plan to a milestone',
			'ai/plan-after-you-start|Make the plan after you start',
			'ai/plan-a-feature|Plan a new feature',
			'ai/run-a-sprint|Plan a sprint',
			'ai/retro-from-notes|Retro notes to a board',
			'ai/notes-to-swot-or-canvas|Notes to a SWOT or canvas',
			'ai/start-and-close-your-day|Start and close your day',
			'ai/sort-your-ideas|Sort your ideas',
			'ai/standup-report|A standup report every morning',
			'ai/weekly-summary|A weekly project summary',
			'ai/assistant-on-a-schedule|On a schedule',
			'ai/log-finished-work|Log your time',
			'ai/emails-to-tasks|Emails to tasks',
			'ai/new-client-project|Set up a new client',
			'ai/project-for-someone-else|A project for a teammate',
			'ai/welcome-a-new-teammate|Welcome a new teammate',
			'ai/check-your-weeks-time|Check your week\'s time',
			'ai/invoice-from-timesheets|An invoice from timesheets',
			'ai/goals-check-in|Goals and a weekly check-in',
		],
	},
	{
		label: 'AI agent orchestration',
		anchor: 'ai-agent-orchestration',
		items: [
			'ai/set-up-ai-for-your-team|Set up AI for your team',
			'ai/coding-agent|To-dos for a coding agent',
			'ai/agent-todo-lists|A to-do list for each agent',
			'ai/agents-hand-off|Agents that hand off work',
			'ai/decision-log|A decision log',
			'ai/healthy-projects-with-assistants|Healthy projects with AI',
			'ai/keep-your-list-clear|Keep your list clear',
		],
	},
	{
		label: 'AI for ADHD and neurodivergent minds',
		anchor: 'ai-for-adhd-and-neurodivergent-minds',
		items: [
			'ai/brain-dump-to-project|A brain dump to a project',
			'ai/get-unstuck|Get unstuck',
			'ai/set-up-my-week|Plan your week',
			'ai/find-your-why|Find a reason to start',
		],
	},
	{
		label: 'AI for nonprofits',
		anchor: 'ai-for-nonprofits',
		overview: 'ai/ai-for-nonprofits',
		items: [
			'ai/ai-for-nonprofits|AI for nonprofits: overview',
			'ai/impact-report|An impact report',
			'ai/board-report|A quarterly board report',
			'ai/theory-of-change-to-work-plan|A theory of change to a plan',
			'ai/strategic-plan-goals|Strategic plan goals',
			'ai/staff-and-volunteer-hours|Staff and volunteer hours',
		],
	},
	{
		label: 'AI for grant writing and reporting',
		anchor: 'ai-for-grant-writing-and-reporting',
		items: [
			'ai/find-grants|Find grants and deadlines',
			'ai/logic-model-from-grant-proposal|A logic model from a proposal',
			'ai/evaluation-plan|An evaluation plan',
			'ai/specific-aims-to-milestones|Specific aims to milestones',
			'ai/grant-budget-from-hours|A grant budget from hours',
			'ai/grant-progress-report|A grant progress report',
			'ai/grant-tracking|Track every grant',
			'ai/time-and-effort-reporting|Time and effort reporting',
			'ai/grant-fields-on-todos|Which grant pays for what',
			'ai/set-up-a-new-grant|A new grant after the award',
			'ai/projects-under-one-grant|Several projects, one grant',
		],
	},
	{
		label: 'AI for research',
		anchor: 'ai-for-research',
		items: [
			'ai/research-timeline-to-milestones|A thesis or grant timeline',
			'ai/research-goal-numbers|Research progress as a number',
			'ai/advisor-meeting-to-todos|Advisor meetings to to-dos',
			'ai/research-update|A research update',
		],
	},
	{
		label: 'AI for students and teachers',
		anchor: 'ai-for-students-and-teachers',
		items: [
			'ai/syllabus-to-semester-plan|A syllabus to a semester plan',
			'ai/assignment-tracker|Track every assignment',
			'ai/course-plan-from-syllabus|A course plan for teaching',
		],
	},
	{
		label: 'AI as your personal assistant',
		anchor: 'ai-as-your-personal-assistant',
		items: [
			'ai/plan-a-party|A party or a wedding',
			'ai/bills-and-money-dates|Bills and money dates',
			'ai/home-project|A home project',
			'ai/share-with-your-partner|Home plans with your partner',
			'ai/plans-in-your-phone-calendar|Plans in your phone calendar',
			'ai/job-application-tracker|A job application tracker',
		],
	},
];

/** The group a recipe page is in, or undefined. */
export function recipeGroupOf(slug) {
	return AI_RECIPE_GROUPS.find((group) => group.items.some((entry) => entry.split('|')[0] === slug));
}
