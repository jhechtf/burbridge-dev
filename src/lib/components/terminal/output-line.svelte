<script lang="ts">
	import type { Line, Tone } from '$lib/terminal/fs';

	let { line, navItem = false }: { line: Line; navItem?: boolean } = $props();

	const tones: Record<Tone, string> = {
		fg: 'text-term-fg',
		muted: 'text-term-muted',
		dim: 'text-term-dim',
		accent: 'text-term-accent',
		warm: 'text-term-warm',
		error: 'text-[#f0a08a]'
	};

	const external = $derived(!!line.href && !line.href.startsWith('/'));
</script>

{#if line.href}
	<!-- eslint-disable svelte/no-navigation-without-resolve -- built by the shell from known routes and URLs -->
	<a
		href={line.href}
		target={external ? '_blank' : undefined}
		rel={external ? 'noopener' : undefined}
		data-nav-item={navItem ? '' : undefined}
		class={[
			'block whitespace-pre-wrap underline-offset-4 hover:underline',
			tones[line.tone ?? 'fg']
		]}>{line.text || ' '}</a
	>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
{:else}
	<p class={['whitespace-pre-wrap', tones[line.tone ?? 'fg']]}>{line.text || ' '}</p>
{/if}
