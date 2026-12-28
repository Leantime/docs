import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

export const collections = {
	/** Starlight's interface text, changed in src/content/i18n/en.json (e.g. "Suggest an edit"). */
	i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: z.object({
				/**
				 * Which colour-coded section the page belongs to. Most pages get it from their folder
				 * (src/lib/sections.ts); set it to put a page somewhere else, e.g. `section: ai`.
				 */
				section: z.enum(['install', 'use', 'ai', 'learn', 'dev']).optional(),
				/**
				 * Where the page applies, shown under the title (src/lib/availability.ts sets a default per folder):
				 * `both` (Cloud and self-hosted), `self-hosted` or `cloud`.
				 */
				edition: z.enum(['both', 'self-hosted', 'cloud']).optional(),
				/**
				 * The plugin the page is about. Shows "Plugin: name" (linked to `url`) instead of "Core feature".
				 * `url` is a full address or a path on this site (e.g. /plugins/advanced-authentication/), for pages
				 * the mobile app leads to, which must not link to the marketplace.
				 */
				plugin: z
					.object({ name: z.string(), url: z.union([z.string().url(), z.string().regex(/^\/(?!\/)/)]).optional() })
					.optional(),
				/**
				 * The picture shown when someone shares the page (Discord, Slack, LinkedIn…): an image in
				 * public/_images, e.g. `/_images/plugins/leantime-strategy-overview.webp`. Without it the page
				 * uses its first wide screenshot, or a card with its title (src/lib/preview-image.ts).
				 */
				previewImage: z
					.string()
					.regex(/^\/_images\/[^\s]+\.(?:webp|png|jpe?g)$/)
					.optional(),
				/**
				 * For AI recipes: what the recipe needs besides Leantime connected to an assistant
				 * (src/lib/recipe-needs.ts). Shown under "You need" and as tags in the recipes table.
				 */
				alsoNeeds: z
					.array(
						z.object({
							need: z.enum(['photos', 'schedule', 'files', 'gmail', 'coding-agent', 'recurring-tasks', 'caldav', 'strategy-pro', 'programs', 'notes', 'custom-fields', 'whiteboards']),
							/** What it's for, when the recipe works without it, e.g. "for bills that repeat". */
							for: z.string().optional(),
							/** What to do without it, e.g. "add each bill as its own to-do". */
							without: z.string().optional(),
						}),
					)
					.optional(),
				/** The Leantime version the page was last checked against, e.g. "3.14". */
				checked: z.string().optional(),
				/**
				 * The "At a glance" box under the title: how long the task takes, who it's for,
				 * what you need before you start, where you do the work (in order) and what you have at the end.
				 * Also published as timeRequired / educationalLevel in the page's structured data.
				 */
				glance: z
					.object({
						minutes: z.number().int().positive().optional(),
						/** For a range: `minutes: 10` and `maxMinutes: 30` show "10–30 min". */
						maxMinutes: z.number().int().positive().optional(),
						level: z.enum(['Beginner', 'Some experience', 'Advanced']).optional(),
						needs: z.array(z.string()).optional(),
						where: z.array(z.string()).optional(),
						result: z.string().optional(),
					})
					.optional(),
			}),
		}),
	}),
};
