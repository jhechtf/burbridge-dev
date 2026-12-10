<script lang="ts">
  /* eslint-disable svelte/require-each-key */
	import { resolve } from '$app/paths';
	import { formatDate } from '$lib/content/posts';
	import { SITE } from '$lib/content/site';
	import { onMount } from 'svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const post = $derived(data.post);
	let el: HTMLElement;

	let sidebar: SidebarItem[] = $state([]);

	type SidebarItem = {
		el: HTMLElement;
		/** Defaults to empty list.*/
		children: SidebarItem[];
	};

	/** h1 → 1, h2 → 2, … */
	const headingLevel = (h: HTMLElement) => Number(h.tagName[1]);

	function buildToc(headings: Iterable<HTMLElement>): SidebarItem[] {
		const root: SidebarItem[] = [];
		// Ancestors of the current heading, shallowest first.
		const stack: SidebarItem[] = [];

		for (const heading of headings) {
			const item: SidebarItem = { el: heading, children: [] };
			const level = headingLevel(heading);

			// Climb back up until the top of the stack is a shallower heading.
			while (stack.length && headingLevel(stack[stack.length - 1].el) >= level) {
				stack.pop();
			}

			const parent = stack[stack.length - 1];
			(parent ? parent.children : root).push(item);
			stack.push(item);
		}

		return root;
	}

	onMount(() => {
		const headings = el.querySelectorAll<HTMLElement>('h1, h2, h3, h4, h5, h6');

		// Make sure every heading is linkable before the ToC renders.
		headings.forEach((h) => {
			if (!h.id) {
				h.id = (h.textContent ?? '')
					.trim()
					.toLowerCase()
					.replace(/[^a-z0-9]+/g, '-')
					.replace(/^-|-$/g, '');
			}
		});

		sidebar = buildToc(headings);
	});
</script>

{#snippet tocList(items: SidebarItem[], nested = false)}
	<ol class={['flex flex-col gap-2', nested && 'mt-2 border-l border-site-line pl-3']}>
		{#each items as item}
			<li>
				<a
					href={`#${item.el.id}`}
					class="block text-xs leading-[1.6] text-site-muted transition-colors hover:text-site-fg"
					>{item.el.textContent}</a
				>
				{#if item.children.length > 0}
					{@render tocList(item.children, true)}
				{/if}
			</li>
		{/each}
	</ol>
{/snippet}

{#snippet tocPanel(className: string)}
	<nav
		class={['flex flex-col gap-4 rounded-[14px] bg-site-card px-5 py-5', className]}
		aria-label="Table of contents"
	>
		<p class="font-mono text-[10px] tracking-[0.05em] text-site-muted uppercase">Contents</p>
		{@render tocList(sidebar)}
	</nav>
{/snippet}

<svelte:head>
	<title>{post.title} · {SITE.domain}</title>
	<meta name="description" content={post.summary} />
</svelte:head>

<div class="flex justify-center md:gap-8">
	<article class="min-w-0 px-6 pt-12 pb-18">
		<a
			href={resolve('/writing')}
			class="font-mono text-[11px] tracking-[0.05em] text-site-muted hover:text-site-fg"
			>← ALL WRITING</a
		>
		<header class="mt-8 mb-10 flex flex-col gap-4 border-b border-site-line pb-8">
			<p class="font-mono text-[10px] tracking-[0.05em] text-site-muted uppercase">
				{post.category}
			</p>
			<h1 class="text-4xl leading-[1.15] font-medium tracking-[-0.04em] md:text-5xl">
				{post.title}
			</h1>
			<p class="text-base leading-[1.7] text-site-muted">{post.summary}</p>
			<p class="font-mono text-[10px] tracking-[0.05em] text-site-muted uppercase">
				<time datetime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
			</p>
		</header>
		{#if sidebar.length > 0}
			<!-- Mobile: inline after the post header. -->
			{@render tocPanel('mb-10 md:hidden')}
		{/if}
		<div class="prose-site prose max-w-[75ch]" bind:this={el}>
			<data.content />
		</div>
	</article>
	{#if sidebar.length > 0}
		<!-- Desktop: sticky sidebar beside the post. -->
		<aside class="hidden w-64 shrink-0 pt-12 md:block">
			{@render tocPanel('sticky top-6')}
		</aside>
	{/if}
</div>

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
