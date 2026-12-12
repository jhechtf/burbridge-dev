<script lang="ts">
	import { resolve } from '$app/paths';
	import { formatDate } from '$lib/content/posts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const post = $derived(data.post);
	const index = $derived(data.posts.findIndex((p) => p.slug === post.slug));
	const newer = $derived(index > 0 ? data.posts[index - 1] : undefined);
	const older = $derived(index >= 0 ? data.posts[index + 1] : undefined);
</script>

<article class="flex max-w-[78ch] flex-col gap-6">
	<header class="flex flex-col gap-4 leading-normal">
		<p class="text-[11px] text-term-dim">$ cat writing/{post.slug}.md</p>
		<pre class="text-[11px] text-term-dim">{`---
date: ${post.date}
tag: /${post.tag}
reading: ${post.readingMinutes} min
---`}</pre>
		<h1 class="text-2xl font-medium md:text-[27px]">{post.title}</h1>
		<p class="text-xs text-term-muted">{post.summary}</p>
		<p class="text-[10px] text-term-warm uppercase">
			<time datetime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read · /{post.tag}
		</p>
	</header>

	<div data-nav-read class="prose-term prose prose-sm max-w-none font-mono">
		<data.content />
	</div>

	<nav
		data-nav-section
		aria-label="More posts"
		class="flex flex-col gap-2 border-t border-term-line pt-5 text-xs"
	>
		<a
			href={resolve('/terminal/writing')}
			data-nav-item
			class="self-start text-term-muted hover:text-term-fg">← cd ..</a
		>
		{#if older}
			<a
				href={resolve(`/terminal/writing/${older.slug}`)}
				data-nav-item
				class="self-start text-term-muted hover:text-term-fg">older: {older.title} ↗</a
			>
		{/if}
		{#if newer}
			<a
				href={resolve(`/terminal/writing/${newer.slug}`)}
				data-nav-item
				class="self-start text-term-muted hover:text-term-fg">newer: {newer.title} ↗</a
			>
		{/if}
	</nav>
</article>

<style>
	.prose-term {
		--tw-prose-body: var(--color-term-fg);
		--tw-prose-headings: var(--color-term-accent);
		--tw-prose-lead: var(--color-term-muted);
		--tw-prose-links: var(--color-term-accent);
		--tw-prose-bold: var(--color-term-fg);
		--tw-prose-counters: var(--color-term-muted);
		--tw-prose-bullets: var(--color-term-dim);
		--tw-prose-hr: var(--color-term-line);
		--tw-prose-quotes: var(--color-term-fg);
		--tw-prose-quote-borders: var(--color-term-accent);
		--tw-prose-captions: var(--color-term-muted);
		--tw-prose-code: var(--color-term-warm);
		--tw-prose-pre-code: var(--color-term-fg);
		--tw-prose-pre-bg: var(--color-term-panel);
		--tw-prose-th-borders: var(--color-term-line);
		--tw-prose-td-borders: var(--color-term-line);
	}

	.prose-term :global(h2::before) {
		content: '## ';
		color: var(--color-term-dim);
	}

	.prose-term :global(h3::before) {
		content: '### ';
		color: var(--color-term-dim);
	}
</style>
