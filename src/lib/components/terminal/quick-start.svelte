<script lang="ts">
	import { getSession } from '$lib/terminal/session.svelte';
	import Kbd from './kbd.svelte';

	const session = getSession();

	const moves = [
		[
			{ keys: ['Ctrl + J', 'J'], label: 'Next section' },
			{ keys: ['j'], label: 'Next item' }
		],
		[
			{ keys: ['Ctrl + K', 'K'], label: 'Previous section' },
			{ keys: ['k'], label: 'Previous item' }
		]
	];

	const commands = [
		{ name: ':home', summary: 'Back to the top' },
		{ name: ':writing', summary: 'Browse the blog' },
		{ name: ':projects', summary: 'Explore projects' },
		{ name: ':help', summary: 'Show this guide' }
	];
</script>

<section
	data-nav-section
	aria-labelledby="quick-start-title"
	class="flex flex-col gap-[18px] border border-term-help-line bg-term-help px-[22px] py-[19px]"
>
	<div class="flex items-center gap-[14px] leading-normal">
		<span class="text-[11px] font-medium text-term-accent">[ ? ]</span>
		<h2 id="quick-start-title" class="flex-1 text-[11px] font-medium text-term-accent">
			QUICK START / VIM-INSPIRED NAVIGATION
		</h2>
		<span class="hidden text-[10px] text-term-soft sm:inline">KEYBOARD FIRST</span>
		<button
			type="button"
			class="cursor-pointer px-1 text-xs text-term-soft hover:text-term-fg"
			aria-label="Hide the quick start (press ? to bring it back)"
			onclick={() => {
				session.toggleHelp(false);
				session.persist();
			}}>×</button
		>
	</div>

	<div class="flex flex-col gap-[28px] lg:flex-row">
		<div class="flex flex-1 flex-col gap-[14px] lg:border-r lg:border-term-line-2 lg:pr-[26px]">
			<p class="text-xs leading-normal font-medium">
				Sections first. Items second. No mouse needed.
			</p>
			<div class="grid gap-[9px] sm:grid-cols-2 sm:gap-x-5">
				{#each moves as column, c (c)}
					<div class="flex flex-col gap-[9px]">
						{#each column as move (move.label)}
							<div class="flex items-center gap-[10px] text-[11px]">
								<Kbd>{move.keys[0]}</Kbd>
								{#if move.keys[1]}<span class="text-term-dim">or</span><Kbd>{move.keys[1]}</Kbd
									>{/if}
								<span>{move.label}</span>
							</div>
						{/each}
					</div>
				{/each}
			</div>
			<p class="text-[10px] leading-normal whitespace-pre-wrap text-term-soft">
				Enter opens an item · : enters a command · / searches · gg / G jump · ? toggles this
			</p>
		</div>

		<div class="flex shrink-0 flex-col gap-[7px] leading-normal lg:w-[294px]">
			<p class="text-[10px] font-medium text-term-soft">COMMANDS</p>
			{#each commands as command (command.name)}
				<button
					type="button"
					data-nav-item
					class="flex cursor-pointer items-center gap-[14px] text-left text-[11px] hover:bg-term-select"
					onclick={() => session.run(command.name)}
				>
					<span class="w-[78px] font-medium text-term-accent">{command.name}</span>
					<span class="flex-1 text-term-soft">{command.summary}</span>
				</button>
			{/each}
		</div>
	</div>
</section>
