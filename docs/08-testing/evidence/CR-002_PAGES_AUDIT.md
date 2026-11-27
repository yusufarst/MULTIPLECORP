# CR-002 — the pages of TASK-101, TASK-102 and TASK-103 on the redesigned patterns

Status: RECORD | Updated: 2026-11-28 | Owner: Planning

The record of [TASK-101](../../11-tasks/TASK-101.md), [TASK-102](../../11-tasks/TASK-102.md) and [TASK-103](../../11-tasks/TASK-103.md): what the redesign changes on the pages outside the four pilot areas, found by a source audit, and what it leaves. The approved packages ([APPR-044–APPR-052](../../00-governance/DECISION_LOG.md#approval-register)) change a page by its shared parts — the tokens and the skeleton ([TASK-098](../../11-tasks/TASK-098.md)), the *Menu* ([TASK-099](../../11-tasks/TASK-099.md)), the list pattern ([TASK-100](../../11-tasks/TASK-100.md)) — and by the exact pages D-5 and D-6 name (PG-010, PG-011, PG-018, PG-019, all in TASK-100); the pages below carry them through those parts.

## What the audit read

Source files that draw a record list through the shared `DataList` or `DataTable`: 25.

### TASK-101

| Page file | Deferred groups | Region loading (K-5) | Spinner outside a button | Plain table |
| --- | --- | --- | --- | --- |
| `FIN/BankStatement.tsx` | — | — | — | — |
| `FIN/CustomerCredit.tsx` | — | — | — | — |
| `FIN/Deductions.tsx` | — | — | — | — |
| `FIN/Invoice.tsx` | — | — | — | — |
| `FIN/InvoiceComposer.tsx` | — | — | — | — |
| `FIN/Invoices.tsx` | — | — | — | — |
| `FIN/OtherCash.tsx` | — | — | — | — |
| `FIN/Payments.tsx` | — | — | — | — |
| `FIN/Receivables.tsx` | — | — | — | — |
| `FIN/RecordPayment.tsx` | — | — | — | — |
| `PRJ/ProjectForm.tsx` | — | — | — | — |
| `PRJ/Quotation.tsx` | — | — | — | — |
| `PRJ/Quotations.tsx` | — | — | — | — |

### TASK-102

| Page file | Deferred groups | Region loading (K-5) | Spinner outside a button | Plain table |
| --- | --- | --- | --- | --- |
| `FUL/ClientReturn.tsx` | — | — | — | — |
| `FUL/Deliveries.tsx` | — | — | — | — |
| `FUL/DirectShipment.tsx` | — | — | — | — |
| `FUL/RecordDelivery.tsx` | — | — | — | — |
| `FUL/ServiceHandover.tsx` | — | — | — | — |
| `INV/Adjustments.tsx` | — | yes | — | — |
| `INV/Discrepancies.tsx` | — | — | — | — |
| `INV/DispatchGoods.tsx` | — | — | — | — |
| `INV/DispatchWorklist.tsx` | 1 | yes | — | — |
| `INV/Locations.tsx` | — | — | — | — |
| `INV/ReceiveGoods.tsx` | — | — | — | — |
| `INV/ReceivingWorklist.tsx` | 1 | yes | — | — |
| `INV/Reservations.tsx` | — | — | — | — |
| `INV/StockCounts.tsx` | — | yes | — | — |
| `INV/StockHistory.tsx` | — | yes | — | — |
| `INV/SupplierReturns.tsx` | — | — | — | — |
| `PUR/Purchase.tsx` | — | — | — | — |
| `PUR/Purchases.tsx` | — | — | — | — |
| `PUR/RecordPurchase.tsx` | — | — | — | — |

### TASK-103

| Page file | Deferred groups | Region loading (K-5) | Spinner outside a button | Plain table |
| --- | --- | --- | --- | --- |
| `ADM/AdministrativeDocuments.tsx` | — | — | — | — |
| `CAT/Products.tsx` | — | — | — | — |
| `DOC/Document.tsx` | — | — | — | — |
| `DOC/Documents.tsx` | — | — | — | — |
| `DOC/Evidence.tsx` | — | — | — | — |
| `IAM/OwnAccount.tsx` | — | — | — | — |
| `IAM/UsersAndAccess.tsx` | — | — | — | yes |
| `IMPORT/OpeningImport.tsx` | — | — | — | — |
| `OPS/ActivityHistory.tsx` | — | — | — | — |
| `OPS/CorrectionCases.tsx` | — | — | — | — |
| `OPS/SecurityLog.tsx` | — | — | — | — |
| `OPS/Tinjauan.tsx` | 1 | yes | — | yes |
| `ORG/Companies.tsx` | — | — | — | — |
| `ORG/Tax.tsx` | — | — | — | — |
| `PRJ/Completion.tsx` | — | — | — | — |
| `PTY/Clients.tsx` | — | — | — | — |
| `PTY/Suppliers.tsx` | — | — | — | — |
| `Reporting/Cari.tsx` | — | yes | — | — |
| `Reporting/EksporSaya.tsx` | — | — | — | — |
| `Reporting/Laporan.tsx` | — | — | — | — |
| `Reporting/LaporanGabungan.tsx` | — | — | — | — |
| `Reporting/Pekerjaan.tsx` | — | — | — | — |
| `Settings/Numbering.tsx` | — | — | — | yes |

Method: each page file is read for its deferred groups, its region loading (a skeleton after 300 ms, announced once), a spinner outside a button (K-5 keeps a spinner for a busy control only) and a plain `Table` that is not a record list. Every record list goes through the shared `DataList` or `DataTable`, whose labelled rows below 768 px and table from it are TASK-100's.

## Findings and what was done

- **Cari (`Reporting/Cari.tsx`) drew a spinner for its results' region.** K-5: a region that loads is a skeleton, a busy control a spinner. The results now use `RegionLoading` — after 300 ms, announced once. Done in TASK-103.
- **Plain tables that are not record lists, kept as tables** with their own scroll region and label: the role-and-grant matrix of `IAM/UsersAndAccess.tsx`, and the two small configuration tables of `Settings/Numbering.tsx` — a matrix and a setting's few rows, not a list that grows.
- **`OPS/Tinjauan.tsx`'s conditions** are a five-column table that scrolls inside its own region on the phone: every figure whole and none hidden, but not PT-06's labelled rows. PG-008 is `[desk]` in INFORMATION_ARCHITECTURE (the Owner's desk review), so its phone contract is reading without a sideways scroll of the page (TL-11), which holds; and CJ-13's specification reads the table by its role and name and each row's *Buka Catatan* link, which a first-column row link would change — a specification this Task does not rewrite. Migrating it needs a row-link model its conditions do not have (a condition's link is optional); it is left as it is, recorded here, and judged at TASK-104's gate and the Owner's walkthrough.
- No page of these three Tasks failed its specification in the pilot's runs: the ten failures of the old specifications are all in TASK-100's areas ([the record](TASK-100_OLD_SPEC_RECONCILIATION.md)). The proof for these pages is the layers of this pull request's CI, run against the redesigned foundation.

Not done and recorded as such: the novice validation (E6, E7), the real-device and screen-reader checks and the Owner's visual verdict (E8) — [TASK-104](../../11-tasks/TASK-104.md)'s gate.
