import { getProjects } from '$lib/server/github';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ fetch }) => {
	// Not awaited: streamed, so the page shell renders without waiting on GitHub.
	return { projects: getProjects(fetch) };
};
