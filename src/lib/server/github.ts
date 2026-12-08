import { env } from '$env/dynamic/private';

export interface Project {
	id: number;
	name: string;
	description: string | null;
	url: string;
	homepage: string | null;
	openIssues: number;
	forks: number;
}

interface GitHubRepo {
	id: number;
	name: string;
	description: string | null;
	html_url: string;
	homepage: string | null;
	open_issues_count: number;
	forks: number;
	fork: boolean;
}

const USERNAME = 'jhechtf';
const CACHE_TTL_MS = 60 * 60 * 1000;

let cache: { projects: Project[]; expires: number } | null = null;

/**
 * Lists the user's most recently updated, non-forked repositories.
 *
 * Results are cached in memory for an hour: unauthenticated GitHub API calls are
 * limited to 60/hour per IP, and every visitor shares the server's IP. Set
 * `GITHUB_TOKEN` to raise that limit. On failure, the last good result (or an
 * empty list) is returned so the page still renders.
 */
export async function getProjects(fetcher: typeof fetch = fetch): Promise<Project[]> {
	if (cache && cache.expires > Date.now()) return cache.projects;

	const headers: Record<string, string> = {
		Accept: 'application/vnd.github+json',
		'X-GitHub-Api-Version': '2022-11-28'
	};
	if (env.GITHUB_TOKEN) headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;

	try {
		const res = await fetcher(
			`https://api.github.com/users/${USERNAME}/repos?sort=updated&type=owner&per_page=12`,
			{ headers, signal: AbortSignal.timeout(5000) }
		);
		if (!res.ok) throw new Error(`GitHub responded ${res.status}`);

		const repos: GitHubRepo[] = await res.json();
		const projects = repos
			.filter((r) => !r.fork)
			.map((r) => ({
				id: r.id,
				name: r.name,
				description: r.description,
				url: r.html_url,
				homepage: r.homepage || null,
				openIssues: r.open_issues_count,
				forks: r.forks
			}));

		cache = { projects, expires: Date.now() + CACHE_TTL_MS };
		return projects;
	} catch (err) {
		console.error('Failed to load GitHub projects:', err);
		return cache?.projects ?? [];
	}
}
