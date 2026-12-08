import { error } from '@sveltejs/kit';
import { loadPostComponent } from '$lib/content/post-component';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ data, params }) => {
	const content = await loadPostComponent(params.slug);
	if (!content) error(404, 'Post not found');
	return { ...data, content };
};
