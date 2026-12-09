export interface SearchEntry {
	kind: 'post' | 'project' | 'page';
	label: string;
	detail: string;
	href: string;
}

/**
 * Fuzzy subsequence score: every query character must appear in order.
 * Consecutive runs and word starts score higher. `null` means no match.
 */
export function fuzzyScore(query: string, text: string): number | null {
	const q = query.toLowerCase().replace(/\s+/g, '');
	const t = text.toLowerCase();
	if (!q) return 0;

	let score = 0;
	let ti = 0;
	let run = 0;
	for (const ch of q) {
		const found = t.indexOf(ch, ti);
		if (found === -1) return null;
		run = found === ti ? run + 1 : 1;
		const wordStart = found === 0 || /[\s/\-_.]/.test(t[found - 1]);
		score += run * 2 + (wordStart ? 3 : 0) - Math.min(found - ti, 5) * 0.5;
		ti = found + 1;
	}
	if (t.includes(q)) score += q.length * 3;
	return score;
}

export function search(entries: SearchEntry[], query: string, limit = 8): SearchEntry[] {
	if (!query.trim()) return entries.slice(0, limit);
	return entries
		.map((entry) => {
			const label = fuzzyScore(query, entry.label);
			const detail = fuzzyScore(query, entry.detail);
			const best = Math.max(label ?? -Infinity, detail === null ? -Infinity : detail * 0.5);
			return { entry, score: best };
		})
		.filter((r) => r.score > -Infinity)
		.sort((a, b) => b.score - a.score)
		.slice(0, limit)
		.map((r) => r.entry);
}
