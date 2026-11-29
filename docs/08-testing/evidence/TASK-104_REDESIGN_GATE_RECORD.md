# TASK-104 — the redesign's gate record

Status: RECORD | Updated: 2026-11-29 | Owner: Planning

The record of [TASK-104](../../11-tasks/TASK-104.md), the gate of the redesign's seven Tasks (Change 33; [APPR-052](../../00-governance/DECISION_LOG.md#dir-148-and-appr-052--change-33-the-redesigns-seven-tasks-d-8s-minimum-corrections-and-the-release-freeze-exception-2026-11-28)), written from the evidence that already exists, as the Owner directs ([DIR-150](../../00-governance/DECISION_LOG.md#dir-150--the-owners-full-v1-delivery-directive-and-the-acceptance-of-pr-108s-additional-ci-attempt-2026-11-29)): nothing passing is run again without cause, and nothing that has not happened is recorded as passed. The automated part is the fresh CI of this record's head; the recorded validations (E6, E7, E8) and the real-device and screen-reader checks need the Owner and the participants and are **not done**, so the Task is not DONE.

## 1. The head and its run

- **The head** carries TASK-098–TASK-103 merged (`main` after PR #108 at `807e66e3`, with TASK-101–TASK-103's commit) and this record; it contains `main` (DIR-118).
- **The run** is this pull request's CI on GitHub's runner — every mandatory job: Verify (the repository gates, TL-01–TL-08, TL-13, TL-14), the four browser layers on Chromium and WebKit with their aggregate (TL-09–TL-12), Performance and migration (TL-15, TL-16) and the deployment definition (TL-05). Its identifier is named in the squash commit's message (DIR-127); this record is not changed after the run, so the run regresses exactly what it describes.

## 2. The criteria

| Criterion | Evidence | Result |
| --- | --- | --- |
| 1. Every mandatory CI job green on the head; the UI, accessibility and localization gates and the release regression pass on the redesigned application | §1's run. The UI gate's automated part is `tests/Browser/ui-gate.ts` over the pages (TASK-065), the anti-slop rules it checks among them (SLOP-44 as amended); accessibility is TL-12 with `tests/Browser/a11y-gate.ts`; localization is TL-03's key catalogue, TL-10 and the copy lists (`scripts/i18n/copy-lists.mjs`, `tests/Frontend/copy-lists.test.ts`); the release regression is every layer of the same run, as [TASK-070's record](TASK-070_RELEASE_REGRESSION_RECORD.md) §1 defines it | by §1's run, named at the merge |
| 2. WCAG 2.2 AA on every page, 1.4.11 per surface; text 4.5:1, every control edge, focus ring, mark and bar 3:1 | TL-12's axe audit (WCAG 2.0–2.2 A and AA tags) and `a11y-gate.ts`'s 1.4.11 control boundaries and focus ring under forced colours (high-contrast mode); `tests/Frontend/design-foundation.test.ts`'s K-3 pairs — a control edge, the focus ring and the done-stage marker at 3:1 on each surface (GR-01), every text pair at 4.5:1 on its surface (GR-04; the Owner's correction 3); CJ-22's reading in greyscale (no information by colour alone) | by §1's run; the screen readers and real devices are §3's |
| 3. The ten failures reconciled with traceable evidence; nothing weakened, skipped or deleted | [TASK-100_OLD_SPEC_RECONCILIATION.md](TASK-100_OLD_SPEC_RECONCILIATION.md), the classification of the pilot's runs 45986909823 and 46002677044; the further specifications of the old contract reconciled in TASK-099's and TASK-100's corrective batches, each listed in their records ([TASK-099](../../11-tasks/TASK-099.md), [TASK-100](../../11-tasks/TASK-100.md)); no test skipped or deleted in TASK-098–TASK-103 | PASS on the records; held by §1's run |
| 4. E6 and E7, the real-device and screen-reader checks, E8 recorded | §3 | **NOT DONE** — the Task is not DONE |
| 5. No business behaviour, permission, calculation or datum changed | The application code outside `resources/` changed in the redesign in one place: PG-018 sends its deferred stock-value group only to an account holding `cost.view` (`StockController::index`, `MovementHistory::mayViewCost`; TASK-100, the Owner's correction 4), so no skeleton is drawn for figures the account may not read — the values were already the reader's `cost.view`'s; no migration, route, capability, command, posting or calculation changed (`git diff` of `app/`, `database/`, `routes/` and `config/` from `b17c01c5`, the governance merge before TASK-098) | PASS |

Performance: QB-01 is TL-15's `tests/Performance/ProjectsQueriesTest.php` and QB-10 (*Beranda*) its `HomeQueriesTest.php`, with the other budget tests, in §1's run; PFM-01's times on staging are [TASK-079](../../11-tasks/TASK-079.md)'s. The security test matrix, the route audit (TL-07) and zero dead interactions (TL-08's interaction contracts) are §1's run.

## 3. The recorded validations — not done

| Validation | What it needs | Status |
| --- | --- | --- |
| E6 — the novice usability validation on real devices (DIR-134) | the Owner, the Admin Operasional validator and, if reasonably available, a warehouse/field user, by role and never by name, with synthetic data, on the redesigned application on staging; the procedure of the [usability kit](../../07-ux-design/stage2/USABILITY_KIT.md) §§2–6 with the *Menu*'s tasks | **NOT DONE** |
| E7 — *Menu* and the three group labels (APPR-050) | the result for *Menu* and each label from E6's sessions, and the one Level 1 edit that follows (proposed → final, or the replacement label) | **NOT DONE** |
| Real devices and screen readers | the phone and tablet bands on real devices; the screen-reader scripts of [TASK-066's record](TASK-066_ACCESSIBILITY_RECORD.md) §5 on the redesigned pages | **NOT DONE** |
| E8 — the Owner's visual verdict (APPR-051) | the Owner's walkthrough of Grafit & Kobalt on staging; the final palette and type-scale values as one-row Level 3 edits; the density decisions (the 12 px text floor, the 20/28 title); the ageing on CB-03 — DESIGN_SYSTEM's inventory still reads "Chart, always with its data table", which the pilot draws as labelled bars with their amounts as text ([TASK-100](../../11-tasks/TASK-100.md)'s note) | **NOT DONE** |

Each is recorded here with its date and evidence when it happens; until then [TASK-086](../../11-tasks/TASK-086.md), which depends on this Task, cannot pass.

## 4. Failures

None in the records. The retest of PR #108 measured a row of *Pekerjaan* mid-fade (run 46195326089, first attempt: #707278, the tertiary text at about 96 % opacity, 4.48:1, where the colour at rest reads 4.82:1); `tests/Browser/Responsive/areas.spec.ts` now reads every audit at rest with the existing `atRest` helper, the assertion unchanged.

**This pull request's first run** (46218522704, on `7bcf5955`) failed three tests; one corrective batch followed (DIR-127), every assertion kept:

- `areas.spec.ts`'s Beranda on Chromium — deterministic, from the `atRest` call above. Beranda's closed operations panel is `hidden="until-found"`, which Chromium renders as `content-visibility: hidden`; the fade-in inside it does not run until the panel opens, so the wait for its end outlasted the test (300 s; the trace's last snapshot holds the closed panel with the fade-in). `atRest` now waits only for what is rendered (`checkVisibility()`); WebKit, which passed, hides the panel outright.
- `projects.spec.ts`'s Back to the list (TASK-032) and `two-factor.spec.ts`'s Back after the recovery codes (AU-18) — both on WebKit, both passing on Chromium, both files unchanged by this pull request and passing on WebKit in PR #108's runs. Back was pressed while the landed page's deferred groups loaded. On the list, the trace shows the address back on the project's within 0.15 s of Back while the list stayed shown with its stages and none loading; after the codes, WebKit cancelled the groups and took over 5 s to follow the redirect back, past the 5 s assertion. Each test now lets the landed page's groups load before Back, as `account-fixtures.ts` does after signing in, and the check after the codes waits up to 30 s for its navigation.
- **For the Owner — not release-blocking, not changed here:** the list's case is the client library's: a deferred group's answer that arrives in the instant between Back and the restored page can replace that history entry's address. It changes no data, no permission and nothing shown; a reload in that state opens the project. Recorded as an observation, no Task opened.
