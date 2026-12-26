---
title: "Contributing to Leantime"
description: "Help build Leantime, the open source project management system: ways to help without code, how to send a pull request, and where to start in the code."
head:
  - tag: title
    content: "Contribute to Leantime: code, translations and more"
---

Leantime is [open source](https://leantime.io/all-about-open-source-project-management/), and contributions of every kind help: reporting a bug, translating, improving these docs, answering someone's question, or writing code.

## How can I help without writing code?

- **Report a bug.** Open an [issue on GitHub](https://github.com/Leantime/leantime/issues). Say what you did, what you expected and what happened instead. Include your Leantime version, how you installed it, and any lines from `storage/logs/`.
- **Fix a translation.** Change your language's file on GitHub and open a pull request. No coding needed (see [Translate Leantime](/development/translations/)).
- **Improve the docs.** These pages live in the [Leantime/docs](https://github.com/Leantime/docs) repository. Every change goes through a pull request, so you can fix a typo or add a missing step right on GitHub.
- **Help others** in the [community chat](https://discord.gg/4zMzJtAq9z). It's also the quickest place to ask questions while you get started.

Found a security issue? Don't report it in public. Follow the [security policy](https://github.com/Leantime/leantime/blob/master/SECURITY.md) instead.

## How do I contribute code?

1. **Set up Leantime for development** (see [Development setup](/installation/development/)).
2. **Fork the repository** and create a branch from `master`: `feature/your-feature`, `fix/what-you-fixed` or `docs/what-you-documented`.
3. **Make your change,** with tests for anything new. Code style is checked with Laravel Pint. `make fix-code-style` fixes most issues.
4. **Check it** before you open the pull request:

```bash
make test-code-style
make phpstan
make unit-test
```

5. **Open a pull request** against `master`. Add screenshots for anything that changes the interface.
6. **Sign the Contributor License Agreement** when the bot asks, on your first pull request.

The [contributing guide](https://github.com/Leantime/leantime/blob/master/CONTRIBUTING.md) in the repository has the details, including naming conventions. For bigger changes, ask in the [community chat](https://discord.gg/4zMzJtAq9z) first, so you know the direction fits before you put in the time.

## Where do I start in the code?

- [Development setup](/installation/development/): run Leantime locally with Docker or on your own machine
- [Plugin development](/development/plugin-development/): build a plugin instead of changing core
- [Event hooks and filters](/technical/hooks/): extend Leantime without touching its code
- [API](/api/usage/): build on Leantime from outside
