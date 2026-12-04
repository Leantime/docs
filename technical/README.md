# Leantime source code

This page maps the Leantime 3.17 source code: where things are, and what each domain does. Browse the code itself in the [Leantime repository on GitHub](https://github.com/Leantime/leantime/tree/v3.17.0).

## How is the code organized?

Leantime runs on Laravel, with its own core layer on top. Everything is under `app/`:

| Folder | What's in it |
| --- | --- |
| `app/Core/` | The framework layer: boot, configuration, controllers, database access, events, HTTP and middleware, plugin loading, routing and templates |
| `app/Domain/` | The features, one folder per domain (see the [list below](#which-domains-are-there)) |
| `app/Views/` | Shared layouts, page sections (header, footer) and Blade components (`<x-global::…>`) |
| `app/Plugins/` | Installed plugins, one folder each |
| `app/Language/` | Translations (`en-US.ini` and the other languages) |
| `app/Command/` | The `bin/leantime` commands (see [Using the Leantime CLI](development/commandline.md)) |

All classes are in the `Leantime\` namespace, which maps to `app/`. For example, `Leantime\Domain\Tickets\Services\Tickets` is in `app/Domain/Tickets/Services/Tickets.php`.

## What's inside a domain?

A domain has some or all of these folders:

| Folder | What's in it |
| --- | --- |
| `Controllers/` | Page controllers, reached at `/{domain}/{controller}` |
| `Hxcontrollers/` | HTMX controllers that return page fragments, reached at `/hx/{domain}/{controller}` |
| `Services/` | Business logic. Service methods with an `@api` tag in their docblock can also be called through the [JSON-RPC API](api/usage.md); other methods return "Method is not available via API". |
| `Repositories/` | Database access |
| `Models/` | Data objects |
| `Events/` | Class-based events and filters (see [Event hooks and filters](technical/hooks.md)) |
| `Templates/` | Blade (`.blade.php`) and older PHP (`.tpl.php`) templates |
| `Js/` | The domain's JavaScript |
| `register.php` | Event listeners and scheduled jobs the domain registers at startup |
| `routes.php` | Laravel routes for paths outside the `/{domain}/{controller}` pattern |

Plugins use the same layout (see [Plugin development](development/plugin-development.md)).

## Which domains are there?

Leantime 3.17 has these domains in `app/Domain/`:

| Domain | What it does |
| --- | --- |
| `Api` | The JSON-RPC endpoint and API keys |
| `Audit` | Stores the audit log (no pages) |
| `Auth` | Sign-in, password reset, invitations and the welcome steps |
| `Blueprints` | Every board type (SWOT, Lean Canvas, Business Model Canvas, Retrospectives and more), at `/blueprints/{type}/…` |
| `Calendar` | Calendars, events, iCal feeds and external calendars |
| `Canvas` | The older board base. Only the Logic Model still uses its controllers. |
| `Clients` | Clients |
| `Comments` | Comments on to-dos, projects, ideas, boards and more |
| `Connector` | **Integrations**: importing data from other sources |
| `ContentTemplates` | Ready-made content for goals, Lean Canvas, Logic Model and Docs |
| `Cron` | Runs scheduled jobs from a web request (`/cron/run`) |
| `CsvImport` | CSV import |
| `Dashboard` | The home dashboard |
| `Entityrelations` | Stores links between items (no pages) |
| `Environment` | The `env:sync` command, which writes `LEAN_*` environment variables to `.env` |
| `Errors` | Error pages |
| `Files` | File uploads and the files library |
| `Gamecenter` | The built-in game |
| `Goalcanvas` | Goals and goal boards |
| `Help` | Help and the first-login steps |
| `Ideas` | Idea boards |
| `Install` | The installer and database updates |
| `Ldap` | LDAP sign-in |
| `Logicmodelcanvas` | The Logic Model board |
| `Menu` | The menus and the project selector |
| `Modulemanager` | The **Modules** tab in **Project Settings**: switching features on or off per project |
| `Notifications` | In-app, email and push notifications |
| `Oauth` | OAuth sign-in for MCP clients such as Claude and ChatGPT |
| `Oidc` | OpenID Connect sign-in |
| `Plugins` | **Leantime Apps**: the marketplace, **My Apps**, plugin install, updates and licenses |
| `Projects` | Projects, project teams, status updates and favorites |
| `Queue` | The queue for emails and outgoing requests |
| `Reactions` | Emoji reactions |
| `Read` | Stores what each person has read (no pages) |
| `Reminders` | To-do reminders and the morning summary |
| `Reports` | Reports and telemetry |
| `Search` | Search |
| `Setting` | Company settings |
| `Sprints` | Sprints |
| `Status` | The public `/status` endpoint the mobile app checks before sign-in |
| `Tags` | Tags (no pages) |
| `Tickets` | To-dos, subtasks and milestones |
| `Timesheets` | Time tracking and timesheets |
| `TwoFA` | Two-factor authentication |
| `Users` | Users, profiles and personal settings |
| `Widgets` | Dashboard widgets |
| `Wiki` | Docs |

The separate board domains of older versions (`Cpcanvas`, `Leancanvas`, `Swotcanvas` and the others) were merged into `Blueprints`. Their old URLs redirect to `/blueprints/…`.

## Where do I start?

- [Development setup](installation/development.md): run Leantime locally
- [Plugin development](development/plugin-development.md): extend Leantime with a plugin
- [Event hooks and filters](technical/hooks.md): react to what happens in Leantime
- [API](api/usage.md): use Leantime from outside
