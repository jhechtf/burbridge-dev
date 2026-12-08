<script lang="ts">
	import { mdiOpenInNew, mdiRecordCircleOutline, mdiSourceFork } from '@mdi/js';
	import type { Project } from '$lib/server/github';
	import Icon from '../icon/icon.svelte';

	let { projects }: { projects: Promise<Project[]> } = $props();
</script>

{#snippet stat(icon: string, label: string, value: number)}
	<div class="flex items-center gap-2 rounded-full border border-zinc-400" title={label}>
		<span class="rounded-l-full bg-zinc-400 px-2 py-1"><Icon path={icon} title={label} /></span>
		<span class="pr-2">{value}</span>
	</div>
{/snippet}

<section class="bg-zinc-200 text-zinc-900">
	<div class="@container/projects container mx-auto">
		<h2 class="mt-8 text-center text-3xl font-semibold text-emerald-700">Projects (at a glance)</h2>

		{#await projects}
			<p class="py-6 text-center italic">Loading projects…</p>
		{:then list}
			{#if list.length === 0}
				<p class="py-6 text-center italic">
					Couldn't reach GitHub right now. <a
						class="underline"
						href="https://github.com/jhechtf"
						target="_blank"
						rel="noopener">See my profile</a
					> instead.
				</p>
			{:else}
				<div
					class="grid gap-4 px-4 py-6 @xs/projects:grid-cols-1 @md/projects:grid-cols-2 @2xl/projects:grid-cols-3 @4xl/projects:grid-cols-4"
				>
					{#each list as project (project.id)}
						<article class="overflow-hidden rounded-lg border bg-zinc-100 p-5 shadow">
							<header class="mb-2 text-2xl font-semibold text-emerald-700">
								<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external GitHub URL -->
								<a
									href={project.url}
									class="hover:text-emerald-500 hover:underline"
									target="_blank"
									rel="noopener">{project.name}</a
								>
							</header>
							<p class="whitespace-break-spaces">
								{#if project.description}{project.description}{:else}<em>No description given</em
									>{/if}
							</p>
							{#if project.homepage}
								<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external GitHub URL -->
								<a
									href={project.homepage}
									class="inline-flex items-center gap-2 break-all"
									target="_blank"
									rel="noopener"
								>
									{project.homepage}
									<Icon path={mdiOpenInNew} />
								</a>
							{/if}
							<div class="inline-flex flex-wrap justify-center gap-2 p-2 md:flex-nowrap">
								{@render stat(mdiRecordCircleOutline, 'Open issues', project.openIssues)}
								{@render stat(mdiSourceFork, 'Forks', project.forks)}
							</div>
						</article>
					{/each}
				</div>
			{/if}
		{/await}
	</div>
</section>
