import { expect, type Page, test } from '@playwright/test';

/** Answer feedback. Filtered by text because the previous one may still be fading out. */
function snackBar(page: Page, text: string) {
  return page.locator('mat-snack-bar-container', { hasText: text });
}

test.beforeEach(async ({ page, baseURL }) => {
  // Keep test runs out of the live telemetry, analytics and chat services.
  await page.route(
    (url) => url.origin !== baseURL,
    (route) => route.abort(),
  );
});

test('home page shows the quiz and news links', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Quizzes' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'US History' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Top Stories' })).toBeVisible();
});

test('a quiz can be completed', async ({ page }) => {
  await page.goto('/quiz/general-physics');
  await expect(page.getByRole('heading', { name: 'GENERAL PHYSICS QUIZ' })).toBeVisible();

  await page.getByRole('button', { name: 'B. 20 meters per second' }).click();
  await expect(snackBar(page, 'That is not correct.')).toBeVisible();
  await expect(page.getByText('Your score so far: 0 out of 100.')).toBeVisible();

  await page.getByRole('button', { name: 'A. 80 meters per second' }).click();
  await expect(snackBar(page, 'Your answer is correct!')).toBeVisible();
  await expect(page.getByText('Your score so far: 50 out of 100.')).toBeVisible();

  await page.getByText('Question 2').click();
  await page.getByRole('button', { name: 'A. 100°C' }).click();
  await expect(snackBar(page, 'Congratulations')).toBeVisible();
  await expect(page.getByText('Your score so far: 100 out of 100.')).toBeVisible();
});

test('the menu switches to another quiz and starts it afresh', async ({ page }) => {
  await page.goto('/quiz/us-history');
  await page.getByRole('button', { name: 'A. 1732' }).click();
  await expect(page.getByText('Your score so far: 10 out of 100.')).toBeVisible();

  await page.getByRole('button', { name: 'Quizzes' }).click();
  await page.getByRole('menuitem', { name: 'US Civics' }).click();
  await expect(page.getByRole('heading', { name: 'US CIVICS QUIZ' })).toBeVisible();
  await expect(page.getByText('Your score so far: 0 out of 100.')).toBeVisible();
});

test('an unknown quiz explains itself instead of loading forever', async ({ page }) => {
  await page.goto('/quiz/no-such-quiz');
  await expect(page.getByRole('heading', { name: 'This quiz could not be loaded' })).toBeVisible();
  await expect(page.getByRole('progressbar')).toHaveCount(0);
});

test('an unknown address shows the not-found page', async ({ page }) => {
  await page.goto('/no/such/page');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  await page.getByRole('link', { name: 'Go to the home page' }).click();
  await expect(page.getByRole('heading', { name: 'Quizzes' })).toBeVisible();
});

test('the news page renders a headline', async ({ page }) => {
  await page.goto('/news/top-stories');
  await expect(page.locator('article h1')).toHaveText('Top Stories');
});
