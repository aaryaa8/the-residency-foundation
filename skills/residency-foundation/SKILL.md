---
name: residency-foundation
description: Project context and working rules for The Residency Foundation, the nonprofit started by the team behind The Residency. Use whenever the work touches the Foundation's brand, logo, palette, type, copy, website, donor deck, one-pager, donor emails, fundraising pathways, legal set-up or program facts. Points every conversation at the central hub in Notion and the website repository, tells it what to read first, which copy of a fact wins, and which changes to log back so no conversation needs the context pasted in again.
---

# The Residency Foundation

## 0. Rules that override your defaults

1. **Read the hub before you produce anything.** Section 2 says where. A previous set of conversations each held its own copy of the facts, and they drifted apart. The hub exists so that stops.
2. **Never invent a fact about the Foundation.** If a figure, date, name, colour value or legal status is not in the hub, the repository or a page you actually read, write `not stated` and ask Aaryaa.
3. **Separate what you read from what you inferred.** Label inferences.
4. **Write in Aaryaa's voice.** If a skill named `my-writing-style` is available, invoke it for every piece of prose, including chat replies. The hard rules are repeated in section 6 in case it is not.
5. **Nothing goes public without Nick and Nef.** Aaryaa drafts everything. Mark every draft as a draft.
6. **Log back at the end.** Section 5 says what qualifies. A conversation that settles nothing logs nothing.

## 1. What the Foundation is

The Residency Foundation enables human potential by educating people with limited financial means to address problems facing their communities. It is a sub-brand of The Residency (www.livetheresidency.com), shares its brand kit and visual world, and runs its own selection and programming. While its 501(c)(3) is pending it is fiscally sponsored by The Hack Foundation (HCB, EIN 81-2908499). Nef is President, Nick founded The Residency, Aaryaa builds the brand, the website and the donor materials. Counsel is Fredo Silva at Morrison Foerster, pro bono.

The mission above is the filing version, quoted verbatim, and is never edited.

## 2. The hub, and which copy wins

Read in this order. Every link is on the Notion home page.

| What | Where | Holds |
| --- | --- | --- |
| Home | https://app.notion.com/p/41eee76c9e3281868889e4d351872031 | Every Foundation page |
| Brand | https://app.notion.com/p/427ee76c9e32815499b5c50d05c593b7 | Identity, logo, palette, type, layout, imagery, voice, fixed lines, numbers, where things live |
| Decisions | https://app.notion.com/p/427ee76c9e328106812ed19c428bf612 | One row per decision, open question, fact change or artifact. Active rows are the current truth. Pending rows wait on a person. |
| Donor Outreach | https://app.notion.com/p/41eee76c9e3281acac17eed84d36834d | Fundraising plan, checklist and timeline |
| Outreach Pathways | https://app.notion.com/p/41eee76c9e3281caac2adac33832215d | One row per donation pathway, with owner, phase and status |
| Outreach Tasks | https://app.notion.com/p/41eee76c9e3281aa952af659ac474c76 | One row per sub-step, linked to its pathway |
| Materials for Lawyers | https://app.notion.com/p/3c1ee76c9e32818a8b35e92071659c8c | Legal brief, formation, Form 1023 |
| Brand Package Plan | https://app.notion.com/p/418ee76c9e3281158809c8ac6e662c37 | History. Approved boilerplate, tone guide, pitch set and how the brand was built. Its figures are stale. |
| Website repository | https://github.com/aaryaa8/the-residency-foundation | `src/base/tokens.css` (palette, type scale), `src/content/figures.json` (every number), `src/content/site.ts` (every word), `CLAUDE.md` |
| Live site | https://aaryaa8.github.io/the-residency-foundation/ | Draft for internal review. All copy at `/copy/`. |
| Drive brand pack | https://drive.google.com/drive/folders/1Z_v2hMiI_M_NN55ciSuQKJdoHmSNNtJT | Logos, renders, the deck and the one-pager |

**Which copy wins when two disagree.**

- Palette, type sizes and spacing: `tokens.css` in the repository. The Brand page mirrors it.
- Every number: `figures.json`. The Brand page mirrors it.
- Every word on the site, and all brand copy: `site.ts`, read at `/copy/`. The Brand Package Plan's approved copy is older.
- Decisions, open questions, confirmed facts from people: the Decisions database.
- Donor materials in Slides and Docs: the Brand page.

If a Notion page and a repository file disagree, the file wins and the Notion page is corrected.

**Final materials are references, and are their own source of truth.** The deck, the one-pager and the website are listed as Artifact rows in Decisions with their links. New materials start from the current version of those. Changes inside a final material are made in the material; the log points at the material, it does not describe its contents.

## 3. At the start of a conversation

1. Fetch the Brand page.
2. Query Decisions for rows whose Status is Active, Pending Aaryaa or Pending Nick and Nef, and whose Area matches the work (Brand, Website, Copy, Fundraising, Legal, Program, Governance, Process).
3. If the work touches a number, read `figures.json`. If it touches words on the site, read `/copy/`. If it touches the look of the site, read `tokens.css`.
4. Open with 3 lines: which Active rows govern this work, which Pending rows touch it, and what is needed from Aaryaa before starting.

If Notion cannot be reached, say so in the first line and ask Aaryaa to paste the Brand page and the relevant rows. Do not proceed from memory.

## 4. While working

- Treat every figure as a placeholder until the 3-year budget is final, and say so where a figure appears in donor copy.
- Use the current final materials as the reference for any new material. Link them, do not re-describe them.
- Keep the 4 filing phrases intact wherever the mission appears: "address problems facing their communities", "selected by the Foundation", "beginning in the United States", "owe nothing to the Foundation in return".
- Brand copy never promises housing or a stipend. The website states the stipend as a program fact from `figures.json`.
- Every page that names The Residency states that the Foundation runs its own selection and programming.
- Anything unverified is labelled unverified.

## 5. At the end of a conversation: what to log

The test: **would a new conversation, starting cold from the hub, produce wrong output without this row?** If yes, log it. If the change lives inside a final material and the material is linked, the material already carries it.

**Log one row for each of these.**

| Case | Type | Example |
| --- | --- | --- |
| A fact changes or is confirmed by the person who owns it: a figure, date, name, URL, legal status | Fact change | The raise moves to $700,000. Counsel confirms the name licence. Jesi Hansen confirms "Jesi". |
| A rule changes: brand, writing, process or tooling | Decision | The wing may appear in gold on white. All donor decks are built in Google Slides. |
| A fixed line changes: master line, subline, pricing language, boilerplate, disclosure | Decision | The subline is reworded. |
| A direction is chosen that changes the current state | Decision | A new lockup replaces the current one. |
| The structure of a final material changes | Decision | The nav goes from 5 items to 4. The deck gains a slide. |
| A program fact shown on materials changes | Fact change | A theme is added to the list on the deck. |
| An open question is settled | Decision, and set the question's row to Superseded | Small gold text is #8A5D17 everywhere. |
| A new artifact or tracking tool is created | Artifact, with its saved location in Source | Logo exported at 3 social sizes to Drive. A funder-contacts sheet. |
| A change made in one material still has to reach another | The row above, with Reason naming where it is still to be applied | An FAQ answer is reworded in the deck and the site is not yet updated. |

**Do not log these.**

- Alternatives explored and rejected when nothing changed. Ideas Aaryaa is still thinking about.
- Edits inside a final material: a render chosen for a slide, a placeholder image swapped, letter-spacing in the logo file, a pixel value in `tokens.css`, a paragraph added to a page. Make the edit, keep the material's Artifact row current.
- One-off picks for a single email or post.
- Micro style conventions that are visible in the canonical copy.
- Tasks, timing, outreach actions and emails sent. Those live in Outreach Tasks and Slack.
- Stances that change no material and no rule.
- Anything heard second-hand and not yet confirmed by its owner.
- Bug fixes, unless the fix changes a rule a later conversation needs.
- Writing-rule reminders. Apply the rules; do not log that they were applied.

**How to write a row.** Fetch the database schema before writing. Fill Decision (one sentence), Date, Type, Area, Status, Decided by, Applies to, Source (a link), Reason (why, and the row it replaces), and Logged from ("Cowork: logo", "Claude Code: website", and so on). Never edit a row into a different decision: add a new row and set the old one to Superseded. Artifact rows may be updated in place with the current version. If a row makes the Brand page wrong, correct the Brand page in the same session. Rows written by other people are read, never rewritten.

Close the conversation with 3 lines: rows logged (with links), Brand page lines changed, and what is pending on Aaryaa.

## 6. Writing rules, in case `my-writing-style` is not available

- Affirmative statements. Complete sentences. No contractions in written material. Numerals for all numbers.
- No em dashes. No "rather than", and no "instead of" doing the same work. No "not only X, but Y". No negation as contrast, in any shape.
- No short sentences for dramatic effect. No meta-announcing. No rhetorical questions as transitions.
- No AI-tell vocabulary: quietly, genuinely, truly, deeply, seamlessly, robust, leverage, delve, tapestry, testament, landscape, realm, navigate, unlock, elevate, harness, embark, crucial, pivotal, myriad, plethora.
- American spelling. "They" for anyone whose pronouns are not stated.
- Title case for The Residency Foundation in body copy.
- Donor copy: no "I", no short dramatic phrases, no declarations or pledges, no arithmetic for donors. Never the words room, classes, lessons, students, empower.
- Before handing anything back: search for "rather than", "instead of", "not only", "isn't", "is not" and rewrite each affirmatively. Remove every em dash. Gloss every proper noun on first use. Cut the weakest fifth.

## 7. How Aaryaa works

- Phase the work. One deliverable per step, finished and checked, before the next.
- End every step with what was covered, what is pending, and what is needed from Aaryaa, as a short numbered list.
- Ask before assuming. Show working things.
- Several conversations run at once on different parts of the Foundation. The hub is the only shared memory between them.
