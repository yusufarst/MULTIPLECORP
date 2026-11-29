import { expect, type Page, test } from '@playwright/test';

import { projectRun, type ProjectRun } from '../project-fixtures';

// TL-09 (TASK-032; J-PRJ-01; CJ-01's project steps; CJ-08's SIPLAH project; UXS-28; criteria 1, 3, 6, 8, 10): "Buat
// Proyek" from PG-010 with the company, the client, its unit and PIC and a line, landing on PG-011 with the number drawn
// and the journey; "Ubah proyek" from *Tindakan Lain*; the row on PG-010 with its stage once the summary arrives; a SIPLAH
// project's values as entered; "Buang Draf" after its confirmation; a creation in a period whose numbering has not
// started refused with the Owner's path, the input kept; and the same journey on the phone.

const UUID = /\/proyek\/[0-9a-f-]{36}$/;

async function fillParties(page: Page, run: ProjectRun, title: string): Promise<void> {
    await page.getByRole('combobox', { name: /^Perusahaan/ }).selectOption(run.company);
    await page.getByRole('combobox', { name: 'Klien' }).fill(run.client);
    await page.getByRole('option', { name: run.client }).click();
    await page.getByLabel(/^Unit/).selectOption({ label: run.unit });
    await page.getByLabel(/^PIC/).selectOption({ index: 1 });
    await page.getByLabel(/^Judul proyek/).fill(title);
}

async function addLine(page: Page, product: string, quantity: string): Promise<void> {
    await page.getByRole('combobox', { name: 'Produk/Jasa' }).last().fill(product);
    await page.getByRole('option', { name: product }).click();
    await expect(page.getByRole('combobox', { name: 'Satuan' }).first()).toBeEnabled();
    await page.getByRole('textbox', { name: 'Jumlah' }).first().fill(quantity);
}

test('creates a project with its line, amends it and finds it on PG-010 with its stage (J-PRJ-01; CJ-01; criteria 1, 8)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    const run = await projectRun(page, `proyek-${String(Date.now())}`);

    await page.goto('/proyek');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Proyek');
    await page.getByRole('link', { name: 'Buat Proyek' }).first().click();
    await page.waitForURL('**/proyek/baru');
    await fillParties(page, run, 'Pengadaan buku perpustakaan');
    await addLine(page, run.goods, '12');
    await page.getByRole('button', { name: 'Buat Proyek' }).click();

    await page.waitForURL(UUID);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pengadaan buku perpustakaan');
    await expect(page.getByText('Proyek dibuat dan nomornya ditetapkan.')).toBeVisible();
    await expect(page.locator('#konten').getByText(/UJI\/PRJ\/\d{4}\/0001/).first()).toBeVisible();
    await expect(page.getByRole('list', { name: 'Tahap proyek' })).toContainText('Kesepakatan');
    await expect(page.locator('#konten')).toContainText(run.goods);
    await expect(page.locator('#konten')).toContainText('Proyek dibuat');

    await page.getByRole('button', { name: 'Tindakan Lain' }).click();
    await page.getByRole('menuitem', { name: 'Ubah proyek' }).click();
    await page.waitForURL('**/ubah');
    await page.getByLabel(/^Judul proyek/).fill('Pengadaan buku perpustakaan 2026');
    await page.getByRole('button', { name: 'Simpan Perubahan' }).click();
    await page.waitForURL(UUID);
    await expect(page.getByText('Perubahan proyek disimpan.')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pengadaan buku perpustakaan 2026');

    await page.goto('/proyek');
    const row = page.getByRole('row').filter({ hasText: 'Pengadaan buku perpustakaan 2026' }).filter({ hasText: run.client });
    await expect(row).toContainText(run.client);
    await expect(row).toContainText('Kesepakatan');
});

test('records a SIPLAH project\'s values as entered, computing none (CJ-08; criterion 3; BR-FIN-10)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    const run = await projectRun(page, `siplah-${String(Date.now())}`);

    await page.goto('/proyek/baru');
    await fillParties(page, run, 'Pengadaan SIPLAH');
    await page.getByRole('radio', { name: 'SIPLAH' }).click();
    await page.getByLabel(/^Referensi SIPLAH/).fill('SPL-2026-0077');
    await page.getByLabel(/^Nilai SIPLAH/).fill('12500000');
    await addLine(page, run.service, '1');
    await page.getByRole('button', { name: 'Buat Proyek' }).click();

    await page.waitForURL(UUID);
    await expect(page.locator('#konten')).toContainText('Data SIPLAH');
    await expect(page.locator('#konten')).toContainText('SPL-2026-0077');
    await expect(page.locator('#konten')).toContainText('12.500.000');
    await expect(page.locator('#konten')).toContainText('tidak dihitung dan tidak memindahkan uang');
});

test('discards a draft after its confirmation, its number retired (criterion 6; L-37; IP-08)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    const run = await projectRun(page, `draf-${String(Date.now())}`, { project: true, draft: true });

    await page.goto(`/proyek/${run.project ?? ''}`);
    await expect(page.locator('#konten')).toContainText('Lengkapi unit dan PIC klien');
    await page.getByRole('button', { name: 'Tindakan Lain' }).click();
    await page.getByRole('menuitem', { name: 'Buang Draf' }).click();
    const dialog = page.getByRole('alertdialog', { name: 'Buang Draf?' });
    await expect(dialog).toContainText(`Nomor ${run.number ?? ''} dihentikan`);
    await dialog.getByRole('button', { name: 'Buang Draf' }).click();

    await page.waitForURL('**/proyek');
    await expect(page.getByText(`Draf ${run.number ?? ''} dibuang.`)).toBeVisible();
});

test('refuses a creation in a period whose numbering has not started with the Owner\'s path, the input kept (UXS-28; C-10; criterion 1)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    const run = await projectRun(page, `belum-${String(Date.now())}`, { numbered: false });

    await page.goto('/proyek/baru');
    await fillParties(page, run, 'Proyek tanpa penomoran');
    await page.getByRole('button', { name: 'Buat Proyek' }).click();

    await expect(page.getByText(/belum dimulai/)).toBeVisible();
    await expect(page.getByRole('link', { name: 'Mulai Penomoran' })).toHaveAttribute('href', new RegExp(`/pengaturan/penomoran\\?perusahaan=${run.company}`));
    await expect(page.getByLabel(/^Judul proyek/)).toHaveValue('Proyek tanpa penomoran');
    expect(page.url()).toContain('/proyek/baru');
});

// TASK-095 (D10; UXS-28; C-10; IP-02): after MSG-17 the client's context stays, so the unit and PIC the form holds are shown
// and choosable as before — the client's own options only —; the refused command carried them, and a retry is a new intent
// with the same values, the refusal having ended the first (REJECTED).
test('keeps the client\'s unit and PIC shown and choosable after MSG-17, the refused command\'s values intact and a retry a new intent (UXS-28; IP-02; TASK-095)', async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width: 1280, height: 900 });
    const run = await projectRun(page, `d10-${String(Date.now())}`, { numbered: false });
    const sent: { command_id: unknown; unit: unknown; pic: unknown }[] = [];
    page.on('request', (request) => {
        if (request.method() === 'POST' && new URL(request.url()).pathname === '/proyek') {
            const body = request.postDataJSON() as Record<string, unknown>;
            sent.push({ command_id: body.command_id, unit: body.unit, pic: body.pic });
        }
    });

    await page.goto('/proyek/baru');
    await fillParties(page, run, 'Proyek tanpa penomoran D10');
    const unit = page.getByLabel(/^Unit/);
    const pic = page.getByLabel(/^PIC/);
    const chosen = { unit: await unit.inputValue(), pic: await pic.inputValue() };
    const options = { unit: await unit.locator('option').allTextContents(), pic: await pic.locator('option').allTextContents() };
    expect(chosen.unit).not.toBe('');
    expect(chosen.pic).not.toBe('');

    await page.getByRole('button', { name: 'Buat Proyek' }).click();
    await expect(page.getByText(/belum dimulai/).first()).toBeVisible();
    expect(sent, 'the refused command carried the values chosen').toEqual([{ command_id: expect.any(String) as unknown, unit: chosen.unit, pic: chosen.pic }]);

    // The client's context back: the chosen unit and PIC shown, enabled, with the client's own options and no other.
    await expect(page.getByRole('combobox', { name: 'Klien' })).toHaveValue(new RegExp(run.client));
    await expect(unit).toHaveValue(chosen.unit, { timeout: 15_000 });
    await expect(unit).toBeEnabled();
    await expect(pic).toHaveValue(chosen.pic);
    await expect(pic).toBeEnabled();
    expect(await unit.locator('option').allTextContents()).toEqual(options.unit);
    expect(await pic.locator('option').allTextContents()).toEqual(options.pic);
    await expect(page.getByLabel(/^Judul proyek/)).toHaveValue('Proyek tanpa penomoran D10');
    // The Owner's way to the numbering stays with the refusal once the client's context is read again (C-10).
    const startNumbering = page.getByRole('link', { name: 'Mulai Penomoran' });
    await expect(startNumbering).toHaveAttribute('href', new RegExp(`/pengaturan/penomoran\\?perusahaan=${run.company}`));

    // A retry while the numbering is still not started: refused again, a new intent with the same values (IP-02).
    await page.getByRole('button', { name: 'Buat Proyek' }).click();
    await expect.poll(() => sent.length).toBe(2);
    await expect(page.getByText(/belum dimulai/).first()).toBeVisible();
    expect(sent[1]?.unit).toBe(chosen.unit);
    expect(sent[1]?.pic).toBe(chosen.pic);
    expect(sent[1]?.command_id, 'the refusal ended the first intent').not.toBe(sent[0]?.command_id);
    expect(page.url()).toContain('/proyek/baru');
    await expect(unit).toHaveValue(chosen.unit, { timeout: 15_000 });
    await expect(pic).toHaveValue(chosen.pic);
    await expect(startNumbering).toHaveAttribute('href', new RegExp(`/pengaturan/penomoran\\?perusahaan=${run.company}`));
});

test('creates and reads a project on the phone — the header, its next step and "Tahap n dari N" first, the track folded and read-only (J-PRJ-01 on the phone; NAV-011; D-2; K-6)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const run = await projectRun(page, `ponsel-${String(Date.now())}`);

    await page.goto('/proyek/baru');
    await fillParties(page, run, 'Proyek dari ponsel');
    await page.getByRole('button', { name: 'Buat Proyek' }).click();
    await page.waitForURL(UUID);

    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Proyek dari ponsel');
    await expect(page.locator('#konten')).toContainText(/Tahap \d+ dari \d+/);
    await expect(page.locator('#konten')).toContainText('Proyek ini belum memiliki baris.');
    // D-2, K-6: the track is a read-only status folded under "Tahap proyek" on the phone; nothing in it can be focused or clicked.
    await expect(page.getByRole('list', { name: 'Tahap proyek' })).toHaveCount(0);
    await page.getByRole('button', { name: 'Tahap proyek' }).click();
    const track = page.getByRole('list', { name: 'Tahap proyek' });
    await expect(track).toBeVisible();
    await expect(track.locator('a, button, input, [tabindex]')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('keeps a project list\'s stages when it is restored by Back, none left loading (TASK-032; D-8 on the history-restored list)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    const run = await projectRun(page, `kembali-${String(Date.now())}`);

    await page.goto('/proyek/baru');
    await fillParties(page, run, 'Proyek untuk kembali ke daftar');
    await page.getByRole('button', { name: 'Buat Proyek' }).click();
    await page.waitForURL(UUID);

    await page.goto('/proyek');
    const row = page.getByRole('row').filter({ hasText: 'Proyek untuk kembali ke daftar' });
    await expect(row).toContainText('Kesepakatan');
    await expect(page.getByRole('status').filter({ hasText: 'Memuat tahap' })).toHaveCount(0);

    // Into the project, then Back: the list comes from the browser's history with its resolved stage group, which must count.
    await row.getByRole('link', { name: 'Proyek untuk kembali ke daftar' }).click();
    await page.waitForURL(UUID);
    // The project's groups loaded before Back, as a person reads the page before leaving it: run 46218522704 pressed Back on
    // WebKit while they loaded, and a group's late answer put the project's address over the restored list (TASK-104's
    // gate record §4).
    await expect(page.locator('[data-region-state="loading"]')).toHaveCount(0, { timeout: 60_000 });
    await page.goBack();
    await page.waitForURL(/\/proyek(\?.*)?$/);
    await expect(row).toContainText('Kesepakatan');
    await expect(page.getByRole('status').filter({ hasText: 'Memuat tahap' })).toHaveCount(0);
});
