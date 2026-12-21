import { expect, test, type Page } from '@playwright/test';

// Regression tests for the problems six persona testers found and a separate verifier confirmed
// (November 2026). Each test names the finding it guards. Phone emulation is not a real phone.

const LINKEDIN = 'https://www.linkedin.com/in/matthew-paver-534262166/';
const PAGES = ['/classic.html', '/work/', '/work/policylens/', '/work/projectlens/', '/work/rag-regression-gate/', '/preview.html?app=policylens', '/demos/rag-gate/'];
const HEADER_PAGES = ['/classic.html', '/work/', '/work/policylens/', '/work/projectlens/', '/work/rag-regression-gate/'];

async function doubleText(page: Page) {
  // Approximates a phone's 200% text setting: every font size on the site is in rem.
  // Set through the CSSOM because the Content Security Policy blocks inline style elements.
  await page.addInitScript(() => {
    const apply = () => { const root = document.documentElement; if (!root) return false; root.style.setProperty('font-size', '200%', 'important'); return true; };
    if (!apply()) new MutationObserver((_, observer) => { if (apply()) observer.disconnect(); }).observe(document, { childList: true });
  });
}

test('F01 every page offers the LinkedIn contact route and no email address is published', async ({ page }) => {
  for (const path of PAGES) {
    await page.goto(path);
    expect(await page.locator(`a[href="${LINKEDIN}"]`).count(), `${path} has a LinkedIn contact link`).toBeGreaterThan(0);
    await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
  }
  await page.goto('/classic.html');
  await expect(page.locator('.hero-actions').getByRole('link', { name: 'Contact on LinkedIn', exact: true })).toHaveAttribute('href', LINKEDIN);
});

test('F02 every CV link opens the PDF on this site rather than a GitHub file page', async ({ page }) => {
  for (const path of HEADER_PAGES) {
    await page.goto(path);
    const links = page.getByRole('link', { name: 'CV (PDF)', exact: true });
    expect(await links.count()).toBeGreaterThan(0);
    for (const href of await links.evaluateAll(els => els.map(el => (el as HTMLAnchorElement).href))) {
      expect(new URL(href).pathname).toBe('/assets/CV.pdf');
    }
    await expect(page.locator('a[href*="blob/main/CV.pdf"]')).toHaveCount(0);
  }
  const response = await page.request.get('/assets/CV.pdf');
  expect(response.ok()).toBe(true);
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
});

test('F03 the employer and background are on the first screen of a typical phone and one short scroll on the smallest', async ({ page }) => {
  // Before the fix this detail started about 12,000px down the page.
  for (const [width, height, screens] of [[390, 844, 1], [320, 568, 1.5]]) {
    await page.setViewportSize({ width, height });
    await page.goto('/classic.html');
    const career = page.locator('.hero-career');
    await expect(career).toContainText('Ciklum');
    await expect(career).toContainText('Projecting Success');
    const box = await career.boundingBox();
    expect(box!.y + box!.height, `${width}x${height}`).toBeLessThanOrEqual(height * screens);
    await expect(career.getByRole('link', { name: 'About me', exact: true })).toHaveAttribute('href', '#about');
  }
});

test('F04 F11 every header link is reachable and the CV stays in the header on phones, and large text does not grow the pinned header', async ({ browser }) => {
  for (const scale of [1, 2]) {
    for (const width of [320, 412]) {
      const context = await browser.newContext({ viewport: { width, height: 800 } });
      const page = await context.newPage();
      if (scale === 2) await doubleText(page);
      for (const path of HEADER_PAGES) {
        await page.goto(path);
        const label = `${path} at ${width}px and ${scale * 100}% text`;
        const nav = page.getByRole('navigation', { name: 'Primary navigation' });
        // One row: the pinned header stays short; links that do not fit scroll sideways inside it.
        const header = await page.locator('.topbar-shell').boundingBox();
        expect(header!.height, label).toBeLessThanOrEqual(scale === 2 ? 110 : 80);
        for (const name of ['All work', 'About', 'CV (PDF)']) {
          const link = nav.getByRole('link', { name, exact: true });
          await link.scrollIntoViewIfNeeded();
          const box = await link.boundingBox();
          expect(box!.x, `${name}, ${label}`).toBeGreaterThanOrEqual(0);
          expect(box!.x + box!.width, `${name}, ${label}`).toBeLessThanOrEqual(width + 1);
        }
        expect(await page.locator('.brand-mark').evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
      }
      await context.close();
    }
  }
});

test('F05 hero sample cards do not cut text off at 200% text or 200% zoom', async ({ browser }) => {
  for (const setup of [{ width: 412, scale: 2 }, { width: 206, scale: 1 }]) {
    const context = await browser.newContext({ viewport: { width: setup.width, height: 900 } });
    const page = await context.newPage();
    if (setup.scale === 2) await doubleText(page);
    await page.goto('/classic.html');
    const clipped = await page.locator('[data-ui] .lc').evaluateAll(cards => cards
      .filter(card => card.getClientRects().length && card.scrollWidth > card.clientWidth + 1)
      .map(card => `${card.className} ${card.scrollWidth}>${card.clientWidth}`));
    expect(clipped, `${setup.width}px at ${setup.scale * 100}% text`).toEqual([]);
    // The three hero actions wrap rather than squash or run past the screen edge.
    for (const box of await page.locator('.hero-actions a').evaluateAll(els => els.map(el => el.getBoundingClientRect().toJSON()))) {
      expect(box.right, `hero action at ${setup.width}px and ${setup.scale * 100}% text`).toBeLessThanOrEqual(setup.width + 1);
    }
    await context.close();
  }
});

test('F07 All work search matches each word, plurals and the words people use for PolicyLens', async ({ page }) => {
  await page.goto('/work/');
  const search = page.getByRole('searchbox', { name: 'Search public work' });
  for (const query of ['cloud', 'permissions', 'cloud permissions', 'security', 'AWS permission', 'permission']) {
    await search.fill(query);
    await expect(page.locator('.work-card[data-slug="policylens"]'), query).toBeVisible();
  }
  await search.fill('cloud bookings');
  await expect(page.locator('.work-card[data-slug="policylens"]')).toBeHidden();
  await search.fill('zzzz-no-such-project');
  await expect(page.locator('.work-card:visible')).toHaveCount(0);
  await expect(page.locator('[data-catalogue-empty]')).toBeVisible();
});

test('F08 PolicyLens limits use one consistent meaning on home, All work and the case page', async ({ page }) => {
  await page.goto('/classic.html');
  await expect(page.locator('#case-policylens .row-proof')).toContainText('Does not prove a whole AWS account is safe');
  await page.goto('/work/');
  const card = page.locator('.work-card[data-slug="policylens"]');
  await expect(card).not.toContainText('Account-wide checks');
  await expect(card).toContainText('Reading policies straight from a live AWS account needs the local Node.js version.');
  await page.goto('/work/policylens/');
  await expect(page.locator('.case-note')).toContainText('It does not prove a whole AWS account is safe');
});

test('hero main button stays on one line beside the CV and contact links at normal text size', async ({ page }) => {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/classic.html');
    const button = page.locator('.hero-actions .button.primary');
    const lines = await button.evaluate(el => Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight || '20')));
    expect(lines, `${width}px`).toBeLessThanOrEqual(2);
    expect(await button.evaluate(el => el.getClientRects().length)).toBe(1);
    const range = await button.evaluate(el => { const r = document.createRange(); r.selectNodeContents(el); return r.getClientRects().length; });
    expect(range, `${width}px button text lines`).toBe(1);
  }
});

test('F09 "See all work" and the animation control read as two separate controls on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/classic.html');
  const toggle = page.locator('.motion-toggle');
  test.skip(!(await toggle.isVisible()), 'the animation control only shows when the animation runs');
  const link = await page.locator('.hero-bottom > a').boundingBox();
  const button = await toggle.boundingBox();
  const sameRow = Math.abs(link!.y - button!.y) < 10;
  if (sameRow) expect(button!.x - (link!.x + link!.width)).toBeGreaterThanOrEqual(16);
});

test('F12 first-screen wording avoids unexplained jargon', async ({ page }) => {
  await page.goto('/classic.html');
  const hero = page.locator('[data-hero]');
  await expect(hero).not.toContainText('5 selected of 7');
  await expect(hero).not.toContainText('normalises');
  await expect(hero.locator('.lc-title')).toContainText('every file in every S3 storage bucket');
  for (const path of ['/work/policylens/', '/work/projectlens/']) {
    await page.goto(path);
    await expect(page.locator('.case-note')).not.toContainText('committed fixture');
  }
});

test('F18 home card links have unique names that say which product they open', async ({ page }) => {
  await page.goto('/classic.html');
  const names = await page.locator('.work-row .row-actions a').evaluateAll(links => links.map(link => link.textContent!.replace(/\s+/g, ' ').trim()));
  expect(new Set(names).size).toBe(names.length);
  await expect(page.locator('#case-policylens').getByRole('link', { name: 'Evidence, cases and limits for PolicyLens', exact: true })).toHaveAttribute('href', './work/policylens/');
  // Whole-card links are named by their own visible content, so the name matches what is shown
  // and screen-reader users keep the card details (no hidden labels, nothing aria-hidden).
  for (const card of await page.locator('a.row-card').all()) {
    expect(await card.getAttribute('aria-label')).toBeNull();
    expect(await card.getAttribute('aria-hidden')).toBeNull();
  }
});

test('F20 F21 the PolicyLens case page opens the example its introduction describes and names the repository', async ({ page }) => {
  await page.goto('/work/policylens/');
  await expect(page.locator('.lede')).toContainText('delete a production database');
  const primary = page.locator('.case-actions .case-primary');
  await expect(primary).toHaveText('Try the made-up example');
  await expect(primary).toHaveAttribute('href', 'https://matthewpaver.github.io/iam-policy-auditor/');
  await expect(page.locator('.case-actions').getByRole('link', { name: 'Open the real AWS change', exact: true })).toHaveAttribute('href', /example=aws-incident/);
  await expect(page.locator('.case-note')).toContainText('Source: the PolicyLens README (the repository is called iam-policy-auditor).');
  await page.goto('/work/');
  await expect(page.locator('.work-card[data-slug="policylens"]').getByRole('link', { name: 'Open the real AWS change', exact: true })).toBeVisible();
});

test('F22 F26 large text keeps the search hint short and breaks the policy action at its colon', async ({ page }) => {
  await page.goto('/work/');
  await expect(page.locator('[data-catalogue-search]')).toHaveAttribute('placeholder', 'Search projects…');
  await page.goto('/classic.html');
  expect(await page.locator('#case-policylens code').first().evaluate(el => el.innerHTML)).toContain('<wbr>');
});
