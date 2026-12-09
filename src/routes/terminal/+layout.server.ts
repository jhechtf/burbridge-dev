import { getProjects } from '$lib/server/github';
import { getPosts } from '$lib/server/posts';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ fetch }) => {
	return {
		posts: getPosts(),
		// Not awaited: streamed, so the terminal opens without waiting on GitHub.
		projects: getProjects(fetch)
	};
};
