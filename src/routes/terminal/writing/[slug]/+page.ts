import { error } from '@sveltejs/kit';
import { loadPostComponent } from '$lib/content/post-component';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ data, params }) => {
	const content = await loadPostComponent(params.slug);
	if (!content) error(404, `cat: writing/${params.slug}.md: No such file or directory`);
	return { ...data, content };
};
