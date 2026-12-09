<script lang="ts">
	import type { Project } from '$lib/server/github';

	let { project }: { project: Project } = $props();

	const meta = $derived([project.language, project.topics[0]].filter(Boolean).join('  /  '));
</script>

<article
	class="flex flex-col gap-4 rounded-[14px] bg-site-card px-[26px] py-[25px] text-site-fg transition-colors hover:bg-site-card-3"
>
	<h3 class="flex items-center text-xl font-medium tracking-[-0.02em]">
		<!-- eslint-disable svelte/no-navigation-without-resolve -- external GitHub URL -->
		<a href={project.url} target="_blank" rel="noopener" class="flex-1 hover:underline"
			>{project.name}</a
		>
		<!-- eslint-enable svelte/no-navigation-without-resolve -->
		<span aria-hidden="true">↗</span>
	</h3>
	<p class="flex-1 text-[13px] leading-[1.7] text-site-muted">
		{project.description ?? 'No description given.'}
	</p>
	{#if project.homepage}
		<!-- eslint-disable svelte/no-navigation-without-resolve -- external project URL -->
		<a
			href={project.homepage}
			target="_blank"
			rel="noopener"
			class="text-xs break-all text-site-accent hover:underline">{project.homepage}</a
		>
		<!-- eslint-enable svelte/no-navigation-without-resolve -->
	{/if}
	<p class="flex items-center font-mono text-[10px] tracking-[0.05em] text-site-muted">
		<span class="flex-1 whitespace-pre">{meta || 'Code'}</span>
		<span title="Stars">★ {project.stars}</span>
	</p>
</article>
