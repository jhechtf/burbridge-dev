import { expect, test } from '@playwright/test';

const POST = 'the-web-can-still-feel-personal';

test.describe('plain site', () => {
	test('home shows the hero and journal', async ({ page }) => {
		await page.goto('/');
		await expect(page.getByRole('heading', { level: 1 })).toContainText('think & build');
		await expect(page.locator(`a[href="/writing/${POST}"]`)).toBeVisible();
	});

	test('a post renders with its embed', async ({ page }) => {
		await page.goto(`/writing/${POST}`);
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(
			'The web can still feel personal.'
		);
		const slider = page.getByRole('slider');
		await expect(slider).toBeVisible();
		await slider.fill('40');
		await expect(page.getByText('cramped')).toBeVisible();
	});

	test('unknown posts 404', async ({ page }) => {
		const res = await page.goto('/writing/nope');
		expect(res?.status()).toBe(404);
	});

	test('rss feed is valid xml with posts', async ({ request }) => {
		const res = await request.get('/rss.xml');
		expect(res.headers()['content-type']).toContain('application/rss+xml');
		const body = await res.text();
		expect(body).toContain('<rss version="2.0"');
		expect(body).toContain(`/writing/${POST}</link>`);
	});
});

test.describe('terminal', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/terminal');
		await expect(page.getByRole('heading', { level: 1 })).toContainText('Small tools.');
	});

	test('j moves focus to the first item', async ({ page }) => {
		await page.keyboard.press('j');
		await expect(page.locator('[data-nav-item]:focus')).toHaveCount(1);
	});

	test(':projects navigates', async ({ page }) => {
		await page.keyboard.press(':');
		const prompt = page.getByLabel(/visitor@dev/);
		await expect(prompt).toBeFocused();
		await expect(prompt).toHaveValue(':');
		await prompt.pressSequentially('projects');
		await prompt.press('Enter');
		await expect(page).toHaveURL(/\/terminal\/projects$/);
	});

	test('ls lists the home directory', async ({ page }) => {
		const prompt = page.getByLabel(/visitor@dev/);
		await prompt.fill('ls');
		await prompt.press('Enter');
		const log = page.getByRole('log', { name: 'Shell output' });
		for (const name of ['readme.md', 'writing/', 'projects/', 'now.md', 'contact.sh*']) {
			await expect(log.getByText(name, { exact: true })).toBeVisible();
		}
	});

	test('/ opens search and Enter opens a post', async ({ page }) => {
		await page.keyboard.press('/');
		const dialog = page.getByRole('dialog', { name: 'Search' });
		await expect(dialog).toBeVisible();
		await page.keyboard.type('feel personal');
		await page.keyboard.press('Enter');
		await expect(page).toHaveURL(new RegExp(`/terminal/writing/${POST}$`));
		await expect(page.getByRole('tab', { name: new RegExp(`${POST}.md`) })).toBeVisible();
	});
});
