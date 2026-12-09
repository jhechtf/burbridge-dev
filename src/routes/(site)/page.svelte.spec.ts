import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import type { ComponentProps } from 'svelte';
import type { Post } from '$lib/content/posts';
import Page from './+page.svelte';

const post = (slug: string, title: string): Post => ({
	slug,
	title,
	date: '2026-01-01',
	summary: '',
	category: 'Notes',
	tag: 'notes',
	featured: false,
	draft: false,
	readingMinutes: 4
});

describe('(site)/+page.svelte', () => {
	it('renders the hero and the latest posts', async () => {
		const props = {
			data: { posts: [post('a', 'First post'), post('b', 'Second post')] },
			params: {},
			form: undefined
		} as unknown as ComponentProps<typeof Page>;
		render(Page, props);

		await expect
			.element(page.getByRole('heading', { level: 1 }))
			.toHaveTextContent(/think & build/);
		await expect
			.element(page.getByRole('link', { name: /First post/ }))
			.toHaveAttribute('href', '/writing/a');
		await expect
			.element(page.getByRole('link', { name: /Enter the terminal/ }))
			.toBeInTheDocument();
	});
});
