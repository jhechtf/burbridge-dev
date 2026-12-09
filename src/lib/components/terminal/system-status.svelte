<script lang="ts">
	import { onMount } from 'svelte';
	import { getSession } from '$lib/terminal/session.svelte';

	const session = getSession();

	const MESSAGE = ['hello,', 'world.'];
	const BAR_CELLS = 12;

	// Types the greeting once. Server-rendered and reduced-motion users get the full text.
	let typed = $state(MESSAGE.join(' ').length);

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		typed = 0;
		const timer = setInterval(() => {
			typed += 1;
			if (typed >= MESSAGE.join(' ').length) clearInterval(timer);
		}, 90);
		return () => clearInterval(timer);
	});

	const lines = $derived.by(() => {
		const first = MESSAGE[0].slice(0, typed);
		const second = MESSAGE[1].slice(0, Math.max(0, typed - MESSAGE[0].length - 1));
		return [first, second];
	});

	const coffee = $derived(Math.round(session.coffee));
	const filled = $derived(Math.round((coffee / 100) * BAR_CELLS));
	const bar = $derived(`[${'█'.repeat(filled)}${'░'.repeat(BAR_CELLS - filled)}]`);
</script>

<aside
	class="flex w-full shrink-0 flex-col gap-4 border border-term-line bg-term-panel px-5 py-[18px] leading-normal md:w-[250px]"
	aria-label="System status"
>
	<p class="text-[10px] font-medium whitespace-pre text-term-accent">● SYSTEM STATUS</p>
	<pre class="font-mono text-sm leading-normal text-term-accent" aria-label="hello, world."><span
			aria-hidden="true"
			>{`     ┌──────────┐
     │ >_       │
     │  ${lines[0].padEnd(8)}│
     │  ${lines[1].padEnd(8)}│
     └──────────┘`}</span
		></pre>
	<dl class="grid grid-cols-[auto_1fr] gap-x-2 gap-y-[7px] text-[11px] text-term-muted">
		<dt>OS</dt>
		<dd>curiosity</dd>
		<dt>SHELL</dt>
		<dd>creative mode</dd>
		<dt>UPTIME</dt>
		<dd>always learning</dd>
	</dl>
	<button
		type="button"
		class="cursor-pointer text-left text-[10px] whitespace-pre text-term-warm hover:underline"
		title={coffee < 100 ? 'Refill (runs `coffee`)' : 'Full. For now.'}
		onclick={() => session.run('coffee')}
	>
		{bar}
		{coffee}% coffee
	</button>
</aside>
