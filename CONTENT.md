# Content maintenance

Updated 2026-09-07. This file records editorial boundaries, not private source material.

## Public copy and images

- `src/content.js`: Chinese/English copy, case ownership/status/output, links, and experience-photo slots.
- `src/WorkStage.jsx`: interactive workbench labels and its real artifact cards.
- `profileMedia.portrait` and each `field.slots[].image` remain `null`. Add images only after the owner approves them. A missing photo does not render an empty frame or a request to the visitor.
- The approved résumé portrait stays in `public/resume.pdf`. This PDF is a **2026-09-01 snapshot**, not a live reflection of every later website change.
- Interface and training images are archived real artifacts. The AI workflow illustration is labeled as a generated concept, never project proof.

## Evidence checked for this update

| Content | Source reviewed | Public claim boundary |
| --- | --- | --- |
| AI Hot Tracker | Local `web/embedded-data.js`, generated Sep 4, plus `scripts/run_daily.py` summary definitions | 90-day snapshot: 32 matched companies, 145 sources contributing items, 2,167 items, 42 manually imported summaries. Not all configured sources, not a source-health success rate, and not lifetime totals. |
| Tracker implementation | Summary pipeline in that snapshot and its implementation | Rules plus manually imported AI summaries. Not autonomous LLM analysis. |
| Medical Translator | Current project README | EN–JA domain workflow and EN–ZH lightweight delivery. Rule checks do not prove semantic correctness. Substantive new translations require a real semantic review record. |
| Translator corpus | Sep 1 résumé source | 30 EN/JA pairs and 482 terminology rows are dated corpus counts, not accuracy metrics or newly recounted totals. No proprietary corpus is copied into this site. |
| Team AI sessions | Sep 1 résumé source and existing material covers | Two sessions; 22/14-page materials. No claim of organization-wide adoption or productivity gains. Permission screenshots are historical examples, not current setup instructions. |
| Interpreting, TA, editorial observation, voice data | User-provided résumé and Sep 1 résumé source | Distinguish observation from employment, contribution from dataset ownership, and communication support from quantified sales outcomes. |
| Research | Latest local thesis-screening audit | Topic still under review. Data audits and baseline checks are progress, not a finalized thesis or a fully replicated paper. |

Do not import private diaries, customer records, access tokens, internal messages, or unapproved company documents. Keep Chinese and English consistent when changing a fact.

## Design reference

Owner-supplied reference: [书惠的AI自动化日记 — 我用Vibe Coding给自己做了个3DIP简历网站](https://www.xiaohongshu.com/explore/6a7ae8fa0000000025013608).

Adapted the spatial project-card composition and pointer interaction, not the creator's character, artwork, branding, or text. No third-party artwork is bundled. The owner's personal-IP direction remains separate from approval of a real portrait.

## Checks and publication

Run `npm run verify` for bilingual server rendering, links/assets, evidence fields, and motion fallbacks; then `npm run build`. These checks are not visual browser QA.

Publishing is separate from local editing: push only on request and verify Actions plus the public URL after deployment. Do not claim a local preview is shareable to another person's device.

## 2026-09-21 application release

- Rendered the existing experience proof cards in Pulse, added Amazon Japan promotion from the owner-provided résumé (2025.03–09), without performance or adoption claims.
- Made case responsibility/status/output visible without expanding details. Did not refresh dated quantitative snapshots.
- Kept the approved September 1 PDF unchanged and dated in the download link.
- Public build uses `scripts/release-assets.mjs`; local design boards, private archive, portrait candidates and retired scene imagery are excluded.
