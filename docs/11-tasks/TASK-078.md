# TASK-078 — Staging stack, the two applications' isolation and the provider features

Status: APPROVED | Updated: 2026-11-22 | Owner: Planning

Approval: [APPR-016](../00-governance/DECISION_LOG.md#appr-016--p11-task-plan-tasks-and-feature-coverage-matrix-approved), explicit Owner approval on 2026-10-20 (DIR-085 OF-07) of this document as committed in the first execution session's approval commit; the approved file hash and the verified conditions are recorded there. Approval changes lifecycle only, not implementation authorization.

Written by WF-PC5-W's writer of bundle W4 of run PC-5 on 2026-10-19 under [DIR-084](../00-governance/DECISION_LOG.md#dir-083-dir-084-obs-033-and-tech-040--og-3-decisions-appr-012appr-015-run-pc-5-and-p11) SP-99; the Owner approved P11 with the [Task plan](TASK_PLAN.md) at OG-4 (DIR-085 OF-07). **No Task starts before the freeze record, from which the execution authorization is in force (DIR-085 OF-09).** References are by identifier and link; a rule is never copied beyond the sentence this Task needs, and where a line and its source differ, the source wins.

**STATUS:** IN_PROGRESS

**RISK CLASS:** HIGH

**EXECUTOR:** HUMAN OPERATOR

**OBJECTIVE:**

The human operator starts the ephemeral staging stack on the VPS from TASK-072's definition with its synthetic seed, resource-capped below the headroom both production applications need; shows on it the isolation of the two applications — MULTIPLECORP's own containers, database instance, Valkey, storage, secrets, backup directory and deployment — and rehearses the release's deployment and its code rollback on it without touching the second application; checks TLS and HSTS on the staging host; has every provider-side feature able to act on the host or its data confirmed off, or its reach accepted by the Owner with the client; removes the stack after the release's staging work; and records each result.

**WHY THIS EXISTS:**

Staging is the only place where the VPS's own hardware, TLS and the operator's commands are exercised ([TEST_STRATEGY §4](../08-testing/TEST_STRATEGY.md#4-environments-and-data)), and on a VPS shared with the client's second production application no MULTIPLECORP step may touch the other ([INFRASTRUCTURE](../09-operations/INFRASTRUCTURE.md#1-invariants) INF-07; DIR-083 OE-13) — the Owner's conditions (1), (3) and (4) in session. GLC-19 requires that isolation shown on staging and GLC-24 the provider features able to act on the host confirmed off before production data exists, and [DIR-083](../00-governance/DECISION_LOG.md#dir-083-dir-084-obs-033-and-tech-040--og-3-decisions-appr-012appr-015-run-pc-5-and-p11) OE-14 makes both go-live conditions passed only by recorded evidence — the architecture challenge's sequence 16a.

**DEPENDS ON:**

- TASK-071 — The operator's inputs before staging
- TASK-072 — Deployment definition, health and smoke checks, maintenance mode and mixed-version safeguards

**BLOCKS:**

- TASK-079 — Staging measurements — capacity, Argon2id, durations and the disk budget
- TASK-080 — Alert channel adopted and monitoring live
- TASK-081 — Staging drills and rehearsals — failure, restore, Scenario B and the import rehearsal
- TASK-082 — Google OAuth clients for staging and production
- TASK-086 — UAT with the Owner and the validators

**PARALLEL SAFE:** NO — it runs on the shared VPS, and the measurements, the alert channel, the drills and the UAT of TASK-079, TASK-080, TASK-081 and TASK-086 run on the stack it proves

**IN SCOPE:**

- **The staging stack** (PRQ-02; DIR-079 CB-04): started by the operator from TASK-072's definition, with its own containers, PostgreSQL instance, Valkey and storage and synthetic data only — the fictional group ARJ, BTN and CKP of FX-02, never a copy of production —; resource-capped below the headroom both production applications need (OPI-27); started only under the client's grant (OPI-26), outside both applications' business hours and clear of the second application's own windows (INFRASTRUCTURE §3)
- **GLC-19's isolation, shown**: MULTIPLECORP's own containers, database instance, storage, secrets, backup directory and deployment project; PostgreSQL and Valkey reachable only from MULTIPLECORP's containers, with authentication, on no interface the second application can reach (H9-09); MULTIPLECORP's own firewall rules only (INFRASTRUCTURE §7); staging's name routed by the shared host proxy through its tested reload, the other application's connections kept (INFRASTRUCTURE §2)
- **The release rehearsed** by TASK-072's runbook (REL-03): the migration, the worker restart, the interrupted-migration case and its recovery (RBK-05), the mixed-version checks — job payload versions and a page loaded before the deployment posting a command afterwards (HO-31) —, a code rollback by RBK-01, and each step's measured duration for a release window kept clear of the second application's (OPI-27) — all without touching the second application (GLC-19; RBK-06)
- **The second application watched** through every step and never stopped, reloaded, read or changed (INF-07; architecture challenge 16a)
- **TLS and HSTS on the staging host**: the free certificate, plain HTTP redirected, HSTS at its configured stage and the static headers, the case SECURITY_TEST_MATRIX §9 leaves to the operator (SM-08; WS-06; H9-02)
- **The provider features** (OPI-29; INF-08; GLC-24): each feature TASK-071 recorded as verified on the panel; every feature able to act on the host or its data — automation or AI assistance among them — confirmed off before production data exists, or its reach recorded and accepted by the Owner with the client; none relied on; the confirmation re-checked before production data in TASK-084 (CUT-02)
- **INF-01**: the operator alone works on the VPS; no agent reaches the VPS, the panel or staging's data, which agents meet only as CI's production-like stack (INFRASTRUCTURE §3) — the executor's browser use of the staging application under [DIR-152](../00-governance/DECISION_LOG.md#dir-152--the-owners-approval-of-the-executors-browser-use-of-the-staging-application-2026-11-29) excepted
- **The removal**: the stack removed after the release's staging work, its synthetic data with it (CB-04); each later staging Task starts it again from the same definition
- **The record**: each check in TEST_STRATEGY §16's form without secrets, with REL-03's step durations, the resource caps used and each provider feature's state

**OUT OF SCOPE:**

- the measurements (TASK-079), the alert channel and monitoring live (TASK-080), the drills and the import rehearsal (TASK-081), the UAT (TASK-086)
- the backup and the restore drill of GLC-19, which need TASK-074's tooling — shown without touching the second application in TASK-081's drills
- anything on production (TASK-084, TASK-085, TASK-087)
- any change to the second application or its windows; a standing staging stack or a separate paid staging server (P9Q-01 (b), (c))

**REFERENCES:**

- [INFRASTRUCTURE §1](../09-operations/INFRASTRUCTURE.md#1-invariants) INF-01, INF-07, INF-08; [§2](../09-operations/INFRASTRUCTURE.md#2-topology); [§3](../09-operations/INFRASTRUCTURE.md#3-environments); [§5](../09-operations/INFRASTRUCTURE.md#5-the-deployment-path); [§7](../09-operations/INFRASTRUCTURE.md#7-security-operations); [§9](../09-operations/INFRASTRUCTURE.md#9-the-operators-inputs) OPI-26, OPI-27, OPI-29; [§10](../09-operations/INFRASTRUCTURE.md#10-owner-questions) P9Q-01 (DIR-079 CB-04)
- [RELEASE_PLAN §2](../10-release/RELEASE_PLAN.md#2-the-branch-and-environment-model); [§3](../10-release/RELEASE_PLAN.md#3-the-release-sequence) REL-03; [§6](../10-release/RELEASE_PLAN.md#6-cutover-and-rollback) RBK-01, RBK-05, RBK-06; [§9](../10-release/RELEASE_PLAN.md#9-the-go-live-checklist) GLC-19, GLC-24; [§10](../10-release/RELEASE_PLAN.md#10-production-release-requirements-for-p11) PRQ-02
- [TEST_STRATEGY §4](../08-testing/TEST_STRATEGY.md#4-environments-and-data) FX-02; [§16](../08-testing/TEST_STRATEGY.md#16-evidence)
- [SECURITY_TEST_MATRIX](../08-testing/SECURITY_TEST_MATRIX.md#3-the-matrix) SM-08; [§9](../08-testing/SECURITY_TEST_MATRIX.md#9-where-each-case-runs)
- [SECURITY §4](../05-security/SECURITY.md#4-web-and-input-security) WS-06, WS-08; [§10](../05-security/SECURITY.md#p9--operations) H9-02, H9-09
- [CONCURRENCY_IDEMPOTENCY §19](../06-api-performance/CONCURRENCY_IDEMPOTENCY/s19-20-handoff-traceability.md#19-handoff-obligations) HO-31
- [PRODUCTION_DATA_SAFETY](../00-governance/PRODUCTION_DATA_SAFETY.md)
- [DIR-083](../00-governance/DECISION_LOG.md#dir-083-dir-084-obs-033-and-tech-040--og-3-decisions-appr-012appr-015-run-pc-5-and-p11) OE-13, OE-14
- Architecture challenge — the sequence 16a of the [P11 gate record](evidence/P11_QUALITY_GATE.md#whole-system-architecture-challenge-sp-98), their assertions carried into this Task's acceptance criteria and tests
- Coverage — the [FEATURE_COVERAGE_MATRIX](FEATURE_COVERAGE_MATRIX.md) entries mapped to this Task (7): HO-31; INF-01; INF-07–INF-08; GLC-19; GLC-24; PRQ-02

**EXPECTED MODULES / FILE AREAS:**

- no code; the operator's record outside the repository, summarized in COMPLETION EVIDENCE; a defect found in the definition or the runbook goes back to TASK-072 through the executor feedback loop ([AGENT_OPERATING_MODEL](../00-governance/AGENT_OPERATING_MODEL.md#executor-feedback-loop)), never patched on the host

**BUSINESS RULES:**

- N/A — no business rule; staging runs the release on synthetic data only

**ARCHITECTURE RULES:**

- staging is ephemeral, isolated, resource-capped and synthetic, and is removed after the release (DIR-079 CB-04; INF-07)
- every step acts on MULTIPLECORP's own staging project; production and the second application keep serving (RBK-06); a code rollback is not data recovery (RL-04)

**SECURITY / PERMISSION REQUIREMENTS:**

- synthetic data and synthetic secrets only — never production's data, backups or keys (INFRASTRUCTURE §3; PRODUCTION_DATA_SAFETY); staging's name kept outside the repository (OPI-30)
- the CSP report endpoint exists on staging only (WS-08; EN-03); the operator alone holds access to the VPS, the panel and staging's data — the executor's browser use of the staging application under DIR-152 excepted (INF-01)

**COMPANY SCOPE AND FIELD PROJECTION:**

- N/A — the synthetic group only; staging enforces the same scope and projection as production, which the suites of TASK-069 prove — this Task adds no path

**CONCURRENCY / IDEMPOTENCY:**

- N/A — no command or lock is added; the rehearsal exercises HO-31's one-release validity on staging as TASK-072 built it

**AUDIT:**

- N/A — no business action on real data; staging's synthetic audit and security events go with the stack, and the operator's record is the evidence (TEST_STRATEGY §16)

**DATABASE IMPACT ASSESSMENT:**

- Schema change: NONE — no repository change; production data untouched except through the approved path
- Migration required: NO
- Existing data transformation: NONE
- Direct production DB access: FORBIDDEN
- Data-loss risk: NONE KNOWN

**MODULARITY / EXTENSIBILITY:**

- Module boundary affected: none — no code
- Stable core kept provider-neutral: YES — no provider feature is relied on (INF-08)
- External/vendor-specific code isolated: N/A — no code
- Replaceable adapter/contract required: NO
- Provider lock-in risk: NONE — every provider feature able to act on the host is confirmed off or accepted with its reach recorded (GLC-24)
- Future extension impact: LOW
- Speculative abstraction avoided: YES — the same definition as production, no staging-only tooling

**AUTH IMPACT:**

- Authentication change: NONE
- Authentication implementation: N/A — no code; the profile stays LARAVEL_NATIVE ([EXECUTION_CONTEXT](EXECUTION_CONTEXT.md))
- Auth profile: N/A — not touched; staging's accounts are synthetic
- Google sign-in: N/A — off on staging until TASK-082's staging client exists (INFRASTRUCTURE §4.3)
- Google registration behavior: N/A — not touched
- Google credentials owner action required: NO
- Authorization change: NONE
- Provider/library-specific leakage into domain: NO

**COST IMPACT:**

- New recurring cost: NONE
- Paid third-party service: NO
- Free/open-source alternative: N/A — nothing paid is considered; staging runs on the existing VPS (DIR-079 CB-04)
- Estimated additional monthly production cost: 0
- Owner approval required: NO

**MCP SESSION PROFILE:**

- Required MCP servers: none — [TOOLCHAIN](../00-governance/TOOLCHAIN.md#mcp-servers) records none installed
- MCP servers that should remain OFF: every server not required
- Native CLI/package preferred over MCP: YES — the framework's and package managers' own commands
- Post-Task deactivation/cleanup: none

**TOOL REQUIREMENTS:**

- Context7: N/A — the operator follows TASK-072's definition and runbook, whose versions that Task verified
- Graphify: N/A — no code
- Browser E2E: N/A — no journey is added; the page-before-deployment case is checked in a supported browser on staging (HO-31)
- Other: the operator's access to the VPS and the panel (OPI-26); TASK-072's definition, seed and runbook; a TLS and header check run against the staging host
- Missing safe tool behavior: N/A — no agent installs anything; the operator installs only what TASK-072's definition names, and a paid tier STOPS for the Owner (COST_POLICY §4C.2)

**GRAPHIFY / IMPACT ANALYSIS:**

- Graph freshness: N/A — no code
- Pre-change questions: which of the second application's windows and loads the rehearsal must avoid (OPI-27); which provider features TASK-071 recorded as active (OPI-29)
- Expected affected areas: the staging stack only; nothing of production or the second application

**CONTEXT7:**

- Topics to verify: N/A — no library is configured beyond TASK-072's definition
- Version-sensitive assumptions: none — staging runs the release's tagged commit as built

**UI / UX REQUIREMENTS:**

- Follow global design rules: N/A — no page is built or changed; staging serves the release as built
- Indonesian default: N/A — no page is built or changed
- English support: N/A — no page is built or changed
- Plain-language Indonesian: N/A — no page is built or changed
- Language switch impact: NONE
- Mobile-first: N/A — no page is built or changed
- Responsive: N/A — no page is built or changed
- Adaptive: N/A — no page is built or changed
- Visual breathing room: N/A — no page is built or changed
- Comfortable density: N/A — no page is built or changed
- shadcn/ui reuse: N/A — no page is built or changed
- Design reference: N/A — no page is built or changed
- Primary action: N/A — no page is built or changed
- Secondary actions: N/A — no page is built or changed
- Destructive actions: N/A — no page; the stack's removal deletes synthetic data only
- Redundancy constraints: N/A — no page is built or changed
- Loading state: N/A — no page is built or changed
- Empty state: N/A — no page is built or changed
- Error state: N/A — no page; a failed rehearsal step stops for the operator's decision (RBK-04)

**ROUTE IMPACT:**

- none — staging serves the release's routes as built

**INTERACTION CONTRACTS:**

- N/A — no interaction is built or changed

**NAVIGATION CONTRACT:**

- Parent: N/A — no page
- Entry: N/A — no page
- Back action: N/A — no page
- Cancel: N/A — no page
- Success destination: N/A — no page
- Error behavior: N/A — no page
- State preservation: N/A — no page
- Mobile behavior: N/A — no page

**ACCEPTANCE CRITERIA:**

1. The staging stack runs from TASK-072's definition with synthetic data only, resource-capped below both production applications' headroom, and is removed after the release's staging work (DIR-079 CB-04; PRQ-02).
2. The record shows MULTIPLECORP's own containers, PostgreSQL instance, Valkey, storage, secrets, backup directory and deployment project, with PostgreSQL and Valkey unreachable from anything but MULTIPLECORP's containers (GLC-19; INF-07; H9-09).
3. The release's deployment and its code rollback are rehearsed on staging by the runbook — the migration, the worker restart, the interrupted-migration case and its recovery, the mixed-version checks — and each step's duration is recorded (REL-03; RBK-01; RBK-05).
4. Throughout, the second application keeps serving and nothing of it is stopped, reloaded, read or changed; the shared host proxy changes only by its tested reload (INF-07; RBK-06; architecture challenge 16a).
5. The TLS and HSTS checks pass on the staging host (SM-08; WS-06).
6. Every provider-side feature is recorded with its state, and every feature able to act on the host or its data is confirmed off, or its reach recorded and accepted by the Owner with the client (GLC-24; INF-08).
7. No agent held any access to the VPS, the panel or staging's data during the Task — the executor's browser use of the staging application under DIR-152 excepted (INF-01).

**TEST REQUIREMENTS:**

- Lint: N/A — no code in this Task
- Typecheck: N/A — no code in this Task
- Unit: N/A — no code in this Task
- Feature: N/A — no route or command in this Task; the release's smoke checks run on staging by the runbook (REL-11)
- Integration: N/A — no code; the deployment and rollback rehearsal on the staging stack stands in its place (REL-03)
- Authorization: N/A — no route; GLC-19's isolation checks of the stores and the network instead
- Route integrity: N/A — no route added or changed
- Interaction: N/A — no INT- contract in this Task
- Browser E2E: N/A — no journey; the page-before-deployment case checked in a supported browser (HO-31)
- Localization/language switch: N/A — no user-facing copy in this Task
- Visual breathing room/density: N/A — no page in this Task
- Responsive: N/A — no page in this Task
- Accessibility: N/A — no page in this Task
- Production build: N/A — the release's build is CI's TL-13; staging runs its tagged commit
- Security: SM-08's TLS and HSTS on the staging host (TL-14); H9-09's private stores
- Performance: N/A — the measurements are TASK-079's; REL-03's step durations are recorded here
- Migration: TL-16's staging half — the release's migrations on staging with the interrupted-migration case and its recovery (REL-03; RBK-05)
- Other: GLC-24's confirmation, each provider feature with its state and, where one stays on, the Owner's and the client's recorded acceptance

**TEST CHECKLIST:**

- [ ] Lint — N/A: no code in this Task
- [ ] Typecheck — N/A: no code in this Task
- [ ] Relevant automated tests — N/A: no code; the operator's record of the stack, the isolation checks, the rehearsal with its step durations and the removal stands in their place
- [ ] Authorization — the stores reachable only from MULTIPLECORP's containers; no agent access to the VPS, the panel or staging's data, the executor's browser use of the staging application under DIR-152 excepted (INF-01; H9-09)
- [ ] Route integrity — N/A: no route added or changed
- [ ] Interaction behavior — N/A: no interaction built or changed
- [ ] Browser E2E if required — N/A: no journey; the page-before-deployment case recorded from the operator's browser
- [ ] Responsive/adaptive if required — N/A: no page
- [ ] Visual breathing room/density if UI — N/A: no page
- [ ] Production build — N/A: staging runs the release's tagged commit as CI built it
- [ ] Security checks if required — SM-08's TLS and HSTS on the staging host recorded
- [ ] Database safety review — synthetic data only, no production data, backup or key on staging; nothing of the second application read or changed
- [ ] Final diff review — no repository change beyond this record's summary; a definition defect sent back to TASK-072

**COMPLETION EVIDENCE:**

- Test outputs: the operator's record — the stack's start with its caps, each GLC-19 isolation check, REL-03's steps with their durations and the RBK-01 rollback, the second application's health through each step, SM-08's result, each provider feature's state, the removal — in [TEST_STRATEGY §16](../08-testing/TEST_STRATEGY.md#16-evidence)'s form without secrets; only recorded evidence passes (DIR-083 OE-14)
- Build result: N/A — no build in this Task; the tagged commit staged is named in the record
- Route evidence: N/A — no route added or changed
- Interaction evidence: N/A — no INT- contract in this Task
- Browser evidence: N/A — no journey; the page-before-deployment check is part of the record
- Localization evidence: N/A — no page in this Task
- Cost evidence/exception if applicable: ADDITIONAL RECURRING COST CHANGE: NONE (DOD-20) — staging on the existing VPS
- Files changed: none in the application; this file's evidence summary only
- Commit SHA: the commit that records the summary, under the Owner's identity, with no AI attribution
- Notes: each non-applicable item with its reason (DOD-03); GLC-19 completed for the backup and restore drill by TASK-081's record; the DONE update of TASK_PLAN, this file and CURRENT_HANDOFF (AICWDF §22.3), made on the operator's record and never on an agent's claim (TASK_PLAN §2)

**OPERATOR RECORD:**

The operator's work, recorded from the Owner's evidence only, without a secret, host name, address or path (TEST_STRATEGY §16).

*2026-11-22 — staging's first deployment and its findings.* The operator deployed staging through Coolify v4.7.6 from `main` at `7104790`: `/kesehatan` answered OK, and PostgreSQL, Valkey, the migration and the application ran. `php artisan ops:smoke` passed its database, queue, renditions and disk lines. The four daily scheduler lines had no success yet, as on any stack younger than a day, and the backups were NOT CHECKED until TASK-074's tooling runs there (TASK-081), so it exited 1. Three findings came back to TASK-072's definition through the executor feedback loop ([AGENT_OPERATING_MODEL](../00-governance/AGENT_OPERATING_MODEL.md#executor-feedback-loop)), each traced in Coolify's own source at its tag `v4.7.6`:

| Finding | Its cause in Coolify v4.7.6 | The fix in the definition | State |
| --- | --- | --- | --- |
| (a) Coolify's resource network on `db` and `cache`; the operator's manual disconnection is undone by the next deployment | The application parser attaches every service to every network of the file and to the resource's own network, which `coolify-proxy` joins (`bootstrap/helpers/parsers.php`); only a service with `network_mode` is left alone | PostgreSQL, Valkey and php-fpm listen only on their address on `internal` — `db.internal`, `cache.internal`, `app.internal` — and refuse a connection from any other network; the processes connect by those names (H9-09). TL-05 proved it with Coolify's attachment and variables reproduced, until DIR-137 | No other container can connect to them: FIXED. The attachment stays, so `db` and `cache` keep a route out through the resource's network, against [COOLIFY_DEPLOYMENT §3](../09-operations/COOLIFY_DEPLOYMENT.md#3-isolation-of-the-two-applications-inf-07)'s "no outbound route": **RESOLVED IN THE DEFINITION** by the Owner's decision of 2026-11-27 below, to be shown on staging |
| (b) `DB_SUPERUSER`, `DB_SUPERUSER_PASSWORD`, `DB_MIGRATION_USERNAME`, `DB_MIGRATION_PASSWORD`, `DB_ADMIN_USERNAME` and `DB_ADMIN_PASSWORD` in the `app` container | The deployment job gives every service `env_file: .env`, which holds every variable of the resource (`app/Jobs/ApplicationDeploymentJob.php`; upstream issue #7655, open and on hold, with #8219 its duplicate). A variable therefore reaches every container whatever the file declares, and an entrypoint's `unset` would leave it in `docker inspect` | The six are no resource variables. They are files in the operator's credentials directory, mounted read-only into `db`, `db-roles` and `migrate` alone and read there by Docker's `_FILE` convention, so they are in no container's configuration. TL-05 proved that no container's `docker inspect` holds their passwords, with every variable given to every service as Coolify gives it, until DIR-137 | FIXED in the definition; the operator's steps below |
| (c) The roles script of `db-roles` and the Nginx site template not found, patched on the host | A relative bind mount resolves against Coolify's resource directory, not the compose file's, and `../` leaves that directory | Both are built into their images (`docker/postgres/Dockerfile.roles`, `docker/nginx/Dockerfile.production`). Nothing is mounted from the repository, and *Preserve repository during deployment* is no longer needed | FIXED |

Found while proving these fixes, on a slow first start: `db`'s health check went through the local socket, so the image's first initialization, whose temporary server listens there alone, already counted as up, and `db-roles` could connect before PostgreSQL listened on TCP. The check now asks `db.internal` itself, with a start period for that initialization.

*2026-11-27 — the Owner's decision: Raw Compose Deployment (option 2; [DIR-137](../00-governance/DECISION_LOG.md#dir-137--the-owners-decision-on-task-078s-open-item-raw-compose-deployment-2026-11-27)).* Coolify v4.7.6 then writes the compose file as it is: it adds no variable to a service, attaches no network and writes no routing label (it appends its own `coolify.*` markers). Docker Compose's own semantics hold and the approved isolation is restored whole — `db` and `cache` on `internal` alone, a network with no route out, and the runtime's secrets only in the services whose `environment:` names them. The definition changes minimally ([deploy/coolify/compose.yml](../../deploy/coolify/compose.yml)): `edge` is the resource's own network, which Coolify creates and joins its proxy to, named by COOLIFY_RESOURCE_UUID, with `web` alone on it; `web` carries the proxy's routing and certificate labels, the domain from `MULTIPLECORP_HOST`, every name carrying the environment so that nothing meets another application's router. TL-05 starts the file as a Raw Compose Deployment — no override — and checks each service's networks, that `internal` has no route out, that no container's configuration holds a runtime secret its service does not name, and the labels. The file names no Compose project: Coolify starts the stack without `--project-name`, so the resource's UUID names it and the staging and production resources never share a project; the move from the parsed deployment may start new named volumes, which the diagnostic lists before anything is deployed. Kept: the credentials as files, the listener bindings as a second control, the images and the limits. Not provable in the repository, and open until staging shows it: the installed proxy's entrypoint and certificate-resolver names, the plain-HTTP redirect and the certificate (SM-08; WS-06). Upstream, #7655 on the variables is open and on hold and #12187 is closed; the decision depends on neither.

*2026-11-28 — step 1 done: the read-only diagnostic of staging.* The operator ran the Owner's read-only diagnostic (its script's SHA-256 checked on both machines; no error; sanitized output). Recorded from the Owner's evidence, without a secret, host name, address, identifier or path:

- **The proxy:** Traefik v3.7 under Coolify v4.7.6, Docker 29.9.3, Docker Compose 5.7.1. Entrypoints `http` (80) and `https` (443); certificate resolver `letsencrypt` over the ACME HTTP challenge on `http`; the Docker provider on with `exposedByDefault=false`. The proxy is attached to staging's resource network, two networks in all. The definition's labels use exactly these names.
- **WS-06 / SM-08 not met:** a plain-HTTP request answered `302` to the same host and path on HTTPS — both through the public name, which passes Cloudflare, and straight at the origin's proxy, which does not. The required answer is `301` or `308`. Cloudflare is not assumed the only cause: the definition's redirect middleware is permanent (`redirectscheme.permanent=true`) and the answer is shown again on staging after the redeployment, at both paths.
- **WS-08:** no enforced `Content-Security-Policy` header; the report-only header is present with a nonce and `frame-ancestors 'none'`; `APP_ENV=staging`, `CSP_REPORT_ONLY=true`; zero violation reports recorded — which is not evidence that enforcement is ready. The stage stays report-only; nothing in this change moves it.
- **The earlier labels:** `traefik.enable`, the resource network as the proxy's network, a redirect middleware to HTTPS, the HTTP router with a noindex and the redirect middleware, the HTTPS router with a compression and the noindex middleware, TLS with the `letsencrypt` resolver, port 8080 on both services, the application's host in both rules. Two labels were outside the diagnostic's allowlist and are not taken as absent. The definition keeps the noindex and the compression, so staging stays out of search indexes and responses stay compressed.
- **The networks:** `web` on the resource, `edge` and `internal`; `app`, both workers, the scheduler, `migrate` and `public` on the resource, `egress` and `internal`; `db-roles`, `db` and `cache` on the resource and `internal` — still on the resource network the proxy shares, which the Raw Compose definition ends. The resource network is a bridge, not internal, with eight containers and the proxy on it. The persistent volumes are `cache-data`, `db-data`, `public` and `storage`: the redeployment must leave all four as they are, checked before and after (step 3).
- **The host patches:** the Nginx site template and the roles script on the host each equal the repository's file at `7104790`, each in a directory of one entry, and no container of MULTIPLECORP mounts either. They are not deleted before step 3's check of every dependency and the removal criterion.

*2026-11-28 — step 2 done: the credentials directory checked.* The operator ran a read-only listing of staging's credentials directory (owner, group, mode and size of each entry; no content read), the Owner's evidence sanitized: the directory and `superuser/`, `admin/` and `migration/` are present; the directory, `superuser/` and `admin/` are root's with mode `0700`, `migration/` uid 82's with `0500`; each of the six files — `username` and `password` in each — is present, non-empty and `0400`, root's in `superuser/` and `admin/`, uid 82's in `migration/`. This is the structure and the permissions COOLIFY_DEPLOYMENT §5 requires, and it is all it shows: it says nothing of the logins' validity, which `db-roles` and `migrate` prove at the deployment. No permission, owner or credential is changed or rotated on this evidence.

*2026-11-29 — step 3 done: the resource's settings, and a backup before the deployment.* Operator-reported evidence, received from the Owner on 2026-11-29 and recorded as reported, sanitized, without a secret, host name, address, identifier or path; nothing in it was repeated or reached by an agent:

- **Coolify's connection to the server:** its internal SSH connectivity restored; Coolify's connection and Docker validation PASS. External root SSH stays prohibited.
- **The resource's settings** ([COOLIFY_DEPLOYMENT §5](../09-operations/COOLIFY_DEPLOYMENT.md#5-staging)): *Raw Compose Deployment* on; *Connect to predefined network* off; automatic deployment off; Coolify's domain mapping for `web` removed; `MULTIPLECORP_CREDENTIALS_DIR` set; `MULTIPLECORP_HOST` verified; none of the six database variables — `DB_SUPERUSER`, `DB_SUPERUSER_PASSWORD`, `DB_MIGRATION_USERNAME`, `DB_MIGRATION_PASSWORD`, `DB_ADMIN_USERNAME`, `DB_ADMIN_PASSWORD` — present.
- **The volumes:** the four persistent volumes — `cache-data`, `db-data`, `public` and `storage` — verified, and isolated from any other application's; they are checked again after step 4's deployment.
- **The host patches:** both matched the repository's files; every dependency check passed; both moved to a recoverable private backup, off the paths they occupied. No Docker or proxy restart was needed.
- **The backup before the deployment:** staging's existing `APP_KEY` checked consistent and its key-register entry recorded privately; a backup of the database and the application files VERIFIED, every checksum verified, its cleanup OK, the disk at 4 % used; completed at 13:34 WIB. The restore drill and the off-server copy were **NOT RUN** — TASK-081's, never taken from this backup (GLC-19).

*2026-11-29 — step 4 done: the release candidate deployed, §5's checks PASS.* Operator-reported evidence, received from the Owner on 2026-11-29 and recorded as reported, sanitized, without a secret, host name, address, identifier or path; nothing in it was repeated or reached by an agent. `main`'s CI on the deployed commit, run 46247154145, PASS:

- **The deployment:** the Raw Compose Deployment of `main` at `4b4ae772` SUCCESS in 7 min 40 s, the deployed commit verified exact; the seven long-running services running and the four with a configured health check healthy; `db-roles`, `migrate` and `public` exited 0; the four persistent volumes preserved; ARJ, BTN and CKP already present, so no seed ran. No migration was pending — none was added between staging's earlier deployments — `7104790` on 2026-11-22, and `5a44a817` as step 3's backup generation names it — and `4b4ae772` —, so `migrate` applied none.
- **The credentials** (INFRASTRUCTURE §4.4): the six configuration checks (`docker inspect`) and the four runtime environment checks (`env`) PASS; no former elevated database password in any inspected runtime value.
- **The networks** (H9-09): PostgreSQL and Valkey on `internal` alone, `internal` flagged internal; the resource's own network holds `web` and the proxy only; from it the positive control reached `web`, and all nine attempts at `db`, `cache` and php-fpm — by name, alias and address — were BLOCKED.
- **HTTP and TLS** (WS-06; SM-08's redirect): plain HTTP answered `301` through the public name and at the origin's proxy alike; `/kesehatan` over HTTPS answered `200` at both; the certificate verified (result 0); `X-Robots-Tag: noindex, nofollow`. Step 1's `302` is resolved.
- **The maintenance path and the smoke** (REL-09–REL-11): the maintenance mode entered, the queue drained and the maintenance released, each successfully; the final `ops:smoke` 13 PASS and no FAIL — database connections 1 of 100, no pending job, no failed job in the preceding 24 hours, the scheduler 6 of 6. The backups NOT CHECKED by the smoke until TASK-074's tooling runs on staging; step 3's backup before the deployment VERIFIED independently; the restore drill and the off-server copy NOT RUN (TASK-081).
- **The shared host:** memory and disk headroom ample after the deployment (about 14 GiB of memory available, 95 % of the disk free); no memory or cost added; the shared Coolify and proxy healthy; no global configuration changed.
- **The second application:** the coordination with its team confirmed; its existing databases healthy as reported; its staging and production applications not yet deployed, so no application smoke applies to it (NOT APPLICABLE), and no deployment of it reported. REL-03 may proceed in a coordinated window, its workload's availability reconfirmed before each disruptive step.

*2026-11-30 — the predeploy backup before step 5* ([DIR-153](../00-governance/DECISION_LOG.md#dir-153--the-owners-confirmation-of-the-ci-records-the-return-target-and-the-consolidated-batch-2026-12-01)). Operator-reported, received from the Owner on 2026-12-01 and recorded as reported, sanitized; nothing in it reached by an agent: generation `20261130T144102Z-4b4ae7720693` of `4b4ae772`, `backup:run` and `backup:status` exit 0, every checksum VERIFIED, the older generation kept and none removed, the relations owned by the non-superuser backup login, no container unhealthy, the gate PASS, the window and its lock coordinated with the second application's team and released. The `APP_KEY` pairing PASS against the key register's entry, saved again by the operator on 2026-11-30 — the provenance of the copy recorded on 2026-11-29 not established. The off-server copy and the restore drill NOT RUN (TASK-081). Supporting evidence for steps 5 and 6, not REL-03's completion.

*REL-03 — what step 4 gives, and what remains* (criterion 3), the executor's reading of the record and the repository:

- **Credited from step 4:** the release deployed by the production steps — maintenance, drain, the deployment with `migrate` and the workers' and scheduler's restart with the release, the verification, the release of the maintenance —, the deployment's duration 7 min 40 s. The maintenance's, the drain's and the verification's own durations were not recorded; the rollback and the return below measure each. The migration step ran with no pending migration: the duration of a migration that changes the schema is measured at the interrupted-migration case.
- **The rollback target and its compatibility** (RBK-01): `807e66e3`, PR #108's merge, `main` before `4b4ae772`. Its deployment definition — `deploy/coolify/compose.yml`, the Dockerfiles, the Nginx template, the roles script and `production.env.example` — is identical to `4b4ae772`'s, so it runs under step 3's Raw Compose settings as they are; no migration differs, so the schema is the one it was built for and no down migration exists to run; its job payload support (`app/Support/Jobs`) is identical; its application code differs only in `resources/js/Pages/Reporting/Cari.tsx`, so the asset version differs and the page checks are real. `7104790` and `5a44a817`, staging's earlier deployments, are no valid target: their definitions predate the credentials as files, the templates built into their images and Raw Compose, and would need the deleted variables or the removed host patches, or route nothing under Raw Compose. The repository shows the compatibility; the rehearsal proves it on the host, by a build from the commit itself in Coolify, never a stored image.
- **RBK-05 not reproducible on the stack as it stands:** with no pending migration, stopping `migrate` interrupts no migration. One needs an empty database — the stack removed with its volumes and started again from the definition, as CB-04 and this Task's removal foresee — or a release that adds a migration, of which none exists. Removing the volumes deletes synthetic data only, but the Owner's holds of 2026-11-29 forbid a destructive volume or database operation without the Owner's explicit approval: step 7 below waits on it.
- **The removal's timing** (criterion 1; CB-04; STAGING_LAYER3_RUNBOOK §3): never while a later validation still needs the stack — E6, E7 and E8 (TASK-104), TASK-079–TASK-082 and TASK-086. Step 7's removal with its volumes and the start again from the same definition shows this Task's removal and RBK-05 at once, the model "each later staging Task starts it again"; the final teardown follows the release decision, its synthetic data discarded.

**The operator's steps** are the Owner's, given one at a time with sanitized output, in this order:

1. A read-only diagnostic of the proxy's facts, the staging labels, networks and volumes, the redirect and the content security policy header — **done on 2026-11-28**, recorded above.
2. The credentials directory of the former steps, unchanged — **checked on 2026-11-28**, recorded above ([COOLIFY_DEPLOYMENT §5](../09-operations/COOLIFY_DEPLOYMENT.md#5-staging)).
3. In the resource: *Raw Compose Deployment* on, no domain entered for `web`, `MULTIPLECORP_CREDENTIALS_DIR` set, the six variables deleted, the host patches removed — **done on 2026-11-29**, with a verified backup before the deployment, recorded above.
4. The deployment of the merge commit of this change and §5's checks after a deployment, with the proxy's redirect and certificate — the release candidate `main` at `4b4ae772`, PR #109's merge of 2026-11-29, which carries this change (DIR-151) — **done on 2026-11-29, PASS**, recorded above.
5. REL-03's code rollback (RBK-01) to `807e66e3` in a maintenance window, the queue drained by the newer workers first, a page of `4b4ae772` loaded before it reloaded or its command refused; each step's duration.
6. The return to `453f4e36` — PR #110's merge, a fixed commit whatever `main` later holds, in place of `4b4ae772` by [DIR-153](../00-governance/DECISION_LOG.md#dir-153--the-owners-confirmation-of-the-ci-records-the-return-target-and-the-consolidated-batch-2026-12-01), its deployment definition, migrations and job payload support identical to both — with HO-31's checks — an export queued under `807e66e3` worked by `453f4e36`'s workers, and a page loaded under `807e66e3` posting a command afterwards, committed once —, each step's duration, and §5's checks after the deployment.
7. With the Owner's explicit approval only: RBK-05 on an empty database — the stack removed with its volumes, synthetic data only, and started again from the release then deployed — its final target confirmed by the Owner with RBK-05's destructive authorization, not set by step 6's return target (DIR-153); `migrate` stopped while it runs the migrations; the deployment run again, its recovery and the full migration's duration recorded; §5's checks; then the seed.
8. S-04: `scripts/staging/security-cases.sh`'s SM-08 lines from the operator's machine — the redirect, HSTS at `max-age=300`, the TLS floor, the headers, the cookie flags, debug off, the minimal health check. Its enforced-CSP line waits on WS-08's report-only stage and the Owner's decision to enforce, once the pages have been exercised with no violation report; until then it is recorded as that stage, not as passed.
9. GLC-19's remainder — MULTIPLECORP's own backup directory and deployment project, its own firewall rules only, none changed — and GLC-24 — the provider's built-in AI agent confirmed disabled, or its reach recorded and accepted by the Owner with the client, as the weekly provider backup's (OPI-29; DIR-130); the backup and restore drill of GLC-19 stay TASK-081's.

**SAFE NEXT TASK:**

- TASK-079 — when its other dependencies are DONE and its READY gate holds

**DO NOT DO:**

- add to V1 — a capability, page, route, field, integration, document type, report or paid service — or drop, defer or narrow a V1_REQUIRED requirement; a Task that would need either raises an Owner question and waits ([DIR-083](../00-governance/DECISION_LOG.md#dir-083-dir-084-obs-033-and-tech-040--og-3-decisions-appr-012appr-015-run-pc-5-and-p11) OE-20)
- let an agent access the VPS, production, its data or a credential, or put a secret, real data, a host detail or production configuration in the repository ([INFRASTRUCTURE](../09-operations/INFRASTRUCTURE.md) INF-01, INF-05; SECURITY SX-01, SX-04, SX-06; [PRODUCTION_DATA_SAFETY](../00-governance/PRODUCTION_DATA_SAFETY.md))
- add AI, model or tool attribution to a commit — the Owner's configured identity only ([AGENTS.md](../../AGENTS.md#git-commit-attribution); DIR-022)
- start before the Owner's execution authorization at OG-4, or mark DONE without the required tests passing and the completion evidence ([TASK_PLAN](TASK_PLAN.md#2-rules-of-the-plan); [DEFINITION_OF_DONE](../08-testing/DEFINITION_OF_DONE.md#2-the-checklist))
- weaken, skip or delete a valid test to obtain a green run, or adopt a paid tier without the Owner's COST_POLICY decision (DOD-05; [COST_POLICY](../00-governance/COST_POLICY.md))
- let an agent run a step of this Task or reach the VPS, the panel or staging's data — the operator alone; the executor's browser use of the staging application under DIR-152 excepted (INF-01)
- load production data, a production backup or a production secret into staging (INFRASTRUCTURE §3; PRODUCTION_DATA_SAFETY)
- stop, reload, read or change the second application, or run staging inside its windows or beyond its caps (INF-07; OPI-27)
- rely on a provider feature, or leave one able to act on the host on without the Owner's and the client's recorded acceptance (INF-08; GLC-24)
