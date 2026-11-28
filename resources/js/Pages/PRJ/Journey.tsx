// PG-011 *Perjalanan Proyek* (ROUTE-011, ROUTE-153; NAV-011; SCR-10, SCR-14; IA §5.5, §8.2; UXN-02; D-IA-09; TASK-032):
// the project as a guided journey and the hub every later step starts from. At once: the header, *Tahap proyek* with the
// current stage marked (GR-03), *Berikutnya* with the one primary action and *Hambatan*, "Posisi keuangan" with
// `finance.view` and "Rincian proyek". Then three deferred groups, each with its own loading state and error, the others
// staying (QB-02; PT-19; UXS-44): the completion predicates — the blockers and "Yang tersisa sebelum selesai" —,
// "Kesiapan dokumen" and *Riwayat*. *Tindakan Lain* holds "Ubah proyek" and "Buang Draf", whose confirmation says that
// the number is retired (IP-08; MSG-39; L-37). A part of a family the account lacks is absent (§13.7).
// APPR-042's pilot (CR-002 K-1, K-6; DIR-134 E3, E4): the journey is one card — the stage bar "Tahap n dari N" (K-6, the
// pilot only), the stage track, the next step as the one primary action and the blockers —, the next step's sentence
// shown once; the other parts are sections parted by space and rules, not cards (GF-09), in two columns from 1,200 px —
// the work on the left, the record's facts on the right; "Posisi keuangan" named once (TASK-097's defect). The derived
// part strip, which repeated the stage track, is left out (a CR-002 candidate). Every behaviour is unchanged.
import { Deferred, router, usePage } from '@inertiajs/react';
import { type ReactNode, useId, useState } from 'react';

import { ActionBar } from '@/components/action-bar';
import { CompanyTag } from '@/components/company';
import { ConfirmCommand } from '@/components/confirm-dialog';
import { CorrectionTrail } from '@/components/correction-trail';
import { OutcomeMessage } from '@/components/outcome-message';
import { type MenuAction, PageHeader } from '@/components/page-header';
import { Disclosure, FactsList, PositionBlock, StageTrack } from '@/components/record-blocks';
import { RegionEmpty, RegionLoading } from '@/components/region-state';
import { PHONE, useMediaQuery } from '@/components/shell/navigation';
import { StatusBadge } from '@/components/status-badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Code, DateText, DateTimeText, Money, Quantity } from '@/components/values';
import { type Checklist, ChecklistSection } from '@/features/adm/checklist';
import { typeName } from '@/features/doc/labels';
import { type Fulfilment, FulfilmentSection } from '@/features/prj/fulfilment';
import { type Failed, isFailed, ItemText, type Journey as JourneyShape, predicateName, StageBar, stageName } from '@/features/prj/journey';
import AppShell from '@/layouts/AppShell';
import { type TranslationKey, useTranslation } from '@/lib/i18n';
import { useCommand } from '@/lib/use-command';

type Line = { no: number; product: string; description: string; quantity: string; unit: string; mode: 'WAREHOUSE' | 'DROPSHIP' | 'SERVICE'; price?: string | null };
type Link = { id: string | null; number: string | null; title: string | null; visible: boolean; reason: string | null };
type Project = {
    id: string;
    number: string;
    title: string;
    state: 'DRAFT' | 'ACTIVE' | 'CANCELLED' | 'COMPLETED_NORMAL' | 'COMPLETED_FORCED';
    channel: 'REGULAR' | 'SIPLAH';
    deadline: string | null;
    company: { code: string; name: string };
    client: string;
    unit: string | null;
    address: { label: string | null; lines: string | null; city: string | null } | null;
    contact: { name: string; phone: string | null } | null;
    link: Link | null;
    siplah: (Record<string, string | null> & { locked: boolean }) | null;
    lines: Line[];
    recorded_at: string;
    lock_version: number;
};
type Documents = { rows: { id: string; type: string; type_name: string; state: string; number: string | null; rendition: string | null }[]; more: boolean; checklist: Checklist | null };
type History = {
    events: { kind: string; from: string | null; to: string | null; reason: string | null; by: string | null; at: string }[];
    corrects: { relation: string; type: string; id: string; reason: string | null; by: string | null; at: string }[];
    corrected_by: { relation: string; type: string; id: string; reason: string | null; by: string | null; at: string }[];
};
type Props = {
    project: Project;
    journey: JourneyShape | null;
    financial: { confirmed: string; invoiced: string } | null;
    can: { edit: boolean; discard: boolean; cancel?: boolean };
    return_href?: string | null;
    fulfilment: Fulfilment & { today: string };
    parts?: { procurement?: { purchases: { id: string; number: string; supplier: string; state: 'OPEN' | 'CLOSED' | 'CANCELLED'; date: string; remaining: { description: string; quantity: string; unit: string }[] }[]; can_create: boolean } };
    predicates?: JourneyShape | null | Failed;
    documents?: Documents | Failed;
    history?: History | Failed;
    companions?: Companion[];
    cancelled?: Cancelled | null | Failed;
};
type Companion = { kind: 'return' | 'dropship_return' | 'invoice' | 'purchase' | 'scope'; label: string; href: string };
type Cancelled = { reason: string | null; by: string | null; at: string; obligations: { kind: string; label: string; amount: string | null; quantity: string | null }[] };

const SIPLAH_TEXTS = ['external_reference', 'program_code', 'account_code', 'notes'] as const;
const SIPLAH_AMOUNTS = ['siplah_value', 'real_purchase_value', 'fee_amount', 'va_fee_amount', 'cashback_amount', 'refund_amount'] as const;

const modeName = (mode: string): TranslationKey => `projects.mode.${mode.toLowerCase()}` as TranslationKey;
const siplahName = (field: string): TranslationKey => `projects.siplah.${field}` as TranslationKey;

/** A command's success on the page its answer opened, once (IP-01). */
function PageAnswer() {
    const flash = usePage().flash as { answer?: { kind?: unknown; text?: unknown } };

    return flash.answer?.kind === 'COMMITTED' && typeof flash.answer.text === 'string' ? <OutcomeMessage answer={{ kind: 'COMMITTED', text: flash.answer.text }} /> : null;
}

/** A deferred group's failure: its own message and "Muat Ulang", the page and the other groups staying (PT-19). */
function GroupFailed({ group }: { group: string }) {
    const { t } = useTranslation();

    return (
        <div className="flex flex-wrap items-center gap-3 text-body text-text-secondary" role="status">
            {t('projects.journey.group_failed')}
            <Button variant="outline" size="sm" onClick={() => { router.reload({ only: [group] }); }}>
                {t('projects.journey.reload')}
            </Button>
        </div>
    );
}

/** A part of the record: its heading, an action beside it, parted from the one above by space and a rule — a card only for a distinct object (GF-09).
    `slot` names the whole part, its action included, as `main` named *Pengadaan* (`data-slot="procurement"`). */
function Section({ title, action, slot, children }: { title: string; action?: ReactNode; slot?: string; children: ReactNode }) {
    const id = useId();

    return (
        <section aria-labelledby={id} data-slot={slot} className="flex min-w-0 flex-col gap-3 border-t border-border pt-5">
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                <h2 id={id} className="text-heading-sm font-semibold text-text-primary">
                    {title}
                </h2>
                {action}
            </div>
            {children}
        </section>
    );
}

/** A label over its content inside the journey card: *Sekarang*, *Berikutnya*, *Hambatan*. */
function Part({ title, children }: { title: string; children: ReactNode }) {
    return (
        <div className="flex min-w-0 flex-col gap-1">
            <h3 className="text-label font-semibold text-text-tertiary">{title}</h3>
            <div className="min-w-0 text-body text-text-primary">{children}</div>
        </div>
    );
}

/** J-PRJ-04's dialog: the companion corrections for what is actually being undone, each a link to its own command (IP-19), then the reason (MSG-40). */
function CancelDialog({ project, companions, onClose }: { project: Project; companions: Companion[] | undefined; onClose: () => void }) {
    const { t } = useTranslation();
    const [reason, setReason] = useState('');
    const [held, setHeld] = useState(companions);
    const cancel = useCommand<{ alasan: string; versi: number }>(() => `/proyek/${project.id}/batalkan`, 'post');

    // An answer's redirect carries no optional prop: the list loaded when the dialog opened stays (NV-04).
    if (companions !== undefined && companions !== held) setHeld(companions);
    const shown = companions ?? held;
    const items = (
        <div className="flex flex-col gap-2" data-slot="cancel-companions">
            <p className="text-body text-text-secondary">{t('projects.cancel.companions')}</p>
            {shown === undefined ? <RegionLoading /> : shown.length === 0 ? <p className="text-body text-text-secondary">{t('projects.cancel.no_companions')}</p> : (
                <ul role="list" className="flex flex-col gap-1">
                    {shown.map((companion) => (
                        <li key={companion.href}>
                            <a href={companion.href} onClick={companion.kind === 'scope' ? onClose : undefined} className="text-body text-accent-link underline underline-offset-2">{t(`projects.cancel.companion.${companion.kind}` as TranslationKey, { nomor: companion.label })}</a>
                        </li>
                    ))}
                </ul>
            )}
            <p className="text-body text-text-secondary">{t('projects.cancel.stays')}</p>
        </div>
    );

    return (
        <ConfirmCommand
            open
            onOpenChange={(open) => { if (!open) onClose(); }}
            title={t('glossary.gl_074')}
            consequence={t('projects.cancel.consequence')}
            items={items}
            reason={{ value: reason, onChange: setReason, error: cancel.errors.alasan }}
            confirmLabel={t('glossary.gl_074')}
            destructive
            pending={cancel.pending}
            answer={cancel.answer}
            onConfirm={() => { cancel.submit({ alasan: reason, versi: project.lock_version }, onClose); }}
        />
    );
}

export default function Journey({ project, journey, financial, can, return_href: returnHref = null, fulfilment, parts, predicates, documents, history, companions, cancelled }: Props) {
    const { t } = useTranslation();
    const trackId = useId();
    const phone = useMediaQuery(PHONE);
    const [discarding, setDiscarding] = useState(false);
    const [cancelling, setCancelling] = useState(false);
    const discard = useCommand<Record<string, never>>(() => `/proyek/${project.id}/hapus-draf`, 'post');
    // The predicates group carries the whole journey with its blockers once it arrives; until then the root facts' one.
    const full = predicates !== undefined && predicates !== null && !isFailed(predicates) ? predicates : null;
    const shown = full ?? journey;
    // PG-012 from the journey (NAV-012): the completion's conditions, and a completed project's record with what a Force Complete left (BR-PRJ-04).
    const completion = `/proyek/${project.id}/penyelesaian`;
    const reachesCompletion = ['ACTIVE', 'COMPLETED_NORMAL', 'COMPLETED_FORCED'].includes(project.state);
    const nextHref = shown?.next?.href ?? (shown?.next?.key === 'projects.next.complete' ? completion : null);
    const actions: MenuAction[] = [
        ...(reachesCompletion ? [{ label: t('pages.pg_012.title'), onSelect: () => { router.visit(completion); } }] : []),
        ...(can.edit ? [{ label: t('actions.edit_project'), onSelect: () => { router.visit(`/proyek/${project.id}/ubah`); } }] : []),
        ...(returnHref !== null ? [{ label: t('pages.pg_034.title'), onSelect: () => { router.visit(returnHref); } }] : []),
        ...(can.discard ? [{ label: t('actions.discard_draft'), tone: 'danger' as const, onSelect: () => { discard.clear(); setDiscarding(true); } }] : []),
        ...(can.cancel === true ? [{ label: t('glossary.gl_074'), tone: 'danger' as const, onSelect: () => { setCancelling(true); router.reload({ only: ['companions'] }); } }] : []),
    ];
    const primary = nextHref !== null && shown?.next ? (
        // The next step's sentence may be long: the button wraps it rather than widening the page (TL-11).
        <Button variant="primary" size="lg" className="h-auto min-h-control-lg max-w-full shrink whitespace-normal py-2 text-left leading-snug" render={<a href={nextHref} />}>
            {t(shown.next.key as TranslationKey, shown.next.params)}
        </Button>
    ) : undefined;
    const stages = (shown?.stages ?? []).map((stage) => ({ key: stage.key, label: t(stageName(stage.key)), state: stage.state }));
    const blockers = full === null ? (isFailed(predicates) ? <GroupFailed group="predicates" /> : <span className="text-text-secondary">{t('states.loading')}</span>)
        : full.blockers.length === 0 ? <span className="text-text-secondary">{t('journey.no_blockers')}</span>
            : (
                <ul role="list" className="flex flex-col gap-1">
                    {full.blockers.map((item, index) => (
                        <li key={`${item.key}-${String(index)}`}><ItemText item={item} /></li>
                    ))}
                </ul>
            );
    // The stage bar says the current stage itself; *Sekarang* stays only where the bar has no place to show.
    const barShown = shown !== null && shown.current !== null && stages.length > 0;
    const track = <StageTrack label={t('journey.track')} stages={stages} />;

    return (
        <AppShell title={t('pages.pg_011.title')}>
            <div className="flex min-w-0 flex-col gap-6">
                <PageHeader
                    title={project.title}
                    back={{ label: t('pages.pg_010.title'), href: '/proyek' }}
                    crumbs={[{ label: t('pages.pg_010.title'), href: '/proyek' }]}
                    facts={
                        <>
                            <CompanyTag code={project.company.code} />
                            <Code>{project.number}</Code>
                            <StatusBadge family="project" state={project.state} size="sm" />
                            <span>{project.client}</span>
                            {project.deadline !== null && (
                                <span>
                                    {t('projects.field.deadline')}: <DateText value={project.deadline} />
                                </span>
                            )}
                        </>
                    }
                    actions={actions}
                />
                <PageAnswer />
                <div className="grid min-w-0 grid-cols-1 items-start gap-x-8 gap-y-6 xl:grid-cols-3">
                    <div className="flex min-w-0 flex-col gap-6 xl:col-span-2">
                        {shown?.outcome != null ? (
                            <Card className="p-4">
                                <p className="text-body text-text-primary">{t('projects.journey.closed')}</p>
                                {reachesCompletion && <a href={completion} className="text-body text-accent-link underline underline-offset-2">{t('completion.record.open')}</a>}
                                {project.state === 'CANCELLED' && (
                                    isFailed(cancelled) ? <GroupFailed group="cancelled" /> : cancelled === undefined || cancelled === null ? null : (
                                        <div className="mt-2 flex flex-col gap-2" data-slot="cancelled-record">
                                            <p className="text-body text-text-secondary">{cancelled.by ?? '—'} · <DateTimeText value={cancelled.at} /></p>
                                            {cancelled.reason !== null && <p className="text-body text-text-primary">{t('completion.record.reason', { alasan: cancelled.reason })}</p>}
                                            <p className="text-body text-text-secondary">{t('projects.cancel.stays')}</p>
                                            {cancelled.obligations.length > 0 && (
                                                <ul role="list" className="flex flex-col gap-1">
                                                    {cancelled.obligations.map((row, index) => (
                                                        <li key={`${row.kind}-${String(index)}`} className="flex flex-wrap items-baseline gap-2 text-body text-text-primary">
                                                            <span className="font-semibold">{t(`completion.obligation.${row.kind}` as TranslationKey)}</span>
                                                            <span>{row.label}</span>
                                                            {row.amount !== null && <Money value={row.amount} />}
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    )
                                )}
                            </Card>
                        ) : shown !== null && (
                            <section aria-labelledby={trackId} data-slot="journey" className="flex min-w-0 flex-col gap-5 rounded-xl border border-border bg-surface p-4 md:p-5">
                                <h2 id={trackId} className="sr-only">
                                    {t('journey.track')}
                                </h2>
                                <div className="flex min-w-0 flex-col gap-4">
                                    <StageBar stages={shown.stages} position={shown.position} current={shown.current} blocked={shown.blocked} />
                                    {/* All the stages by name: open on the tablet and desktop, one disclosure on the phone, where the bar already says where the project is. */}
                                    {phone && barShown ? <Disclosure title={t('journey.track')}>{track}</Disclosure> : track}
                                    {shown.not_needed.length > 0 && (
                                        <Disclosure title={t('journey.not_needed')}>
                                            <p className="text-body text-text-secondary">{shown.not_needed.map((key) => t(stageName(key))).join(', ')}</p>
                                        </Disclosure>
                                    )}
                                </div>
                                <div className="grid min-w-0 gap-4 border-t border-border pt-4 md:grid-cols-2">
                                    {!barShown && <Part title={t('journey.now')}>{shown.current === null ? '—' : t(stageName(shown.current))}</Part>}
                                    <Part title={t('journey.next')}>
                                        {shown.next === null ? (
                                            '—'
                                        ) : primary === undefined ? (
                                            <ItemText item={{ ...shown.next, href: null }} />
                                        ) : (
                                            <>
                                                {/* The sentence once: the button carries it from the tablet up; on the phone the bottom bar does, the words stay here. */}
                                                <span className="md:hidden">
                                                    <ItemText item={{ ...shown.next, href: null }} />
                                                </span>
                                                <span className="mt-1 flex max-md:hidden">{primary}</span>
                                            </>
                                        )}
                                    </Part>
                                    <Part title={t('journey.blockers')}>{blockers}</Part>
                                </div>
                            </section>
                        )}
                        <Section title={t('journey.remaining')}>
                            <Deferred data="predicates" fallback={<RegionLoading />}>
                                {isFailed(predicates) ? <GroupFailed group="predicates" />
                                    : full === null || full.remaining.length === 0 ? <p className="text-body text-text-secondary">{t('projects.journey.nothing_remaining')}</p>
                                        : (
                                            <ul role="list" className="flex flex-col gap-3">
                                                {full.remaining.map((predicate) => (
                                                    <li key={predicate.predicate} className="flex flex-col gap-1">
                                                        <span className="text-label font-semibold text-text-primary">{t(predicateName(predicate.predicate))}</span>
                                                        <ul role="list" className="flex flex-col gap-0.5 text-body text-text-secondary">
                                                            {predicate.items.map((item, index) => (
                                                                <li key={`${item.key}-${String(index)}`}><ItemText item={item} /></li>
                                                            ))}
                                                        </ul>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                            </Deferred>
                        </Section>
                        {parts?.procurement !== undefined && (
                            <Section
                                slot="procurement"
                                title={t('purchases.project.title')}
                                action={parts.procurement.can_create ? <Button variant="outline" size="sm" render={<a href={`/pembelian/baru?proyek=${project.id}`} />}>{t('actions.create_purchase')}</Button> : undefined}
                            >
                                <div className="min-w-0">
                                    {parts.procurement.purchases.length === 0 ? <p className="text-body text-text-secondary">{t('purchases.project.empty')}</p> : (
                                        <ul role="list" className="flex min-w-0 flex-col divide-y divide-border-subtle">
                                            {parts.procurement.purchases.map((purchase) => (
                                                <li key={purchase.id} className="flex min-w-0 flex-col gap-1 py-2 text-body">
                                                    <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                                                        <a className="min-w-0 underline" href={`/pembelian/${purchase.id}`}>{`${purchase.number} · ${purchase.supplier}`}</a>
                                                        <StatusBadge family="purchase" state={purchase.state} size="sm" />
                                                    </div>
                                                    {/* Each line still to come at its own unit, never one figure across products or units (CALC-03; TASK-096). */}
                                                    {purchase.remaining.length > 0 && (
                                                        <div className="flex min-w-0 flex-col gap-0.5 text-caption text-text-secondary">
                                                            <span>{t('pages.pg_016.remaining')}</span>
                                                            <ul role="list" className="flex min-w-0 flex-col gap-0.5">
                                                                {purchase.remaining.map((line, index) => <li key={`${purchase.id}-${String(index)}`} className="min-w-0">{line.description}{' · '}<Quantity value={line.quantity} unit={line.unit} /></li>)}
                                                            </ul>
                                                        </div>
                                                    )}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </Section>
                        )}
                        {/* The confirmation and *Item dan pemenuhan* (J-PRJ-02; J-FUL-01; TASK-034). */}
                        <div id="pemenuhan" className="min-w-0">
                            <FulfilmentSection projectId={project.id} lockVersion={project.lock_version} fulfilment={fulfilment} today={fulfilment.today} title={(children) => <Section title={t('fulfilment.title')}>{children}</Section>} />
                        </div>
                        <Section title={t('projects.journey.history')}>
                            <Deferred data="history" fallback={<RegionLoading />}>
                                {history === undefined ? null : isFailed(history) ? <GroupFailed group="history" /> : (
                                    <div className="flex min-w-0 flex-col gap-4">
                                        <ol className="flex flex-col divide-y divide-border-subtle">
                                            {history.events.map((event, index) => (
                                                <li key={`${event.kind}-${String(index)}`} className="flex min-w-0 flex-col gap-0.5 py-2">
                                                    <span className="text-body text-text-primary">{t(`projects.history.${event.kind.toLowerCase()}` as TranslationKey)}</span>
                                                    <span className="text-caption text-text-secondary">
                                                        <DateTimeText value={event.at} />
                                                        {event.by !== null && ` · ${event.by}`}
                                                    </span>
                                                    {event.reason !== null && <span className="text-caption text-text-secondary">{event.reason}</span>}
                                                </li>
                                            ))}
                                        </ol>
                                        <CorrectionTrail corrects={history.corrects} correctedBy={history.corrected_by} hrefOf={() => null} />
                                    </div>
                                )}
                            </Deferred>
                        </Section>
                    </div>
                    <div className="flex min-w-0 flex-col gap-6">
                        {financial !== null && (
                            <Section title={t('journey.financial')}>
                                <PositionBlock lines={[
                                    { label: t('journey.pos.confirmed'), value: <Money value={financial.confirmed} /> },
                                    { label: t('journey.pos.invoiced'), value: <Money value={financial.invoiced} />, emphasis: true },
                                ]} />
                            </Section>
                        )}
                        <Section title={t('journey.docs_readiness')}>
                            <Deferred data="documents" fallback={<RegionLoading />}>
                                {documents === undefined ? null : isFailed(documents) ? <GroupFailed group="documents" /> : (
                                    <div className="flex min-w-0 flex-col gap-4">
                                        {/* The administrative checklist, missing items first (J-ADM-01; TASK-035). */}
                                        {documents.checklist !== null && <ChecklistSection projectId={project.id} checklist={documents.checklist} />}
                                        {documents.rows.length === 0 ? <RegionEmpty text={t('projects.journey.no_documents')} />
                                        : (
                                            <ul role="list" className="flex flex-col divide-y divide-border-subtle">
                                                {documents.rows.map((row) => (
                                                    <li key={row.id} className="flex min-w-0 flex-wrap items-center justify-between gap-2 py-2">
                                                        <a href={`/dokumen/${row.id}`} className="min-w-0 text-body text-accent-link underline underline-offset-2">
                                                            {t(typeName(row.type))}
                                                            {row.number !== null && <> · <Code>{row.number}</Code></>}
                                                        </a>
                                                        <StatusBadge family="document_version" state={row.state as 'DRAFT'} size="sm" />
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                )}
                            </Deferred>
                        </Section>
                        <Section title={t('journey.details')}>
                            <FactsList fit facts={[
                                { label: t('projects.field.company'), value: `${project.company.code} · ${project.company.name}` },
                                { label: t('projects.field.client'), value: project.client },
                                { label: t('projects.field.unit'), value: project.unit ?? '—' },
                                { label: t('projects.field.address'), value: project.address === null ? '—' : [project.address.label, project.address.lines, project.address.city].filter((part) => part !== null).join(', ') },
                                { label: t('projects.field.contact'), value: project.contact === null ? '—' : [project.contact.name, project.contact.phone].filter((part) => part !== null).join(' · ') },
                                { label: t('projects.field.channel'), value: t(project.channel === 'SIPLAH' ? 'projects.channel.siplah' : 'projects.channel.regular') },
                                ...(project.link === null ? [] : [{
                                    label: t('projects.field.link'),
                                    value: project.link.visible && project.link.id !== null
                                        ? <a href={`/proyek/${project.link.id}`} className="text-accent-link underline underline-offset-2">{`${project.link.number ?? ''} · ${project.link.title ?? ''}`}</a>
                                        : t('projects.link.other_company'),
                                }]),
                            ]} />
                            {project.link?.reason != null && <p className="text-body text-text-secondary">{t('projects.link.reason', { alasan: project.link.reason })}</p>}
                            {fulfilment.correct_dispatch && <Button variant="outline" size="sm" className="self-start" render={<a href={`/gudang/barang-keluar/${project.id}#barang-keluar-tercatat`} />}>{t('dispatch.substitute.action')}</Button>}
                            {project.siplah !== null && (
                                <Disclosure title={t('projects.siplah.title')} defaultOpen>
                                    <FactsList fit facts={[
                                        ...SIPLAH_TEXTS.map((field) => ({ label: t(siplahName(field)), value: project.siplah?.[field] ?? '—' })),
                                        ...SIPLAH_AMOUNTS.filter((field) => project.siplah !== null && field in project.siplah).map((field) => ({
                                            label: t(siplahName(field)),
                                            value: project.siplah?.[field] == null ? '—' : <Money value={project.siplah[field] ?? '0'} />,
                                            numeric: true,
                                        })),
                                    ]} />
                                    <p className="text-caption text-text-tertiary">{t('projects.siplah.manual')}</p>
                                </Disclosure>
                            )}
                            {project.lines.length === 0 ? (
                                <p className="text-body text-text-secondary">{t('projects.form.no_lines')}</p>
                            ) : (
                                <ul role="list" aria-label={t('projects.form.lines')} className="flex min-w-0 flex-col divide-y divide-border-subtle">
                                    {project.lines.map((line) => (
                                        <li key={line.no} className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2">
                                            <span className="min-w-0">
                                                <span className="block font-medium text-text-primary">{line.product}</span>
                                                {line.description !== line.product && <span className="block text-caption text-text-secondary">{line.description}</span>}
                                            </span>
                                            <span className="flex shrink-0 flex-wrap items-baseline gap-x-3 text-body text-text-secondary">
                                                {/* Through the project's formatter, exact and in the locale's form; never a bare trim that turns "100" into "1". */}
                                                <Quantity value={line.quantity} unit={line.unit} className="text-text-primary" />
                                                <span>{t(modeName(line.mode))}</span>
                                                {'price' in line && <span>{line.price == null ? '—' : <Money value={line.price} />}</span>}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </Section>
                    </div>
                </div>
            </div>
            {/* On the phone the journey's next step sits in the bottom action bar, as PG-014's primary action does (PT-03; NAV-011; TASK-096). */}
            {primary !== undefined && (
                <ActionBar label={t('pages.pg_011.title')} className="md:hidden">
                    {primary}
                </ActionBar>
            )}
            <ConfirmCommand
                open={discarding}
                onOpenChange={setDiscarding}
                title={t('projects.discard.title')}
                consequence={t('projects.discard.consequence', { nomor: project.number })}
                confirmLabel={t('actions.discard_draft')}
                destructive
                pending={discard.pending}
                answer={discard.answer?.kind === 'COMMITTED' ? null : discard.answer}
                onConfirm={() => { discard.submit({}); }}
            />
            {cancelling && <CancelDialog project={project} companions={companions} onClose={() => { setCancelling(false); }} />}
        </AppShell>
    );
}
