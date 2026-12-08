import { SITE } from '$lib/content/site';
import { getPosts } from '$lib/server/posts';
import type { RequestHandler } from './$types';

export const prerender = true;

const escape = (s: string) =>
	s.replace(
		/[<>&'"]/g,
		(c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c]!
	);

export const GET: RequestHandler = () => {
	const posts = getPosts();
	const items = posts
		.map((p) => {
			const link = `${SITE.url}/writing/${p.slug}`;
			return `<item>
	<title>${escape(p.title)}</title>
	<link>${link}</link>
	<guid isPermaLink="true">${link}</guid>
	<description>${escape(p.summary)}</description>
	<category>${escape(p.category)}</category>
	<pubDate>${new Date(`${p.date}T00:00:00Z`).toUTCString()}</pubDate>
</item>`;
		})
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
	<title>${escape(SITE.domain)}</title>
	<link>${SITE.url}</link>
	<description>${escape(SITE.tagline)}</description>
	<language>en</language>
	<atom:link href="${SITE.url}/rss.xml" rel="self" type="application/rss+xml"/>
${items}
</channel>
</rss>`;

	return new Response(xml, {
		headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' }
	});
};
