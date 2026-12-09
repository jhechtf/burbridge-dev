<script lang="ts">
	import { SOCIALS } from '$lib/content/site';
	import ProjectCard from '$components/terminal/project-card.svelte';
	import SectionHeading from '$components/terminal/section-heading.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const github = SOCIALS.find((s) => s.label === 'GitHub')!;
</script>

<section data-nav-section class="flex flex-col gap-[17px]">
	<p class="text-[11px] text-term-dim">$ ls projects/</p>
	<SectionHeading label="~/projects" level={1}>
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
				{#each projects as project (project.id)}
					<ProjectCard {project} />
				{/each}
			</div>
		{:else}
			<p class="text-xs text-term-muted">
				couldn’t reach GitHub right now. the repos are still there, promise.
			</p>
		{/if}
	{/await}
</section>
