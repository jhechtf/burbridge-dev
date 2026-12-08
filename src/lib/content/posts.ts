/**
 * Pure helpers for blog post metadata. The Vite globs that feed them live in
 * `$lib/server/posts.ts` (metadata, server-only) and `$lib/content/post-component.ts`
 * (the rendered component, lazy), so listing pages never bundle every post.
 */

export interface PostFrontmatter {
	title: string;
	date: string | Date;
	summary: string;
	/** Display label, e.g. "The personal web". */
	category: string;
	/** Short path-like tag used by the terminal, e.g. "web". */
	tag: string;
	featured?: boolean;
	draft?: boolean;
}

export interface Post {
	slug: string;
	title: string;
	/** ISO date, `YYYY-MM-DD`. */
	date: string;
	summary: string;
	category: string;
	tag: string;
	featured: boolean;
	draft: boolean;
	readingMinutes: number;
}

const WORDS_PER_MINUTE = 220;

/** `/src/content/posts/hello-world.md` → `hello-world` */
export function slugFromPath(path: string): string {
	return path
		.split('/')
		.pop()!
		.replace(/\.(md|svx)$/, '');
}

/** Estimates reading time from raw Markdown, ignoring frontmatter, code, markup and scripts. */
export function readingMinutes(raw: string): number {
	const text = raw
		.replace(/^---[\s\S]*?---/, '')
		.replace(/<script[\s\S]*?<\/script>/g, '')
		.replace(/<style[\s\S]*?<\/style>/g, '')
		.replace(/```[\s\S]*?```/g, '')
		.replace(/<[^>]+>/g, ' ')
		.replace(/[#*_>`[\]()!-]/g, ' ');
	const words = text.split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

function toIsoDate(value: string | Date): string {
	const d = value instanceof Date ? value : new Date(value);
	if (Number.isNaN(d.getTime())) throw new Error(`Invalid post date: ${String(value)}`);
	return d.toISOString().slice(0, 10);
}

export function buildPosts(
	metadata: Record<string, PostFrontmatter>,
	raw: Record<string, string>,
	{ includeDrafts = false } = {}
): Post[] {
	return Object.entries(metadata)
		.map(([path, fm]) => {
			if (!fm?.title) throw new Error(`Post ${path} is missing a title`);
			return {
				slug: slugFromPath(path),
				title: fm.title,
				date: toIsoDate(fm.date),
				summary: fm.summary ?? '',
				category: fm.category ?? 'Notes',
				tag: fm.tag ?? 'notes',
				featured: fm.featured ?? false,
				draft: fm.draft ?? false,
				readingMinutes: readingMinutes(raw[path] ?? '')
			};
		})
		.filter((p) => includeDrafts || !p.draft)
		.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

/** The newest post marked `featured`, or simply the newest post. */
export function pickFeatured(posts: Post[]): Post | undefined {
	return posts.find((p) => p.featured) ?? posts[0];
}

/** `2026-11-24` → `Nov 24, 2026` */
export function formatDate(iso: string): string {
	return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
		month: 'short',
		day: 'numeric',
		year: 'numeric',
		timeZone: 'UTC'
	});
}
