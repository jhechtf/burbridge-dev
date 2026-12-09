<script lang="ts">
	import type { Project } from '$lib/server/github';

	let { project }: { project: Project } = $props();

	const meta = $derived([project.language, project.topics[0]].filter(Boolean));
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- external GitHub URL -->
<a
	href={project.url}
	target="_blank"
	rel="noopener"
	data-nav-item
	class="group flex flex-col gap-[15px] border border-term-line bg-term-panel p-5 leading-normal transition-colors hover:border-term-accent"
>
	<span class="flex items-center text-[17px]">
		<span class="min-w-0 flex-1 truncate font-medium">{project.name}</span>
		<span class="text-term-accent" aria-hidden="true">↗</span>
	</span>
	<span class="flex-1 text-[11px] text-term-muted"
		>{project.description ?? 'No description given.'}</span
	>
	<span class="flex items-center gap-3 text-[10px]">
		<span class="min-w-0 flex-1 truncate whitespace-pre text-term-accent"
			>{meta.length ? meta.join('  /  ') : 'code'}</span
		>
		<span class="text-term-muted" title="Stars">★ {project.stars}</span>
	</span>
</a>
<!-- eslint-enable svelte/no-navigation-without-resolve -->
