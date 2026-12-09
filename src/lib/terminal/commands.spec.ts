import { describe, expect, it } from 'vitest';
import type { Post } from '$lib/content/posts';
import type { Project } from '$lib/server/github';
import { complete, run, suggest, tokenize, type CommandContext } from './commands';
import { buildFs, cwdFromPathname, formatCwd, resolveSegments } from './fs';

const post = (slug: string): Post => ({
	slug,
	title: slug,
	date: '2026-01-01',
	summary: `about ${slug}`,
	category: 'Notes',
	tag: 'notes',
	featured: false,
	draft: false,
	readingMinutes: 3
});

const project: Project = {
	id: 1,
	name: 'little-cli',
	description: 'A quieter command line.',
	url: 'https://github.com/jhechtf/little-cli',
	homepage: null,
	openIssues: 2,
	forks: 1,
	language: 'TypeScript',
	topics: ['cli'],
	stars: 7,
	pushedAt: '2026-01-01T00:00:00Z'
};

const ctx = (over: Partial<CommandContext> = {}): CommandContext => ({
	fs: buildFs([post('hello-world'), post('hello-again')], [project]),
	cwd: [],
	history: [],
	coffee: 50,
	...over
});

const texts = (input: string, c = ctx()) => run(input, c).lines.map((l) => l.text);

describe('fs paths', () => {
	it('resolves relative, absolute and parent paths', () => {
		expect(resolveSegments(['writing'], '..')).toEqual([]);
		expect(resolveSegments(['writing'], '../projects')).toEqual(['projects']);
		expect(resolveSegments(['writing'], '~/projects')).toEqual(['projects']);
		expect(resolveSegments(['writing'], '/')).toEqual([]);
		expect(resolveSegments([], '..')).toBeNull();
	});

	it('maps routes to directories and back', () => {
		expect(cwdFromPathname('/terminal/writing/hello-world')).toEqual(['writing']);
		expect(cwdFromPathname('/terminal/now')).toEqual([]);
		expect(formatCwd(['writing'])).toBe('~/writing');
	});
});

describe('ls', () => {
	it('lists home', () => {
		expect(texts('ls')).toEqual(['readme.md', 'writing/', 'projects/', 'now.md', 'contact.sh*']);
	});

	it('lists a subdirectory with links to posts', () => {
		const { lines } = run('ls writing', ctx());
		expect(lines.map((l) => l.text)).toEqual(['hello-world.md', 'hello-again.md']);
		expect(lines[0].href).toBe('/terminal/writing/hello-world');
	});

	it('says when projects are still loading', () => {
		expect(texts('ls projects', ctx({ fs: buildFs([], null) }))).toEqual(['fetching from GitHub…']);
	});

	it('reports a missing path', () => {
		expect(texts('ls nope')[0]).toMatch(/No such file/);
	});
});

describe('cd', () => {
	it('navigates to the directory route', () => {
		expect(run('cd writing', ctx()).goto).toBe('/terminal/writing');
		expect(run('cd ..', ctx({ cwd: ['writing'] })).goto).toBe('/terminal');
		expect(run('cd', ctx({ cwd: ['projects'] })).goto).toBe('/terminal');
	});

	it('refuses files and escaping home', () => {
		expect(texts('cd now.md')[0]).toMatch(/not a directory/);
		expect(texts('cd ..')[0]).toMatch(/no such file/);
	});
});

describe('cat and open', () => {
	it('prints a post’s frontmatter', () => {
		expect(texts('cat hello-world.md', ctx({ cwd: ['writing'] }))).toContain('title: hello-world');
	});

	it('errors on directories and missing files', () => {
		expect(texts('cat writing')[0]).toMatch(/Is a directory/);
		expect(texts('cat missing.md')[0]).toMatch(/No such file/);
	});

	it('opens posts and projects', () => {
		expect(run('open writing/hello-world.md', ctx()).goto).toBe('/terminal/writing/hello-world');
		expect(run('open projects/little-cli', ctx()).goto).toBe(project.url);
	});

	it('runs contact.sh', () => {
		expect(texts('./contact.sh')[0]).toMatch(/^email/);
		expect(texts('sh now.md')[0]).toMatch(/Permission denied/);
	});
});

describe('commands', () => {
	it('navigates with :commands', () => {
		expect(run(':projects', ctx()).goto).toBe('/terminal/projects');
		expect(run(':home', ctx()).goto).toBe('/terminal');
		expect(run(':help', ctx()).effect).toBe('help');
	});

	it('suggests close matches for typos', () => {
		expect(suggest('hepl')).toBe('help');
		expect(texts('lss')[1]).toMatch(/did you mean 'ls'/);
	});

	it('lists history', () => {
		expect(texts('history', ctx({ history: ['ls', 'cd writing'] }))).toEqual([
			'   1  ls',
			'   2  cd writing'
		]);
	});

	it('has effects for clear, coffee and search', () => {
		expect(run('clear', ctx()).effect).toBe('clear');
		expect(run('coffee', ctx()).effect).toBe('refill');
		expect(run('search', ctx()).effect).toBe('search');
	});

	it('tokenizes quotes', () => {
		expect(tokenize(`echo "hello world" 'x y' z`)).toEqual(['echo', 'hello world', 'x y', 'z']);
	});
});

describe('complete', () => {
	it('completes a unique command', () => {
		expect(complete('hist', ctx()).value).toBe('history ');
	});

	it('offers options for an ambiguous command', () => {
		const c = complete('c', ctx());
		expect(c.options).toEqual(expect.arrayContaining(['cd', 'cat', 'clear', 'coffee', 'contact']));
	});

	it('completes paths, keeping the directory part', () => {
		expect(complete('cd wr', ctx()).value).toBe('cd writing/');
		expect(complete('cat writing/hello-w', ctx()).value).toBe('cat writing/hello-world.md ');
		const ambiguous = complete('cat writing/hello', ctx());
		expect(ambiguous.value).toBe('cat writing/hello-');
		expect(ambiguous.options).toEqual(['hello-world.md', 'hello-again.md']);
	});

	it('completes executables', () => {
		expect(complete('./con', ctx()).value).toBe('./contact.sh ');
	});
});
