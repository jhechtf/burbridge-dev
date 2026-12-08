import { describe, expect, it } from 'vitest';
import { buildPosts, formatDate, pickFeatured, readingMinutes, slugFromPath } from './posts';

const fm = (over: Record<string, unknown> = {}) => ({
	title: 'A post',
	date: '2026-01-01',
	summary: 's',
	category: 'Notes',
	tag: 'notes',
	...over
});

describe('slugFromPath', () => {
	it('strips the folder and extension', () => {
		expect(slugFromPath('/src/content/posts/hello-world.md')).toBe('hello-world');
	});
});

describe('readingMinutes', () => {
	it('is at least one minute', () => {
		expect(readingMinutes('---\ntitle: x\n---\nhi')).toBe(1);
	});

	it('ignores frontmatter, scripts and code blocks', () => {
		const words = Array.from({ length: 440 }, () => 'word').join(' ');
		const raw = `---\ntitle: ${words}\n---\n<script>${words}</script>\n\`\`\`\n${words}\n\`\`\`\n${words}`;
		expect(readingMinutes(raw)).toBe(2);
	});
});

describe('buildPosts', () => {
	const metadata = {
		'/p/old.md': fm({ title: 'Old', date: '2025-05-01' }),
		'/p/new.md': fm({ title: 'New', date: new Date('2026-03-02') }),
		'/p/draft.md': fm({ title: 'Draft', date: '2026-12-01', draft: true })
	};

	it('sorts newest first and hides drafts', () => {
		const posts = buildPosts(metadata, {});
		expect(posts.map((p) => p.slug)).toEqual(['new', 'old']);
		expect(posts[0].date).toBe('2026-03-02');
	});

	it('includes drafts when asked', () => {
		expect(buildPosts(metadata, {}, { includeDrafts: true })[0].slug).toBe('draft');
	});

	it('rejects a post without a title', () => {
		expect(() => buildPosts({ '/p/x.md': fm({ title: '' }) }, {})).toThrow(/title/);
	});
});

describe('pickFeatured', () => {
	it('prefers a featured post, else the newest', () => {
		const posts = buildPosts(
			{
				'/p/a.md': fm({ date: '2026-02-01' }),
				'/p/b.md': fm({ date: '2026-01-01', featured: true })
			},
			{}
		);
		expect(pickFeatured(posts)?.slug).toBe('b');
		expect(pickFeatured(posts.slice(0, 1))?.slug).toBe('a');
	});
});

describe('formatDate', () => {
	it('formats without timezone drift', () => {
		expect(formatDate('2026-11-24')).toBe('Nov 24, 2026');
	});
});
