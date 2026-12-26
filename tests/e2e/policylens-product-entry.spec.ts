import { expect, test } from '@playwright/test';

test('PolicyLens product and before/after case stay directly reachable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4321/classic.html');
  // Homepage uses plain "Open the example" so the next click is obvious to a stranger.
  await expect(page.locator('#case-policylens').getByRole('link', { name: 'Open the example in PolicyLens', exact: true })).toHaveAttribute('href', 'https://matthewpaver.github.io/iam-policy-auditor/?view=review&example=aws-incident');
  await expect(page.locator('.hero-actions').getByRole('link', { name: 'Open the PolicyLens example', exact: true })).toHaveAttribute('href', 'https://matthewpaver.github.io/iam-policy-auditor/?view=review&example=aws-incident');
  await page.goto('http://127.0.0.1:4321/work/policylens/');
  // The case page's first button opens the made-up example its introduction describes; the real AWS change is named as such.
  await expect(page.getByRole('link', { name: 'Try the made-up example', exact: true }).first()).toHaveAttribute('href', 'https://matthewpaver.github.io/iam-policy-auditor/');
  await expect(page.getByRole('link', { name: 'Open the real AWS change', exact: true })).toHaveAttribute('href', 'https://matthewpaver.github.io/iam-policy-auditor/?view=review&example=aws-incident');
  await expect(page.getByRole('link', { name: 'Check your own policies', exact: true })).toHaveAttribute('href', 'https://matthewpaver.github.io/iam-policy-auditor/?view=review');
  await expect(page.locator('.comparison-pair img')).toHaveCount(2);
  await expect(page.locator('.comparison-pair img').first()).toHaveAttribute('src', /policylens-product-before\.png$/);
  await expect(page.locator('.comparison-pair img').last()).toHaveAttribute('src', /policylens-product-after\.png$/);
  const data = await (await page.request.get('http://127.0.0.1:4321/previews.json')).json();
  expect(data.policylens.links.find((link: {primary?:boolean}) => link.primary).href).toBe('https://matthewpaver.github.io/case-policylens.html');
  expect(data.policylens.steps.join(' ')).toContain('correction');
  await context.close();
});
