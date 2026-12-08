import { getProjects } from '$lib/server/github';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ fetch }) => {
	// Not awaited: the promise is streamed so the hero renders without waiting on GitHub.
	return { projects: getProjects(fetch) };
};
