import { dev } from '$app/environment';
import { buildPosts, pickFeatured, type Post, type PostFrontmatter } from '$lib/content/posts';

const metadata = import.meta.glob<PostFrontmatter>('/src/content/posts/*.md', {
	eager: true,
	import: 'metadata'
});

const raw = import.meta.glob<string>('/src/content/posts/*.md', {
	eager: true,
	query: '?raw',
	import: 'default'
});

// Built once per server start: posts only change on deploy.
const posts = buildPosts(metadata, raw, { includeDrafts: dev });

export function getPosts(): Post[] {
	return posts;
}

export function getPost(slug: string): Post | undefined {
	return posts.find((p) => p.slug === slug);
}

export function getFeatured(): Post | undefined {
	return pickFeatured(posts);
}
