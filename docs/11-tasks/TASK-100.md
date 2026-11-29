# TASK-100 — The list pattern and the four pilot areas — labelled rows, the stage indicator and first step, the recovery codes' stage; Masuk, Beranda, Proyek and Stok (D-5; D-6; K-6; E5; D-8)

Status: APPROVED | Updated: 2026-11-28 | Owner: Planning

Approval: one of the seven Tasks of [TASK_PLAN §7](TASK_PLAN.md#7-controlled-task-plan-changes) Change 33, which the Owner approved explicitly ([APPR-052](../00-governance/DECISION_LOG.md#dir-148-and-appr-052--change-33-the-redesigns-seven-tasks-d-8s-minimum-corrections-and-the-release-freeze-exception-2026-11-28); DIR-148), within the approvals of CR-002's packages ([DECISION_LOG](../00-governance/DECISION_LOG.md#approval-register), APPR-044–APPR-051).

**STATUS:** DONE

**RISK CLASS:** HIGH

**EXECUTOR:** AGENT

**OBJECTIVE:**

The list pattern and the four pilot areas of the approved redesign are built on the foundation and the navigation: wide tables as PT-06's labelled rows below their threshold ([APPR-048](../00-governance/DECISION_LOG.md#dir-144-and-appr-048--cr-002s-addition-d-5-a-wide-table-becomes-labelled-rows-below-its-threshold-2026-11-28)), the arrangements of PG-010, PG-011, PG-018 and PG-019 ([APPR-049](../00-governance/DECISION_LOG.md#dir-145-and-appr-049--cr-002s-addition-d-6-the-arrangements-of-pg-010-pg-011-pg-018-and-pg-019-2026-11-28)), the stage indicator "Tahap n dari N" and the first step ([APPR-047](../00-governance/DECISION_LOG.md#dir-143-and-appr-047--cr-002s-package-k-6-the-stage-indicator-the-first-step-and-the-recovery-codes-stage-2026-11-28)), the recovery codes' stage (E5), and the four areas — *Masuk* with two-step verification, *Beranda*, *Proyek*, *Gudang › Stok* — with D-8's remaining corrections. No business behaviour, permission, calculation or datum changes.

**WHY THIS EXISTS:**

- The pilot demonstrated these areas on its isolated branch with synthetic data (APPR-042); this Task takes its validated code by copy and review, never by merge or rebase of the branch.
- **D-8 #1, verified in the code** — `Projects.tsx` ignores the data carried by the browser's history, so a list restored by a Back navigation can lose its stage; **D-8 #3–#5** (the phone's units on PG-018, the SKU, the rack unit) — the pilot's red evidence (S4-09, S4-18) is on the old bundle; each is verified against the old contract first, and a change D-5 and D-6 newly authorize is told from a defect of the old contract.
- The ten failures of the old specifications are reconciled in this and the later Tasks against the new contract with the traceable classification of the pilot's runs 45986909823 and 46002677044, none weakened, skipped or deleted.

**DEPENDS ON:**

- TASK-018 — Two-step verification (TOTP) and recovery codes
- TASK-032 — Projects — list, form, journey page and amendment
- TASK-040 — Stock views, stock history and movement reversal
- TASK-058 — Home, Work and Review — signals and the action queue
- TASK-099 — Navigation — the three-level Menu: the shell, rail, sidebar and phone menu, the 37 pages and the 65 NAV contracts (K-4)

**BLOCKS:**

- TASK-101 — Sales and billing on the redesigned patterns — quotations, commercial confirmation, invoices, billing, payments and customer credit
- TASK-102 — Purchasing, receiving and the other warehouse pages on the redesigned patterns
- TASK-103 — Administration, settings, records and reports on the redesigned patterns

**PARALLEL SAFE:** NO — the one Autonomous Executor runs the redesign's Tasks in their order (DIR-138); they share the tokens, the components and the key catalogue

**IN SCOPE:**

- The list pattern: `DataList` labelled rows (`denseBelow`) — a table from 768 px by default, 1,025 px for *Stok* and 1,200 px for the comparison of companies on *Beranda*; every figure whole, with its label and unit, none hidden; a long unit code and a long product name in the tests' data (a 320 px overflow is invisible without them)
- PG-010: six columns, the stage column behind the 300 ms rule; PG-011: one card with its stage and its one next step; the read-only stage track (a status, never a control — no focusable element, no pointer, no hover change); on the phone folded under "Tahap proyek"; PG-018: the scope line, the read time, the *Perhatian* column, the related warehouse pages from the navigation tree, the list before the company values on a phone; PG-019: the SKU and the unit
- The first step on *Beranda* for an Owner with no company — one heading, one sentence, one action, derived each time from the account's records and stored nowhere; never a percentage, a weighted bar, a hub tile or a greeting; the single empty-signal sentence
- E5: PG-004 shows the recovery codes once, on a stage titled "Simpan kode pemulihan", "Lanjutkan" open only after the account confirms; the codes in no `history.state`, no persistent storage, no log and no form memory; a reload and a Back navigation tested; no authentication rule weakened (the Owner's correction 5)
- D-8: #1 the stage of a list restored from history (red then green); #3–#5 as verified
- The pilot's Browser specs (`tests/Browser/Pilot/`) carried as Browser tests of the repository's layers; the old specifications of these areas reconciled

**OUT OF SCOPE:**

- Pages outside the four areas (TASK-101–TASK-103)
- A percentage, a weighted bar, a hub tile, a greeting, a guidance level, a resume memory or a walkthrough
- The "Per Produk / Per Rak" control and the pilot's other items outside D-6
- A change to a business rule, a permission, a calculation or a stored value

**REFERENCES:**

- [APPR-048](../00-governance/DECISION_LOG.md#dir-144-and-appr-048--cr-002s-addition-d-5-a-wide-table-becomes-labelled-rows-below-its-threshold-2026-11-28); [APPR-049](../00-governance/DECISION_LOG.md#dir-145-and-appr-049--cr-002s-addition-d-6-the-arrangements-of-pg-010-pg-011-pg-018-and-pg-019-2026-11-28); [APPR-047](../00-governance/DECISION_LOG.md#dir-143-and-appr-047--cr-002s-package-k-6-the-stage-indicator-the-first-step-and-the-recovery-codes-stage-2026-11-28); [APPR-046](../00-governance/DECISION_LOG.md#dir-142-and-appr-046--cr-002s-package-k-5-skeletons-for-a-region-that-is-loading-2026-11-28)
- DESIGN_SYSTEM PT-05, PT-06, PT-19, PT-29, PT-31, §10; INFORMATION_ARCHITECTURE §§8.1, 9; AUTH_JOURNEYS; the classification of the ten old failures of the pilot's runs 45986909823 and 46002677044, which this Task commits to its gate record so that it is traceable from the repository
- The pilot (read only): `record-blocks.tsx` (`StageTrack`), `Stock.tsx`, `Projects.tsx`, `Beranda.tsx`, `TotpEnrolment.tsx`

**EXPECTED MODULES / FILE AREAS:**

- `resources/js/components/` (the list pattern, the stage track, the region states)
- `resources/js/Pages/Auth/`, `Reporting/Beranda.tsx`, `PRJ/Projects.tsx`, `PRJ/Journey.tsx`, `INV/Stock.tsx`, the product page
- `tests/Browser/`, `tests/Frontend/`; `lang/`

**BUSINESS RULES:**

- unchanged — no command, payload, posting, balance, capability, calculation or search semantics changes

**ARCHITECTURE RULES:**

- the existing tokens, components, shell and renderer; shadcn/ui and its Base UI variant only (K-7), no Radix, Vaul or Sonner; no new package or component family beyond what the Task names; the pilot branch is never merged or rebased, its code reused by copy and review

**SECURITY / PERMISSION REQUIREMENTS:**

- unchanged — no route, capability or admission changes; a figure, an action or a region the account holds no capability for is not shown, and no skeleton or placeholder stands in for it

**COMPANY SCOPE AND FIELD PROJECTION:**

- unchanged

**CONCURRENCY / IDEMPOTENCY:**

- N/A — no command changes

**AUDIT:**

- N/A — no audit event changes

**MCP SESSION PROFILE:**

- Required MCP servers: none — [TOOLCHAIN](../00-governance/TOOLCHAIN.md#mcp-servers) records none installed
- MCP servers that should remain OFF: every server not required
- Native CLI/package preferred over MCP: YES
- Post-Task deactivation/cleanup: none

**AUTH IMPACT:**

- Authentication change: NONE — the recovery-code stage's presentation and its no-storage rule only; no authentication rule is weakened
- Authentication implementation: LARAVEL_NATIVE — decided once ([EXECUTION_CONTEXT](EXECUTION_CONTEXT.md)), reused, never redesigned
- Auth profile: N/A
- Google sign-in: N/A — not touched
- Google registration behavior: N/A — not touched
- Google credentials owner action required: NO
- Authorization change: NONE
- Provider/library-specific leakage into domain: NO

**COST IMPACT:**

- New recurring cost: NONE
- Paid third-party service: NO
- Free/open-source alternative: N/A — nothing paid is considered
- Estimated additional monthly production cost: 0
- Owner approval required: NO

**DATABASE IMPACT ASSESSMENT:**

- Schema change: NONE
- Migration required: NO
- Existing data transformation: NONE
- Direct production DB access: FORBIDDEN
- Data-loss risk: NONE — presentation, tokens, copy and tests only

**MODULARITY / EXTENSIBILITY:**

- Module boundary affected: the presentation layer only
- Stable core kept provider-neutral: YES
- External/vendor-specific code isolated: YES
- Replaceable adapter/contract required: NO
- Provider lock-in risk: NONE
- Future extension impact: NONE
- Speculative abstraction avoided: YES

**TOOL REQUIREMENTS:**

- Context7: OPTIONAL
- Graphify: OPTIONAL
- Browser E2E: REQUIRED — the tests below on Chromium and WebKit, in CI (DIR-105); locally one Playwright worker and only MULTIPLECORP's services, no Docker Desktop
- Other: none — Modern Web Guidance stays outside the repository; every shadcn CLI `add` after `--dry-run`
- Missing safe tool behavior: AUTO-INSTALL project-locally (AICWDF §6.3); a paid tier STOPS for the Owner

**GRAPHIFY / IMPACT ANALYSIS:**

- Graph freshness: N/A — the call sites are found by search
- Pre-change questions: every caller of a shared component or helper this Task changes; every page and test that encodes the old behaviour
- Expected affected areas: the files named above; no route, query or command

**UI / UX REQUIREMENTS:**

- as IN SCOPE, measured against DESIGN_SYSTEM §5 and §§9–10 alone and the Owner's approved packages (CR-002); every value of the palette and type scale a working direction until the Owner's visual verdict (DIR-134 E8); the proposed copy marked proposed

**ROUTE IMPACT:**

- N/A — no route added or changed

**INTERACTION CONTRACTS:**

- unchanged except the presentation the approved packages state

**NAVIGATION CONTRACT:**

- unchanged — the paths follow the contracts as TASK-099 builds them

**ACCEPTANCE CRITERIA:**

1. At 320, 390, 768, 820, 1,024, 1,025, 1,200 and 1,440 px each of the four areas shows its labelled rows or its table where the contract says, with no sideways scroll and every figure whole; *Stok* switches at 1,025 px and the comparison of companies at 1,200 px.
2. "Tahap n dari N" reads the server's own numbers; the stage track is a status — nothing in it can be focused, clicked or mistaken for a control; a Back navigation to the list restores it with its stage (D-8 #1, red then green).
3. An Owner with no company sees the first step and no figure; an account sees no action it holds no capability for; no region the account may not read shows a skeleton.
4. The recovery codes are shown once on their own stage; "Lanjutkan" opens only after the confirmation; after a reload or a Back navigation they are gone and not recoverable from the browser (`history.state`, storage, logs, form memory); the sign-in and two-step rules behave as before.
5. PG-018 and PG-019 show the SKU and the unit at every width; the D-8 #3–#5 findings are each closed as a defect of the old contract or as D-5/D-6's new presentation, with evidence.
6. The old specifications of these areas are reconciled against the new contract, each with its evidence.

**TEST REQUIREMENTS:**

- Frontend (TL-03): the list pattern, the stage track, the first step's derivation
- Browser E2E (TL-09): the four areas on Chromium and WebKit, including the pilot's specs ported; the recovery-code stage under reload and Back; the history-restored list
- Responsive (TL-11): the eight widths; long unit code and product name
- Accessibility: axe on the four areas at 390 and 1,280 px; the stage track's non-interactivity
- Authorization: the route audit and every denial suite unchanged and green; Localization: both languages
- Production build: TL-13
- Migration: N/A

**TEST CHECKLIST:**

- [x] Lint: Pint and ESLint in this head's CI (TL-01)
- [x] Typecheck: PHPStan and TypeScript in this head's CI (TL-02)
- [x] Relevant automated tests: the frontend and Browser tests above in this head's CI
- [x] Authorization: the route audit (TL-07) and every denial suite unchanged and green
- [x] Route integrity: N/A — no route added or changed
- [x] Interaction behavior: the Browser tests above
- [x] Browser E2E if required: on Chromium and WebKit (TL-09)
- [x] Responsive/adaptive if required: the band edges and the labelled-rows thresholds (TL-11)
- [x] Visual breathing room/density if UI: against §5 and §§9–10; the density decisions (the 12 px floor, the 20/28 title) the Owner's, at the walkthrough
- [x] Production build: TL-13 in this head's CI
- [x] Security checks if required: no capability change; nothing shown that the account may not read
- [x] Database safety review: no schema change, no migration, no write path; production not touched
- [x] Final diff review: ER-06's independent review within DIR-096's bounded loop

**COMPLETION EVIDENCE:**

- Test outputs (TEST_STRATEGY §16): this record's head, its fresh CI on GitHub's runner, every job required to PASS before the merge, the head containing `main` (DIR-118); the run named in the squash commit's message (DIR-127)
- Build result: TL-13 in the same run
- Route evidence: N/A — no route added or changed
- Interaction evidence: the Browser tests above
- Browser evidence: the Browser tests above on Chromium and WebKit, as the pull request's checks show before the merge
- Localization evidence: the changed templates in both languages
- Cost evidence/exception if applicable: ADDITIONAL RECURRING COST CHANGE: NONE
- Files changed: `resources/js/layouts/AuthLayout.tsx` (new), `Pages/Auth/SignIn.tsx`, `SetPassword.tsx`, `TwoFactorChallenge.tsx`, `TotpEnrolment.tsx` (E5); `components/copy-button.tsx` (new), `data-list.tsx`, `record-blocks.tsx` (the read-only stage track), `company.tsx`, `page-header.tsx`, `signals.tsx`; `features/home/signals.tsx`, `features/prj/journey.tsx`; `Pages/Reporting/Beranda.tsx`, `Pages/PRJ/Projects.tsx`, `Pages/PRJ/Journey.tsx`, `Pages/INV/Stock.tsx`, `Pages/INV/ProductStock.tsx`; `resources/css/tokens.css` (the sign-in card's width, the facts lists' containers); `lang/id.json`, `lang/en.json`, `lang/registry/added-keys.json` (the pilot's eighteen keys); `tests/Browser/E2E/two-factor.spec.ts`, `projects.spec.ts`, `home.spec.ts`, `tests/Browser/Accessibility/home.spec.ts`, `tests/Browser/Responsive/stock.spec.ts` (reconciled), `tests/Browser/Responsive/areas.spec.ts` (new); `docs/08-testing/evidence/TASK-100_OLD_SPEC_RECONCILIATION.md`; PR #108's corrective batch: `resources/js/Pages/PRJ/Journey.tsx` (the procurement slot), `tests/Browser/E2E/journey-cj01.spec.ts`, `journey-cj10.spec.ts`, `cd06-screens.spec.ts`, `tests/Browser/journey-fixtures.ts`, `tests/Browser/Responsive/primary-action.spec.ts`, `design-foundation.spec.ts`, `tests/Browser/Localization/home.spec.ts`, `tests/Browser/Accessibility/keyboard.spec.ts`
- Commit SHA: this branch's commits from `main`, the Owner's identity, no AI attribution
- Notes: **The four areas** are the pilot's validated code, taken by copy and a three-way merge with `main`'s own changes since the pilot's base (TASK-096–TASK-098), never by merge or rebase of `pilot/ux-v2`: *Masuk* and its two-step pages in the shared sign-in frame, *Beranda*'s cards, first step and single empty-signal sentence, *Proyek*'s six columns and one-card journey with "Tahap n dari N" over a read-only track folded under "Tahap proyek" on the phone, *Stok*'s scope line, *Perhatian* column, SKU and unit at every width, related warehouse pages and its phone order. **E5** — the recovery codes on their own stage, "Lanjutkan" open only after the confirmation; the specification asserts the Owner's correction 5: no code in `history.state`, local or session storage or a field, and none on the page Back returns to. **Skeletons (the Owner's correction 4)** — the pilot drew the stage column's skeleton at once and a placeholder for the stock values even for an account without `cost.view`; here the stage column uses `DelayedSkeleton`, drawn only after the 300 ms with one status line saying "Memuat tahap…" for all its cells, and the values' fallback is rendered only for an account that holds `cost.view`, nothing otherwise (`region-loading.test.ts`). **The done marker** — the pilot drew a stage's check and its segment in the pale token (2.06:1); here the check is cobalt and a complete segment dark grey, so no marker that carries information is below 3:1 and the check stays the cue that is not colour (the Owner's correction 3). **D-8** — #2 closed in TASK-098 (the pilot's own `trimZeros` is not carried: `plainQuantity` serves every caller); #1 the history-restored list: the pilot's initial state from the page's own resolved journeys, asserted on the real stack by `projects.spec.ts`; #3–#5 (the units on the phone's PG-018, the SKU, the rack unit): carried as D-5 and D-6's arrangement — shown at every width — and **not proven a defect of the old contract**: the pilot's red evidence is on the old bundle only. **The ten failures of the old specifications** are reconciled, none weakened, in [the record](../08-testing/evidence/TASK-100_OLD_SPEC_RECONCILIATION.md). Not done and recorded as such: the novice validation (E6, E7), real devices and screen readers, the visual verdict (E8) — TASK-104's gate. **CI resolution (PR #108's first run, 46187783859; one corrective batch under DIR-127 and DIR-149, with `main` merged in under DIR-118):** deterministic, in both browsers — (1) *Pengadaan*'s `data-slot="procurement"` had moved from the part to its list, leaving "Buat Pembelian" outside it (CJ-01 ×2, CJ-02); the part carries it again, as on `main`; (2) the specifications still encoding the old contract — CJ-10's recovery codes (E5's stage "Simpan kode pemulihan", "Lanjutkan" after the confirmation), CJ-01's track on the phone (folded under "Tahap proyek", "Tahap n dari N" first), CA-06's row ("Tahap n dari N"), CB-03's figures (the four cards; the ageing as the pilot's labelled bars, each age's amount as text) and PG-011's desktop primary action (the journey card's *Berikutnya*, `primary-action.spec.ts`) — reconciled as the ten of `TASK-100_OLD_SPEC_RECONCILIATION.md` were, none removed or weakened. Not deterministic, each with its evidence — (3) `Localization/home.spec.ts` on Chromium: a signal group another worker's project opened between the two audits of the consolidated view; Beranda is audited in the run's own company; (4) `design-foundation.spec.ts` on WebKit (PR #107's run 46187244957): the first render was read in an animation frame WebKit ran only after the 300 ms; it is read by the observer that sees the region appear; (5) `keyboard.spec.ts` on WebKit (runs 46171637657 and 46187153163): the traces' screencast shows no frame painted for 1.6 s and over 2.6 s after the Enter, the menu's focus moving a frame after it opens; the bound is 10 s instead of 2 s, the focus still required to reach the menu; (6) CJ-02 on WebKit (run 46187153163): the journey's own navigation cancelled ROUTE-285's status poll, which WebKit reports as failing "access control checks"; that report alone, for that poll's path on WebKit, is set aside as Inertia's cancellation already is. **For the Owner's visual verdict (E8):** DESIGN_SYSTEM's inventory still reads "Chart, always with its data table" for the ageing, which the pilot draws as labelled bars with their amounts as text and no separate table. **The retest (run 46195326089 on `3c589d83`):** its first attempt failed on two tests — `Accessibility/other-cash.spec.ts` on WebKit, a page this Task does not change, and `Responsive/areas.spec.ts`'s *Beranda* test on Chromium, whose axe audit measured a row of *Pekerjaan* mid-fade (4.48:1; 4.82:1 at rest) —, DIR-127's second failure; the executor started no further cycle, the Owner personally reran the failed jobs and accepted that attempt ([DIR-150](../00-governance/DECISION_LOG.md#dir-150--the-owners-full-v1-delivery-directive-and-the-acceptance-of-pr-108s-additional-ci-attempt-2026-11-29)), which passed every job, and the merge cites it; the audit reads the page at rest from TASK-101–TASK-103's pull request on, its assertion unchanged.
- Notes, DOD: each non-applicable item with its reason (DOD-03); the DONE update of TASK_PLAN, this file and CURRENT_HANDOFF (AICWDF §22.3)

**SAFE NEXT TASK:**

- TASK-101, TASK-102 and TASK-103 once this Task is DONE

**DO NOT DO:**

- store a recovery code anywhere in the browser
- draw a stage as something a reader could take for a control
- add a percentage, weighted bar, hub tile or greeting
- weaken, skip or delete an old specification instead of reconciling it
- merge or rebase the pilot branch
- touch TASK-078's files, staging or production, or start a deployment
