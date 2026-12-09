import type { Component } from 'svelte';
import { slugFromPath } from './posts';

const modules = import.meta.glob<{ default: Component }>('/src/content/posts/*.md');

const bySlug = new Map(Object.entries(modules).map(([path, load]) => [slugFromPath(path), load]));

/** Loads the compiled mdsvex component for one post, or `undefined` if no such post exists. */
export async function loadPostComponent(slug: string): Promise<Component | undefined> {
	const load = bySlug.get(slug);
	return load ? (await load()).default : undefined;
}
