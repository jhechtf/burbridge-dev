<!--
	Example post embed. Styles come from the --embed-* variables in app.css,
	so it fits both the plain and the terminal edition.
-->
<script lang="ts">
	import { untrack } from 'svelte';

	let {
		min = 30,
		max = 110,
		initial = 65
	}: { min?: number; max?: number; initial?: number } = $props();

	// The slider starts at `initial`, then belongs to the reader.
	let measure = $state(untrack(() => initial));
	const verdict = $derived(
		measure < 45 ? 'cramped' : measure <= 80 ? 'comfortable' : 'hard to track'
	);
</script>

<figure class="measure-demo not-prose">
	<label>
		<span>Line length: <strong>{measure}ch</strong> · {verdict}</span>
		<input type="range" {min} {max} bind:value={measure} />
	</label>
	<p style:max-width="{measure}ch">
		The web is at its best when someone made a choice on purpose. Line length is one of those small,
		quiet choices: too short and the eye hops, too long and it gets lost on the way back. Drag the
		slider and feel the difference.
	</p>
</figure>

<style>
	.measure-demo {
		margin: 2rem 0;
		padding: 1.25rem;
		border: 1px solid var(--embed-line);
		border-radius: 0.75rem;
		background: var(--embed-surface);
		color: var(--embed-fg);
		font-family: var(--embed-font);
	}

	label {
		display: grid;
		gap: 0.5rem;
		font-size: 0.8rem;
		color: var(--embed-muted);
	}

	strong {
		color: var(--embed-accent);
	}

	input {
		accent-color: var(--embed-accent);
	}

	p {
		margin: 1rem 0 0;
		line-height: 1.7;
		transition: max-width 120ms ease-out;
	}
</style>
