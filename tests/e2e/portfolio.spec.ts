import { expect, test } from '@playwright/test';

test('portfolio navigation, demos, workplace examples and contact links', async ({page}) => {
  await page.goto('/');
  await page.locator('.try').click();
  await expect(page.locator('.go').first()).toBeInViewport();
  await page.locator('.go').first().click();
  await page.locator('.rs').first().click();
  await page.locator('.routes a[href="about.html#shipped"]').click();
  await expect(page.locator('#shipped h2')).toBeInViewport();
  const items = page.locator('#shipped summary');
  await expect(items).toHaveCount(7);
  await items.first().click();
  await expect(page.locator('#shipped details[open] p').first()).toBeVisible();
  await page.locator('.top a[href="work.html"]').click();
  await page.locator('#launch').click();
  await page.locator('#run').click();
  await page.locator('#hold').click();
  await page.locator('#exit').click();
  await page.locator('#city').click();
  await expect(page.locator('#project-title')).toHaveText('Winchester Buyer Check');
  await page.locator('#dismiss').click();
  for (const slug of ['projectlens','policylens','rag','quicksupply']) {
    await page.locator('article a[href="case-'+slug+'.html"]').first().click();
    await expect(page.locator('main.body')).toBeVisible();
    await expect(page.locator('.top .resume')).toBeVisible();
    await expect(page.locator('.top .contact-link')).toBeVisible();
    await page.locator('.top a[href="work.html"]').click();
  }
  await page.getByRole('navigation').first().getByText('Home', {exact:true}).click();
  await expect(page.locator('.routes')).toBeVisible();
});
