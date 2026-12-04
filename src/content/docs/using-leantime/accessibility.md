---
title: "Accessibility"
description: "Make Leantime easier to read and use: the Atkinson Hyperlegible font, dark mode, grayscale, reduced motion, the keyboard, screen readers and right-to-left text."
head:
  - tag: title
    content: "Leantime accessibility: readable fonts, contrast, keyboard"
checked: "3.17"
---

What you can change in Leantime to make it easier to read and use, what it picks up from your device, and how it works with a keyboard or a screen reader. Every setting here is your own: it doesn't change what anyone else sees.

## How do I make Leantime easier to read?

Click your profile picture (or your initials) at the top right, then **Theme**. Choose, then click **Save**:

- **Font:** **Atkinson Hyperlegible** was made for readers with low vision. Its letters are hard to mix up, like a capital I and a lowercase l. The other choices are **Roboto** and **Shantell Sans**.
- **Color Mode:** **Dark** has light text on a dark background, which some people find easier on the eyes. **Light** is the default.
- **Color Scheme:** **Grayscale** and **Grayscale Reverse** use no color at all. They help if colors are hard to tell apart, or distracting.
- **Optimal Stimulation:** **Less** is a calmer, simpler look with less color. **More** is the full Leantime look.

![The Theme tab: Less or More, light or dark mode, and the fonts Roboto, Atkinson Hyperlegible and Shantell Sans](/_images/using-leantime/leantime-theme-dark-mode-settings.webp)

For now, these choices need a mouse or touch: the keyboard can't reach them yet.

To make everything bigger, zoom in your browser with **⌘ +** on a Mac or **Ctrl +** on Windows and Linux. Leantime has no text size setting of its own, and its pages fit narrow windows and phones.

## What does Leantime pick up from my device?

Leantime follows these settings from your computer or phone, so you don't set them twice:

| Your device setting | What Leantime does |
| --- | --- |
| **Reduce motion** | Turns animations and transitions down to almost nothing |
| **Increase contrast** | Underlines a link when you point at it or move to it with the keyboard |
| **Contrast themes** on Windows (forced colors) | Draws focus outlines in your theme's colors, so you can still see where you are |

Leantime doesn't follow your device's light or dark mode: choose **Color Mode** under **Theme**.

## Can I use Leantime with just a keyboard?

Mostly. **Tab** moves through links, buttons and fields, and the one that has focus gets an outline in your color scheme's accent color. Search, menus, the Kanban board, Docs and the editor all have shortcuts (see [Keyboard shortcuts](/using-leantime/keyboard-shortcuts/)).

A few things don't work from the keyboard yet:

- **Opening a to-do card on the Kanban board:** press **Enter** on the to-do's name, not on the card.
- **Choosing a theme, font or color** under **Theme**.
- **Some editor shortcuts**, like the one for a collapsible block. Use the **/** menu instead.

## Does Leantime work with screen readers?

Partly:

- **Search** reads out the results as you move through them.
- **Menus** say which choice you're on.
- **Messages on a page**, like warnings, are read out.
- **Swimlanes** on the Kanban board say whether they're open or collapsed.
- **Help text** under most fields is read with the field.

Some parts don't work well yet:

- **Dialogs**, like an open to-do, aren't announced, and focus stays on the page behind them. Press **Esc** to close one.
- **Pop-up messages**, like "Saved", aren't read out.
- **The help under Kanban quick add**, about Enter and Shift+Enter, isn't read with the field.
- There's **no link to skip** past the menus, and the main content isn't marked as such.

These are tracked in [GitHub issue #4155](https://github.com/Leantime/leantime/issues/4155).

## Can I use Leantime in a right-to-left language?

Yes. Change your language under **My Profile → Settings → Language** (see [How do I change my language, date format or time zone?](/using-leantime/account-settings/#how-do-i-change-my-language-date-format-or-time-zone)). With Arabic, Persian or Hebrew, Leantime switches the page to right-to-left text.

## How do I report an accessibility problem?

Open an issue on [GitHub](https://github.com/Leantime/leantime/issues) or ask in the [Leantime community on Discord](https://discord.gg/4zMzJtAq9z). Say what you were doing, which browser and assistive technology you use, and what happened.

## Related

- [Keyboard shortcuts](/using-leantime/keyboard-shortcuts/)
- [Your account and settings](/using-leantime/account-settings/)
- [Leantime on your phone](/using-leantime/mobile-app/)
