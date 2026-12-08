<script lang="ts">
	import { resolve } from '$app/paths';
	import { NOW, SOCIALS } from '$lib/content/site';
	import Link from '$components/link/link.svelte';
	import FeaturedPost from '$components/terminal/featured-post.svelte';
	import PostRow from '$components/terminal/post-row.svelte';
	import ProjectCard from '$components/terminal/project-card.svelte';
	import QuickStart from '$components/terminal/quick-start.svelte';
	import SectionHeading from '$components/terminal/section-heading.svelte';
	import SystemStatus from '$components/terminal/system-status.svelte';
	import { pickFeatured } from '$lib/content/posts';
	import { getSession } from '$lib/terminal/session.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const session = getSession();
	const featured = $derived(pickFeatured(data.posts));
	const recent = $derived(data.posts.filter((p) => p !== featured).slice(0, 3));
	const github = SOCIALS.find((s) => s.label === 'GitHub')!;
</script>

{#if session.helpVisible}
	<QuickStart />
{/if}

<section data-nav-section class="flex flex-col items-start gap-[26px] md:flex-row md:items-center">
	<div class="flex min-w-0 flex-1 flex-col gap-[19px] leading-normal">
		<p class="text-[11px] font-medium text-term-accent">01 / README.MD</p>
		<h1 class="text-3xl leading-normal font-medium sm:text-4xl lg:text-5xl">
			Small tools.<br />Deep rabbit holes.
		</h1>
		<p class="text-sm text-term-muted">
			I build for the web, tinker with systems, and write<br class="hidden sm:inline" />
			about the things I learn along the way.
		</p>
		<div class="flex flex-wrap gap-3 pt-1">
			<Link href={resolve('/terminal/writing')} color="term" rounded="none" size="sm" data-nav-item
				>Read the blog ↗</Link
			>
			<Link
				href={resolve('/terminal/projects')}
				color="term:outline"
				rounded="none"
				size="sm"
				data-nav-item>View projects</Link
			>
		</div>
	</div>
	<SystemStatus />
</section>

<section data-nav-section class="flex flex-col gap-[17px]">
	<SectionHeading label="02 / WRITING">
		{#snippet aside()}
			<a
				href={resolve('/terminal/writing')}
				data-nav-item
				class="whitespace-pre text-term-muted hover:text-term-fg"
				>{`All posts [${data.posts.length}]  ↗`}</a
			>
		{/snippet}
	</SectionHeading>
	{#if featured}
		<FeaturedPost post={featured} />
	{:else}
		<p class="text-xs text-term-muted">nothing here yet. the first post is brewing.</p>
	{/if}
	{#if recent.length}
		<div>
			{#each recent as post, i (post.slug)}
				<PostRow {post} index={i + 2} />
			{/each}
		</div>
	{/if}
</section>

<section data-nav-section class="flex flex-col gap-[17px]">
	<SectionHeading label="03 / THINGS I’M BUILDING">
		{#snippet aside()}
			<!-- eslint-disable svelte/no-navigation-without-resolve -- external GitHub URL -->
			<a
				href={github.href}
				target="_blank"
				rel="noopener"
				data-nav-item
				class="whitespace-pre text-term-muted hover:text-term-fg">More on GitHub ↗</a
			>
			<!-- eslint-enable svelte/no-navigation-without-resolve -->
		{/snippet}
	</SectionHeading>
	{#await data.projects}
		<p class="text-xs text-term-muted">fetching from GitHub<span class="animate-blink">…</span></p>
	{:then projects}
		{#if projects.length}
			<div class="grid gap-4 md:grid-cols-2">
				{#each projects.slice(0, 2) as project (project.id)}
					<ProjectCard {project} />
				{/each}
			</div>
			<a
				href={resolve('/terminal/projects')}
				data-nav-item
				class="self-start text-[11px] text-term-muted hover:text-term-fg"
				>{`ls projects/  →  ${projects.length} repos`}</a
			>
		{:else}
			<p class="text-xs text-term-muted">couldn’t reach GitHub. try `open projects/` later.</p>
		{/if}
	{/await}
</section>

<section data-nav-section class="flex flex-col gap-[15px] text-[11px] leading-normal">
	<SectionHeading label="04 / NOW">
		{#snippet aside()}
			<span class="hidden text-term-muted sm:inline">A work in progress, as always.</span>
		{/snippet}
	</SectionHeading>
	<a
		href={resolve('/terminal/now')}
		data-nav-item
		class="flex flex-wrap gap-x-[28px] gap-y-2 border-y border-term-line py-4 text-term-muted hover:text-term-fg"
	>
		{#each NOW as item (item)}
			<span>↳ {item}</span>
		{/each}
	</a>
</section>
