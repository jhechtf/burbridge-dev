<script lang="ts">
	import { tick } from 'svelte';
	import { formatCwd } from '$lib/terminal/fs';
	import { getSession } from '$lib/terminal/session.svelte';
	import OutputLine from './output-line.svelte';

	const session = getSession();

	let value = $state('');
	let focused = $state(false);
	let input: HTMLInputElement;
	let outputEl: HTMLDivElement | undefined = $state();
	/** Position while stepping through history; `null` when editing a fresh line. */
	let historyIndex: number | null = null;
	let draft = '';

	const cwd = $derived(formatCwd(session.env.cwd));

	session.registerPrompt((prefill) => {
		if (prefill !== undefined) value = prefill;
		input.focus();
		syncMode();
	});

	function syncMode() {
		if (!focused) return;
		session.mode = value.startsWith(':') ? 'COMMAND' : 'INSERT';
	}

	// Keep the newest output in view.
	$effect(() => {
		void session.output.length;
		if (outputEl) tick().then(() => outputEl?.scrollTo({ top: outputEl.scrollHeight }));
	});

	function submit() {
		const line = value;
		value = '';
		historyIndex = null;
		session.run(line);
		syncMode();
	}

	function stepHistory(delta: 1 | -1) {
		const { history } = session;
		if (history.length === 0) return;
		if (historyIndex === null) {
			if (delta > 0) return;
			draft = value;
			historyIndex = history.length;
		}
		historyIndex = Math.min(history.length, Math.max(0, historyIndex + delta));
		value = historyIndex === history.length ? draft : history[historyIndex];
		if (historyIndex === history.length) historyIndex = null;
		tick().then(() => input.setSelectionRange(value.length, value.length));
	}

	function onkeydown(e: KeyboardEvent) {
		if (e.key === 'Enter') {
			e.preventDefault();
			submit();
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			stepHistory(-1);
		} else if (e.key === 'ArrowDown') {
			e.preventDefault();
			stepHistory(1);
		} else if (e.key === 'Tab') {
			e.preventDefault();
			value = session.complete(value);
		} else if (e.ctrlKey && e.key === 'l') {
			e.preventDefault();
			session.output = [];
		} else if (e.ctrlKey && e.key === 'c') {
			if (input.selectionStart !== input.selectionEnd) return; // let copy work
			e.preventDefault();
			session.print(`${value}^C`, cwd, []);
			value = '';
		}
	}
</script>

<div class="border-t border-term-line">
	{#if session.output.length > 0}
		<div class="flex items-center justify-between pt-2 text-[10px] text-term-dim">
			<span>output</span>
			<span class="flex gap-3">
				<button
					type="button"
					class="cursor-pointer hover:text-term-fg"
					onclick={() => (session.outputOpen = !session.outputOpen)}
					aria-expanded={session.outputOpen}>[ {session.outputOpen ? 'hide' : 'show'} ]</button
				>
				<button
					type="button"
					class="cursor-pointer hover:text-term-fg"
					onclick={() => (session.output = [])}>[ clear ]</button
				>
			</span>
		</div>
		{#if session.outputOpen}
			<div
				bind:this={outputEl}
				class="max-h-[34vh] overflow-y-auto py-2 text-xs leading-normal"
				role="log"
				aria-live="polite"
				aria-label="Shell output"
			>
				{#each session.output as entry (entry.id)}
					<div class="py-1">
						{#if entry.input}
							<p class="whitespace-pre-wrap">
								<span class="font-medium text-term-accent">visitor@dev:{entry.cwd}$</span>
								{entry.input}
							</p>
						{/if}
						{#each entry.lines as line, i (i)}
							<OutputLine {line} />
						{/each}
					</div>
				{/each}
			</div>
		{/if}
	{/if}

	<form
		class="flex items-center gap-3 pt-3 pb-1 leading-normal"
		onsubmit={(e) => {
			e.preventDefault();
			submit();
		}}
	>
		<label
			for="terminal-prompt"
			class="shrink-0 text-xs font-medium whitespace-nowrap text-term-accent"
			>visitor@dev:{cwd}$</label
		>
		<span class="relative flex min-w-0 flex-1 items-center">
			<input
				bind:this={input}
				bind:value
				id="terminal-prompt"
				type="text"
				autocomplete="off"
				autocapitalize="off"
				spellcheck="false"
				enterkeyhint="go"
				aria-describedby="terminal-prompt-hint"
				class="peer w-full bg-transparent text-xs text-term-fg caret-term-accent outline-none placeholder:text-term-fg"
				placeholder={focused ? '' : 'let’s build something good.'}
				{onkeydown}
				oninput={syncMode}
				onfocus={() => {
					focused = true;
					syncMode();
				}}
				onblur={() => {
					focused = false;
					session.mode = session.searchOpen ? 'SEARCH' : 'NORMAL';
				}}
			/>
			{#if !focused && !value}
				<span
					class="pointer-events-none absolute left-[28ch] animate-blink text-xs text-term-accent motion-reduce:animate-none"
					aria-hidden="true">▌</span
				>
			{/if}
		</span>
		<button
			type="button"
			class="hidden shrink-0 cursor-pointer text-[11px] text-term-muted hover:text-term-fg sm:inline"
			onclick={() => session.run('./contact.sh')}>[ get in touch ↗ ]</button
		>
	</form>
	<p id="terminal-prompt-hint" class="sr-only">
		A small shell. Type help and press Enter to list commands. Tab completes, arrow keys browse
		history.
	</p>
	{#if session.completions.length > 0}
		<p class="pb-1 text-[11px] whitespace-pre-wrap text-term-muted">
			{session.completions.join('   ')}
		</p>
	{/if}
</div>
