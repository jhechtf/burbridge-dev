<script lang="ts">
	import { resolve } from '$app/paths';
	import { formatDate } from '$lib/content/posts';
	import { SITE } from '$lib/content/site';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const post = $derived(data.post);
</script>

<svelte:head>
	<title>{post.title} · {SITE.domain}</title>
	<meta name="description" content={post.summary} />
</svelte:head>

<article class="mx-auto w-full max-w-[760px] px-6 pt-12 pb-[72px]">
	<a
		href={resolve('/writing')}
		class="font-mono text-[11px] tracking-[0.05em] text-site-muted hover:text-site-fg"
		>← ALL WRITING</a
	>
	<header class="mt-8 mb-10 flex flex-col gap-4 border-b border-site-line pb-8">
		<p class="font-mono text-[10px] tracking-[0.05em] text-site-muted uppercase">
			{post.category}
		</p>
		<h1 class="text-4xl leading-[1.15] font-medium tracking-[-0.04em] md:text-5xl">{post.title}</h1>
		<p class="text-base leading-[1.7] text-site-muted">{post.summary}</p>
		<p class="font-mono text-[10px] tracking-[0.05em] text-site-muted uppercase">
			<time datetime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
		</p>
	</header>
	<div class="prose-site prose max-w-none">
		<data.content />
	</div>
</article>

<style>
	.prose-site {
		--tw-prose-body: var(--color-site-fg);
		--tw-prose-headings: var(--color-site-fg);
		--tw-prose-lead: var(--color-site-muted);
		--tw-prose-links: var(--color-site-accent);
		--tw-prose-bold: var(--color-site-fg);
		--tw-prose-counters: var(--color-site-muted);
		--tw-prose-bullets: var(--color-site-line);
		--tw-prose-hr: var(--color-site-line);
		--tw-prose-quotes: var(--color-site-fg);
		--tw-prose-quote-borders: var(--color-site-accent);
		--tw-prose-captions: var(--color-site-muted);
		--tw-prose-code: var(--color-site-accent);
		--tw-prose-pre-code: var(--color-site-fg);
		--tw-prose-pre-bg: var(--color-site-inset);
		--tw-prose-th-borders: var(--color-site-line);
		--tw-prose-td-borders: var(--color-site-line);
	}
</style>
