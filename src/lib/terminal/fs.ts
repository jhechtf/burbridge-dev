/**
 * A tiny read-only virtual filesystem for the terminal edition. Everything the
 * site shows (posts, projects, now, contact) is a node here, so `ls`, `cd`,
 * `cat`, `open` and tab completion all agree with the explorer.
 */
import type { Post } from '$lib/content/posts';
import { ABOUT, NOW, SITE, SOCIALS } from '$lib/content/site';
import type { Project } from '$lib/server/github';

export type Tone = 'fg' | 'muted' | 'dim' | 'accent' | 'warm' | 'error';

export interface Line {
	text: string;
	tone?: Tone;
	/** Internal path or external URL; makes the line a link. */
	href?: string;
}

export interface FileNode {
	kind: 'file';
	name: string;
	/** Where `open` goes. Internal routes start with `/`. */
	href?: string;
	executable?: boolean;
	read: () => Line[];
}

export interface DirNode {
	kind: 'dir';
	name: string;
	/** The terminal route that shows this directory. */
	href: string;
	children: FsNode[];
	/** Shown by `ls` while the children are still loading. */
	pending?: string;
}

export type FsNode = FileNode | DirNode;

/** Path segments below `~`. `[]` is home. */
export type Cwd = string[];

export const ROUTES = {
	home: '/terminal',
	writing: '/terminal/writing',
	projects: '/terminal/projects',
	now: '/terminal/now'
} as const;

export function contactLines(): Line[] {
	return [
		{ text: '#!/bin/sh', tone: 'dim' },
		{ text: `# say hello to ${SITE.name}`, tone: 'dim' },
		{ text: `email   ${SITE.email}`, href: `mailto:${SITE.email}` },
		...SOCIALS.map((s) => ({
			text: `${s.label.toLowerCase().padEnd(8)}${s.href.replace(/^https?:\/\//, '')}`,
			href: s.href
		}))
	];
}

export function buildFs(posts: Post[], projects: Project[] | null): DirNode {
	const writing: DirNode = {
		kind: 'dir',
		name: 'writing',
		href: ROUTES.writing,
		children: posts.map((p) => ({
			kind: 'file',
			name: `${p.slug}.md`,
			href: `${ROUTES.writing}/${p.slug}`,
			read: () => [
				{ text: '---', tone: 'dim' },
				{ text: `title: ${p.title}` },
				{ text: `date: ${p.date}`, tone: 'muted' },
				{ text: `tag: /${p.tag}`, tone: 'muted' },
				{ text: `reading: ${p.readingMinutes} min`, tone: 'muted' },
				{ text: '---', tone: 'dim' },
				{ text: p.summary },
				{ text: `→ open writing/${p.slug}.md`, tone: 'accent', href: `${ROUTES.writing}/${p.slug}` }
			]
		}))
	};

	const projectsDir: DirNode = {
		kind: 'dir',
		name: 'projects',
		href: ROUTES.projects,
		pending: projects === null ? 'fetching from GitHub…' : undefined,
		children: (projects ?? []).map((p) => ({
			kind: 'file',
			name: p.name,
			href: p.url,
			read: () => [
				{ text: p.name, tone: 'accent' },
				{ text: p.description ?? 'No description given.' },
				{
					text: [p.language, ...p.topics.slice(0, 3)].filter(Boolean).join(' / ') || 'code',
					tone: 'muted'
				},
				{ text: `★ ${p.stars}   ⑂ ${p.forks}   ◎ ${p.openIssues} open issues`, tone: 'muted' },
				{ text: `→ ${p.url}`, tone: 'accent', href: p.url }
			]
		}))
	};

	return {
		kind: 'dir',
		name: '~',
		href: ROUTES.home,
		children: [
			{
				kind: 'file',
				name: 'readme.md',
				href: ROUTES.home,
				read: () => [
					{ text: '# Small tools. Deep rabbit holes.', tone: 'accent' },
					{ text: 'I build for the web, tinker with systems, and write about' },
					{ text: 'the things I learn along the way.' },
					{ text: 'try: ls writing · cat now.md · ./contact.sh · help', tone: 'muted' }
				]
			},
			writing,
			projectsDir,
			{
				kind: 'file',
				name: 'now.md',
				href: ROUTES.now,
				read: () => [
					{ text: '# now', tone: 'accent' },
					...NOW.map((n) => ({ text: `↳ ${n}` })),
					{ text: '' },
					{ text: ABOUT.short, tone: 'muted' }
				]
			},
			{
				kind: 'file',
				name: 'contact.sh',
				executable: true,
				read: contactLines
			}
		]
	};
}

/** Formats a cwd for the prompt: `~`, `~/writing`. */
export function formatCwd(cwd: Cwd): string {
	return ['~', ...cwd].join('/');
}

/** Maps a terminal route back to the directory it shows. */
export function cwdFromPathname(pathname: string): Cwd {
	if (pathname.startsWith(ROUTES.writing)) return ['writing'];
	if (pathname.startsWith(ROUTES.projects)) return ['projects'];
	return [];
}

/** Resolves `path` (absolute `~/…` or `/…`, or relative to `cwd`) to segments. `null` if it escapes `~`. */
export function resolveSegments(cwd: Cwd, path: string): Cwd | null {
	const absolute = path === '~' || path.startsWith('~/') || path.startsWith('/');
	const parts = path.replace(/^~\/?/, '').replace(/^\//, '').split('/').filter(Boolean);
	const out = absolute ? [] : [...cwd];
	for (const part of parts) {
		if (part === '.') continue;
		if (part === '..') {
			if (out.length === 0) return null;
			out.pop();
		} else {
			out.push(part);
		}
	}
	return out;
}

export function lookup(root: DirNode, segments: Cwd): FsNode | undefined {
	let node: FsNode = root;
	for (const seg of segments) {
		if (node.kind !== 'dir') return undefined;
		const next: FsNode | undefined = node.children.find(
			(c) => c.name === seg || (c.kind === 'dir' && `${c.name}/` === seg)
		);
		if (!next) return undefined;
		node = next;
	}
	return node;
}

export function resolveNode(root: DirNode, cwd: Cwd, path: string): FsNode | undefined {
	const segments = resolveSegments(cwd, path);
	return segments ? lookup(root, segments) : undefined;
}

export function displayName(node: FsNode): string {
	return node.kind === 'dir' ? `${node.name}/` : node.executable ? `${node.name}*` : node.name;
}

/** The tab/file label for a terminal route: `/terminal/writing/x` → `x.md`. */
export function labelForPath(pathname: string): string {
	const path = pathname.replace(/\/+$/, '');
	if (path === ROUTES.home || path === '') return 'readme.md';
	if (path === ROUTES.writing) return 'writing/';
	if (path === ROUTES.projects) return 'projects/';
	if (path === ROUTES.now) return 'now.md';
	if (path.startsWith(`${ROUTES.writing}/`)) return `${path.slice(ROUTES.writing.length + 1)}.md`;
	return path.split('/').pop() ?? 'untitled';
}
