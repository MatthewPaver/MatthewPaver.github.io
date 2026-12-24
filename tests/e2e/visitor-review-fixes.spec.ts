import { expect, test } from '@playwright/test';

// Faults found by the 24 Dec visitor walk-through. Each test fails on the old page.

test('home PolicyLens example shows the whole risky line on a small phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto('/');
  await page.getByRole('button', { name: /Apply the change/ }).first().click();
  const code = page.locator('pre.code').first();
  await expect(code.locator('ins')).toBeVisible();
  const [scroll, client] = await code.evaluate(e => [e.scrollWidth, e.clientWidth]);
  expect(scroll).toBeLessThanOrEqual(client);
});

test('RAG demo engineer setup stays inside a 360px screen', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto('/demos/rag-gate/');
  await page.getByText('Engineer setup').first().click();
  const overflow = await page.evaluate(() => [...document.querySelectorAll('.own-questions, .own-questions *')]
    .filter(e => !e.closest('pre'))
    .filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > innerWidth + 1; }).length);
  expect(overflow).toBe(0);
});

test('RAG demo reports the MRR drop as 1/12, not a difference of rounded scores', async ({ request }) => {
  const report = await (await request.get('/demos/rag-gate/report.html')).text();
  expect(report).toContain('-0.0833');
  expect(report).not.toContain('-0.0834');
  const comparison = await (await request.get('/demos/rag-gate/comparison.json')).json();
  const mrr = comparison.metrics.find((m: { metric: string }) => m.metric === 'mrr_at_k');
  expect(mrr.delta).toBeCloseTo(-1 / 12, 4);
});

test('RAG demo case-study link goes to the current case page', async ({ page }) => {
  await page.goto('/demos/rag-gate/');
  await expect(page.locator('footer').getByRole('link', { name: 'Case study' })).toHaveAttribute('href', 'https://matthewpaver.github.io/case-rag.html');
});

test('case-page images reserve their space and the ProjectLens caption matches its picture', async ({ page }) => {
  for (const path of ['/case-policylens.html', '/case-projectlens.html', '/case-quicksupply.html', '/case-rag.html']) {
    await page.goto(path);
    const missing = await page.locator('main img').evaluateAll(imgs => imgs.filter(i => !i.getAttribute('width') || !i.getAttribute('height')).map(i => i.getAttribute('src')));
    expect(missing, path).toEqual([]);
  }
  await page.goto('/case-projectlens.html');
  await expect(page.locator('figcaption').filter({ hasText: 'what explains the revised finish?' })).toHaveCount(1);
});

test('the Case studies filter includes every project with a case page', async ({ page }) => {
  await page.goto('/work.html');
  await page.locator('[data-show="read"]').click();
  for (const href of ['case-projectlens.html', 'case-policylens.html', 'case-rag.html', 'case-quicksupply.html']) {
    await expect(page.locator(`article:not([hidden]) a[href="${href}"]`).first()).toBeAttached();
  }
  await page.locator('[data-show="try"]').click();
  await expect(page.locator('article:not([hidden]) a[href="case-quicksupply.html"]')).toHaveCount(0);
});

test('preview pages send "Read the full case study" to the current case pages', async ({ request }) => {
  const data = await (await request.get('/previews.json')).json();
  for (const [slug, page] of [['policylens', 'case-policylens.html'], ['projectlens', 'case-projectlens.html'], ['rag-regression-gate', 'case-rag.html']]) {
    const primary = data[slug].links.find((link: { primary?: boolean }) => link.primary);
    expect(primary.href).toBe(`https://matthewpaver.github.io/${page}`);
  }
});

test('a missing page offers a way back', async ({ page }) => {
  await page.goto('/404.html');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText("That page isn't here.");
  await expect(page.getByRole('link', { name: 'See my work' })).toHaveAttribute('href', '/work.html');
  await expect(page.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
});

test('the featured AI search card explains itself on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto('/work.html');
  await expect(page.locator('.cover.search .words > span').last()).toBeVisible();
  await expect(page.locator('.cover.search .words > span').last()).toContainText('Which one should your team trust?');
});

test('the RAG case names its search methods in plain words', async ({ page }) => {
  await page.goto('/case-rag.html');
  await expect(page.locator('body')).toContainText('keyword search (BM25), search by meaning (MiniLM embeddings)');
  await expect(page.locator('main')).toContainText('combined keyword search with search by meaning');
});
