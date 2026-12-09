import { describe, expect, it } from 'vitest';
import { fuzzyScore, search, type SearchEntry } from './search';

const entry = (label: string, detail = ''): SearchEntry => ({
	kind: 'post',
	label,
	detail,
	href: `/${label}`
});

describe('fuzzyScore', () => {
	it('matches subsequences in order only', () => {
		expect(fuzzyScore('tsr', 'tiny search engine')).not.toBeNull();
		expect(fuzzyScore('rst', 'tiny search engine')).toBeNull();
	});

	it('prefers contiguous matches', () => {
		expect(fuzzyScore('search', 'tiny search engine')!).toBeGreaterThan(
			fuzzyScore('search', 'something extra and rich')!
		);
	});
});

describe('search', () => {
	const entries = [
		entry('A love letter to plain text'),
		entry('Building a tiny search engine from scratch'),
		entry('little-cli', 'A quieter command line')
	];

	it('returns everything for an empty query', () => {
		expect(search(entries, '  ')).toHaveLength(3);
	});

	it('ranks the best match first and drops non-matches', () => {
		const results = search(entries, 'search');
		expect(results[0].label).toMatch(/search engine/);
		expect(results.map((r) => r.label)).not.toContain('little-cli');
	});

	it('matches details at a lower weight', () => {
		expect(search(entries, 'quieter')[0].label).toBe('little-cli');
	});
});
