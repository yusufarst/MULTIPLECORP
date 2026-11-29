import { expect, type Page, test } from '@playwright/test';

// TL-09 and TL-11 (TASK-098; CR-002 K-5, D-8 #6; DESIGN_SYSTEM §8, §9.4, §10 "States of a region"): the design foundation's
// behaviours on Chromium and WebKit — a region that loads behind a skeleton only after 300 ms, its status line there from the
// first render and its one word said once, the shapes hidden from assistive technology and still under reduced motion, and a
// link drawn as a button that stays a plain link.

/** Presses the specimen's button and reads the region as it is first rendered and when its first shape arrives. The first
    render is read by the observer that sees the region appear, not by an animation frame, which WebKit may run only after
    the 300 ms have passed (PR #107's run 46187244957). The page is
    drawn only after its locale has loaded, so the specimen's button is awaited first; a specimen that is not there fails
    at once rather than leaving the promise unsettled. */
async function load(page: Page): Promise<{ early: { role: string | null; text: string; shapes: number }; elapsed: number }> {
    await expect(page.locator('[data-specimen="loading"] button')).toBeEnabled();

    return page.evaluate(
        () =>
            new Promise((resolve, reject) => {
                const specimen = document.querySelector('[data-specimen="loading"]');
                const button = specimen?.querySelector('button');

                if (!specimen || !button) {
                    reject(new Error('the loading specimen or its button is not on the page'));

                    return;
                }

                const started = performance.now();
                const shapes = () => specimen.querySelectorAll('[data-region-state="loading"] [data-slot="skeleton"]').length;
                let early = { role: null as string | null, text: '', shapes: -1 };
                const observer = new MutationObserver(() => {
                    const region = specimen.querySelector('[data-region-state="loading"]');

                    if (region && early.shapes === -1) {
                        early = { role: region.getAttribute('role'), text: region.textContent, shapes: shapes() };
                    }

                    if (shapes() > 0) {
                        observer.disconnect();
                        resolve({ early, elapsed: performance.now() - started });
                    }
                });

                observer.observe(document.body, { childList: true, subtree: true });
                button.click();
            }),
    );
}

test('loads behind a skeleton only after 300 ms, its status line there from the first render (K-5; criterion 1)', async ({ page }) => {
    await page.goto('/__fixtures/komponen?bahasa=id');
    const result = await load(page);

    // At its first render: the live region exists and is empty, no shape, no word.
    expect(result.early).toEqual({ role: 'status', text: '', shapes: 0 });
    // The shapes come with the spinner's own 300 ms delay, not before.
    expect(result.elapsed).toBeGreaterThanOrEqual(290);
    expect(result.elapsed).toBeLessThan(2000);

    const region = page.locator('[data-specimen="loading"] [data-region-state="loading"]');
    const shapes = region.locator('[data-slot="skeleton"]');

    await expect(shapes).toHaveCount(3);
    await expect(region).toHaveAttribute('role', 'status');
    // The one word is said once, by the region; the shapes are hidden from assistive technology.
    await expect(region).toHaveText('Memuat');
    for (const shape of await shapes.all()) {
        await expect(shape).toHaveAttribute('aria-hidden', 'true');
    }
});

test('keeps its shapes still under reduced motion, and pulses them otherwise (K-5; D-DS-17)', async ({ page }) => {
    const motion = () => page.locator('[data-specimen="loading"] [data-slot="skeleton"]').first().evaluate((shape) => getComputedStyle(shape).animationName);

    await page.goto('/__fixtures/komponen?bahasa=id');
    await load(page);
    await expect.poll(motion).toBe('pulse');

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect.poll(motion).toBe('none');
});

test('draws a link as a button without typing it as one, and keeps a real button\'s type (D-8 #6)', async ({ page }) => {
    await page.goto('/__fixtures/komponen?bahasa=id');
    const specimen = page.locator('[data-specimen="link-button"]');
    const link = specimen.locator('a');

    await expect(link).toHaveAttribute('href', '/__fixtures/komponen');
    expect(await link.getAttribute('type')).toBeNull();
    await expect(link).toHaveAttribute('data-slot', 'button');
    await expect(specimen.locator('button')).toHaveAttribute('type', 'button');
});
