---
title: "Translate Leantime"
description: "Fix or improve a Leantime translation: find the text in your language's file, change it on GitHub and open a pull request. No coding needed."
head:
  - tag: title
    content: "Translate Leantime: fix a translation with a pull request"
glance:
  minutes: 15
  level: "Beginner"
  needs:
    - "A GitHub account"
    - "The English text you want to fix, or the text in your language"
  where:
    - "GitHub: the Leantime repository, folder `app/Language`"
  result: "A pull request with your fix, ready for the Leantime team to review"
---

Leantime comes in 44 languages. Each one is a file in the [`app/Language`](https://github.com/Leantime/leantime/tree/master/app/Language) folder on GitHub, like `de-DE.ini` for German. To fix a translation, change that file and open a pull request. You can do it all on GitHub in your browser.

Many strings were translated by machine, so a native speaker's eye helps a lot. Fixes of any size are welcome, even one word.

## How do I fix a translation?

1. **Find the English text.** Open [`en-US.ini`](https://github.com/Leantime/leantime/blob/master/app/Language/en-US.ini). Press Ctrl+F (Cmd+F on a Mac) and search for the English words. Each line looks like this:

   ```ini
   headlines.sprint_starts_on = "Your sprint starts on <strong>%1$s</strong>"
   ```

   The part before `=` is the key. Note it, like `headlines.sprint_starts_on`.
2. **Open your language's file** in the same folder, like `fr-FR.ini`, and search for that key.
3. **Click the pencil icon** to edit the file. GitHub makes your own copy of Leantime for the change. That's normal.
4. **Change only the text inside the quotes.** Follow the [rules for a line](#what-do-i-need-to-keep-when-i-change-a-line).
5. **Click Commit changes**, then **Propose changes**. Write a short note about what you fixed.
6. **Click Create pull request.** The Leantime team reviews it. On your first pull request, a bot asks you to sign the Contributor License Agreement.

You can fix several lines in one pull request. Keep each pull request to one language.

## What do I need to keep when I change a line?

- **The key and the quotes.** Change only the words between the quotes.
- **Placeholders,** like `%s`, `%d` or `%1$s`. Leantime puts a name or a number there. You can move a placeholder within the sentence, but keep it.
- **HTML tags,** like `<strong>` or `<br />`. Translate the words between them.
- **No straight double quotes (`"`) inside the text.** They can break the page where the text shows. Use your language's quote marks instead, like „ “ or « ».
- **The settings at the top of the file,** like `language.dateformat`. If one is wrong for your language, say so in your pull request.

## What if I can't find the text?

- **It's in a plugin.** Plugins have their own translations. [Open an issue](https://github.com/Leantime/leantime/issues) with the text and where you saw it.
- **It's built into the code.** A few texts aren't in the language files yet. Open an issue for those too.
- **Your language's file doesn't have the key.** Then Leantime shows the English text. Add the line to your language's file, with the same key.

## Can I add a new language?

Yes, in one pull request:

1. **Copy `en-US.ini`** and name the copy after your language, like `ga-IE.ini`.
2. **Set the settings at the top** for your language: the language code, the text direction, the date and time formats and the first day of the week.
3. **Translate the text.**
4. **Add your language to `languagelist.ini`** in the same folder, so people can choose it.

## How do I test my change on my own computer?

Set up Leantime for development (see [Development setup](/installation/development/)). Edit the file in `app/Language`, then clear the cached translations:

```bash title="Terminal, in the leantime folder (Docker)"
docker compose --file .dev/docker-compose.yaml exec leantime-dev php bin/leantime language:clear
```

```bash title="Terminal, in the leantime folder (your own machine)"
php bin/leantime language:clear
```

Choose your language under **My Profile → Settings → Language** (see [How do I change my language?](/using-leantime/account-settings/#how-do-i-change-my-language-date-format-or-time-zone)). Then check the screens you changed.

## Related

- [Contributing to Leantime](/development/contributing/)
- [Development setup](/installation/development/)
- [Accessibility](/using-leantime/accessibility/)
