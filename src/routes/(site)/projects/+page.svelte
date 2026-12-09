<script lang="ts">
	import { SITE, SOCIALS } from '$lib/content/site';
	import ProjectCard from '$components/site/project-card.svelte';
	import SectionHeading from '$components/site/section-heading.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const github = SOCIALS.find((s) => s.label === 'GitHub')!;
</script>

<svelte:head>
	<title>Projects · {SITE.domain}</title>
</svelte:head>

<section
	class="mx-auto flex w-full max-w-[1440px] flex-col gap-[30px] px-6 pt-12 pb-[72px] lg:px-22"
>
	<SectionHeading kicker="The workbench" title="See what’s growing." level={1}>
		{#snippet aside()}
			<!-- eslint-disable svelte/no-navigation-without-resolve -- external GitHub URL -->
			<a
				href={github.href}
				target="_blank"
				rel="noopener"
				class="text-[13px] font-medium hover:underline">More on GitHub ↗</a
			>
			<!-- eslint-enable svelte/no-navigation-without-resolve -->
		{/snippet}
	</SectionHeading>

	{#await data.projects}
		<p class="text-site-muted">Loading projects…</p>
	{:then projects}
		{#if projects.length === 0}
			<p class="text-site-muted">
				Couldn’t reach GitHub right now.
				<!-- eslint-disable svelte/no-navigation-without-resolve -- external GitHub URL -->
				<a href={github.href} class="text-site-accent underline" target="_blank" rel="noopener"
					>See my profile</a
				>
				instead.
				<!-- eslint-enable svelte/no-navigation-without-resolve -->
			</p>
		{:else}
			<div class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
				{#each projects as project (project.id)}
					<ProjectCard {project} />
				{/each}
			</div>
		{/if}
	{/await}
</section>
