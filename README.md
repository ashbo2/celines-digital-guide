# Celine's Digital Guide

A training site and reference guide for using a computer and iPhone confidently. Live on GitHub Pages.

## How it's organized

| File | What's in it |
|---|---|
| `index.html` | Page shell: top bar (Home, text size) and the list of content files to load |
| `app.js` | Navigation, saved progress, text size, read-aloud, "think it through" questions, "Can you spot it?" screens |
| `asher.js` | Asher, the helper: Asher's own drawing traced into vector lines. Poses only move the arms and hands. `asherSVG(pose)` and `asherSays(pose, text)`; poses: stand, wave, present, point, pointup, think, shrug, hips, clap, cheer, jump, phone, text, selfie. A short one-time movement plays when he appears (off for reduced-motion users). In lesson HTML, `<div class="asher-note" data-pose="text">…</div>` draws him with a speech bubble |
| `search.js` | "How do I…?" search: handles full-sentence questions, everyday words (`SEARCH_SYNONYMS`, `SEARCH_PHRASES`), and small typos |
| `styles.css` | All styling (v1 mock-screen styles at the top, v2 layout and accessibility at the bottom) |
| `content/levels.js` | **The learning path**: 8 levels, the order of lessons in each, and each lesson's one-sentence "big idea" |
| `content/iphone-talk.js` | iPhone calls, texting, FaceTime, and switching between apps (with pretend-phone `.phone-frame` practice screens) |
| `content/foundations.js` | Level 1 lessons (the basic concepts, written extra simply) |
| `content/more.js` | Camera & Photos, family-emergency scams, online "friends" asking for money, shopping safely, planning ahead (added Dec 2026, topics from Cyber-Seniors' guide list) |
| `content/start-here.js` … `content/safety.js` | All other lessons (where they appear is set by `levels.js`, not by file) |
| `content/tasks.js` | "How do I…?" quick-help cards |
| `content/pages.js` | My Accounts, Help & Resources, and the Cheat Sheet |

Addresses: `#/` home · `#/learn` all lessons · `#/lesson/<id>` (or `#/lesson/<id>/<part>`) · `#/family` setup for family · `#/howto` · `#/howto/<id>` · `#/accounts` · `#/help` · `#/cheatsheet`

## Editing

- **Change a lesson:** find its `id` in the matching `content/*.js` file and edit the HTML inside the backticks.
- **Add a lesson:** add `{ id: "...", title: "...", html: \`...\` }` to any content file, then list its id (with a big idea) in `content/levels.js`. A lesson not in `levels.js` won't appear.
- **Lesson parts:** lessons are split automatically into one-screen parts at each `<h4>` heading (or `.part` header), and when a part gets long. Very short parts are merged.
- **Add a quick-help card:** copy an entry in `content/tasks.js`. `lessons: [...]` links to related lesson ids.
- **Building blocks you can use in lesson HTML:** `.analogy`, `.key-concept`, `.tip-box`, `.warning-box`, `.steps`, `.pattern-card`, `.compare`, `.quiz` (gentle question), `.spot` (Can you spot it?), plus the v1 mock screens (`.browser-mockup`, `.win-window`, `.iphone`, …). Mock screens automatically get a "Practice picture" label.

- **After any edit, bump the `?v=` number** on every file in `index.html` (e.g. `?v=3` → `?v=4`). Otherwise browsers may keep using an old saved copy.
- **Search not finding something?** Add words to that card's `keywords` in `content/tasks.js`, or add an everyday term to `SEARCH_SYNONYMS` in `search.js`.

## Look and feel

- **Garden theme:** deep sage green `#2F5D50`, cream `#FBF8F1`, apricot accent `#E8A87C`. Headings in Fraunces, body text in Atkinson Hyperlegible (designed for low-vision readers). Theme block is at the bottom of `styles.css`.
- **Asher** appears once per screen at most: waving on Home, presenting each lesson's big idea, cheering on a lesson's last part, thinking on How do I and wrong answers, on the phone on the Help page.

## Design rules

- Concepts first: Level 1 explains *how things work* (keep vs. visit, the AOL shortcut is a door, a file's journey) before any how-to.
- The home screen only ever shows the next lesson; the lesson list opens only the current level.

- Every Everyday Tasks lesson uses four steps: **the pattern → her real example → same pattern at a different company → her turn on a made-up company**, so she learns to handle providers she's never seen.
- No scores and no red X's. Wrong answers get a gentle nudge and a "Show me" button.
- Text is at least 18px. No constant animation. Buttons are at least 48px tall.

## Privacy

This repo and site are **public**. Never add passwords, account numbers, addresses, or family phone numbers. The guide teaches her to find official phone numbers herself, except AARP's fraud helpline.

Progress and text size are saved in her browser (localStorage), so they're per-device and per-browser.
