<script lang="ts">
	import { goto } from '$app/navigation';
	import { tick } from 'svelte';
	import { getSession } from '$lib/terminal/session.svelte';
	import { search, type SearchEntry } from '$lib/terminal/search';

	let { entries }: { entries: SearchEntry[] } = $props();

	const session = getSession();

	let query = $state('');
	let selected = $state(0);
	let input: HTMLInputElement | undefined = $state();

	const results = $derived(search(entries, query));

	$effect(() => {
		if (session.searchOpen) {
			session.mode = 'SEARCH';
			query = '';
			selected = 0;
			tick().then(() => input?.focus());
		}
	});

	function close() {
		session.searchOpen = false;
		session.mode = 'NORMAL';
	}

	function open(entry: SearchEntry | undefined) {
		if (!entry) return;
		close();
		if (entry.href.startsWith('/')) {
			// Entries are built from known /terminal routes.
			// eslint-disable-next-line svelte/no-navigation-without-resolve
			goto(entry.href);
		} else {
			window.open(entry.href, '_blank', 'noopener');
		}
	}

	function move(delta: number) {
		if (results.length === 0) return;
		selected = (selected + delta + results.length) % results.length;
	}

	function onkeydown(e: KeyboardEvent) {
		const down = e.key === 'ArrowDown' || (e.ctrlKey && (e.key === 'j' || e.key === 'n'));
		const up = e.key === 'ArrowUp' || (e.ctrlKey && (e.key === 'k' || e.key === 'p'));
		if (down || up) {
			e.preventDefault();
			move(down ? 1 : -1);
		} else if (e.key === 'Enter') {
			e.preventDefault();
			open(results[selected]);
		} else if (e.key === 'Escape') {
			e.preventDefault();
			close();
		}
	}

	const kinds = { post: 'post', project: 'repo', page: 'file' } as const;
</script>

{#if session.searchOpen}
	<div class="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[12vh]">
		<button
			type="button"
			class="absolute inset-0 cursor-default"
			aria-label="Close search"
			tabindex="-1"
			onclick={close}
		></button>
		<div
			role="dialog"
			aria-modal="true"
			aria-label="Search"
			class="relative w-full max-w-xl border border-term-help-line bg-term-help font-mono text-xs shadow-2xl"
		>
			<label class="flex items-center gap-3 border-b border-term-line px-4 py-3">
				<span class="text-term-accent">/</span>
				<input
					bind:this={input}
					bind:value={query}
					oninput={() => (selected = 0)}
					{onkeydown}
					type="text"
					autocomplete="off"
					spellcheck="false"
					placeholder="search posts, projects and files…"
					aria-controls="search-results"
					aria-activedescendant={results[selected] ? `search-${selected}` : undefined}
					class="flex-1 bg-transparent text-term-fg caret-term-accent outline-none placeholder:text-term-dim"
				/>
				<span class="text-[10px] text-term-dim">esc</span>
			</label>
			<ul id="search-results" role="listbox" class="max-h-[50vh] overflow-y-auto py-1">
				{#each results as entry, i (entry.href)}
					<li
						id="search-{i}"
						role="option"
						aria-selected={i === selected}
						class={['flex cursor-pointer gap-3 px-4 py-2', i === selected && 'bg-term-select']}
						onmousemove={() => (selected = i)}
						onclick={() => open(entry)}
						onkeydown={() => {}}
					>
						<span class="w-8 shrink-0 text-[10px] leading-5 text-term-dim">{kinds[entry.kind]}</span
						>
						<span class="flex min-w-0 flex-col">
							<span class={i === selected ? 'text-term-accent' : 'text-term-fg'}>{entry.label}</span
							>
							<span class="truncate text-[11px] text-term-muted">{entry.detail}</span>
						</span>
					</li>
				{:else}
					<li class="px-4 py-3 text-term-muted">no matches. try fewer letters.</li>
				{/each}
			</ul>
			<p class="border-t border-term-line px-4 py-2 text-[10px] text-term-dim">
				↑↓ or ctrl+j/k to move · enter to open
			</p>
		</div>
	</div>
{/if}
