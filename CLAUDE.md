# The Residency Foundation

This repository is the website of The Residency Foundation, a nonprofit started by the team behind The Residency. It is also the canonical home of 3 kinds of fact: the palette and type scale, every number, and every word on the site.

## Where the truth lives

| Kind of fact | Canonical place | Mirrored at |
| --- | --- | --- |
| Palette, type sizes, spacing | `src/base/tokens.css` | Notion: Brand page |
| Every number | `src/content/figures.json` | Notion: Brand page, Numbers table |
| Every word on the site | `src/content/site.ts` (rendered at `/copy/`) | Notion: Brand Package Plan, approved copy |
| Decisions, open questions, fact changes | Notion: Decisions database | |
| Brand identity, logo, voice, writing rules | Notion: Brand page | |
| Fundraising pathways and tasks | Notion: Outreach Pathways and Outreach Tasks | |
| Legal | Notion: Materials for Lawyers | |

Notion links:

- Residency Foundation home: https://app.notion.com/p/41eee76c9e3281868889e4d351872031
- Brand: https://app.notion.com/p/427ee76c9e32815499b5c50d05c593b7
- Decisions: https://app.notion.com/p/427ee76c9e328106812ed19c428bf612
- Donor Outreach: https://app.notion.com/p/41eee76c9e3281acac17eed84d36834d
- Outreach Pathways: https://app.notion.com/p/41eee76c9e3281caac2adac33832215d
- Outreach Tasks: https://app.notion.com/p/41eee76c9e3281aa952af659ac474c76
- Brand Package Plan (history and approved copy): https://app.notion.com/p/418ee76c9e3281158809c8ac6e662c37

If a Notion page and a file in this repository disagree, the file wins and the Notion page is corrected.

## At the start of a session

1. Read the Active and Pending rows of the Decisions database before changing copy, figures or design.
2. Read the Brand page before any visual change.

## At the end of a session

Log in the Decisions database, one row each, with Logged from set to "Claude Code: <topic>". The test: would a new session, starting cold from the hub, produce wrong output without this row?

Log:

- A value in `figures.json` changed (Type: Fact change).
- A rule changed: brand, writing, process or tooling (Type: Decision).
- A fixed line changed: master line, subline, pricing language, boilerplate, disclosure (Type: Decision).
- The structure of the site changed: pages, nav, sections (Type: Decision).
- A change made here that still has to reach the deck or the one-pager (the row above, with Reason naming where).
- A new page, asset or tool produced, with its link (Type: Artifact).
- Something that blocks the work and waits on Aaryaa, Nick or Nef (Type: Open question, Status: Pending).

Do not log: alternatives rejected when nothing changed, a pixel value in `tokens.css`, a placeholder image swapped, a paragraph added to a page, a bug fix, or a wording change with no change in meaning. Those live in the files and the commit history.

Never edit a row into a different decision. Add a new row and set the old one to Superseded. If a change makes the Brand page wrong, correct the Brand page.

The full rules are in `skills/residency-foundation/SKILL.md`, which is the same skill uploaded to Claude and saved as a Notion skill page.

## Writing rules

Every word on the site, and every chat reply, follows these:

- Affirmative statements. Complete sentences. No contractions. Numerals for all numbers.
- No em dashes. No "rather than". No "not only X, but Y". No negation as contrast.
- American spelling. "They" for anyone whose pronouns are not stated.
- Title case for The Residency Foundation in body copy.
- The filing mission in the FAQ is quoted verbatim and is never edited.
- Numbers are never typed into `site.ts`. They come from `figures.json` through `fig()`, `said()` and `shown()`.
- Lines marked NEW in `site.ts` need Aaryaa's sign-off.

## Before publishing a visual change

A separate agent audits the built pages before the push, and its findings are fixed first (Aaryaa, 1 December 2026). The audit covers every page at laptop, tablet and phone width, and it checks at least these common formatting errors:

- In a row that pairs text with an amount, a figure or a button, the paired item is vertically centred on the text.
- In a row that pairs a label with a paragraph, the label sits on the first line of the paragraph.
- Body text in every section of a page starts on the same column.
- Rows of the same kind have equal gaps, and 2 hairlines never sit close together with nothing between them.
- A run of 3 or more short paragraphs is set as labelled rows, a table or a list.
- Names, amounts, "EIN" with its number and "501(c)(3)" stay on 1 line, and no heading ends with 1 word alone.
- Legal text is fine print and sits away from buttons.
- Nothing overflows, overlaps or is cut off, and no image is stretched or broken.

## Approvals

Aaryaa drafts everything. Nick and Nef approve before anything goes public. The site is labelled "draft for internal review" until then. Nothing is assumed without confirming with Aaryaa; label anything unverified.

## Run and publish

```bash
npm install
npm run dev
```

Every push to the default branch runs `.github/workflows/deploy.yml` and publishes to GitHub Pages.
