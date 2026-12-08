<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { getSession } from '$lib/terminal/session.svelte';

	const session = getSession();
	const path = $derived(page.url.pathname.replace(/\/+$/, '') || '/');

	function close(href: string) {
		const next = session.closeTab(href, path);
		session.persist();
		// Tab hrefs are always /terminal routes, built by the layout.
		// eslint-disable-next-line svelte/no-navigation-without-resolve
		if (next) goto(next);
	}
</script>

<div
	class="flex items-start gap-6 border-b border-term-line pb-[15px] text-xs leading-normal"
	role="tablist"
	aria-label="Open files"
>
	<div class="flex min-w-0 flex-1 gap-6 overflow-x-auto [scrollbar-width:none]">
		{#each session.tabs as tab (tab.href)}
			{@const active = tab.href === path}
			<span class="group flex shrink-0 items-center gap-2 whitespace-pre">
				<!-- eslint-disable svelte/no-navigation-without-resolve -- built from /terminal routes -->
				<a
					href={tab.href}
					role="tab"
					aria-selected={active}
					class={active ? 'font-medium text-term-accent' : 'text-term-muted hover:text-term-fg'}
					>{active ? `▣  ${tab.label}` : tab.label}</a
				>
				<!-- eslint-enable svelte/no-navigation-without-resolve -->
				{#if session.tabs.length > 1}
					<button
						type="button"
						aria-label="Close {tab.label}"
						class={[
							'cursor-pointer px-1 hover:text-term-fg',
							active
								? 'text-term-accent'
								: 'text-term-dim opacity-0 group-hover:opacity-100 focus-visible:opacity-100'
						]}
						onclick={() => close(tab.href)}>×</button
					>
				{/if}
			</span>
		{/each}
	</div>
	<button
		type="button"
		class="hidden shrink-0 cursor-pointer text-[11px] text-term-muted hover:text-term-fg sm:inline"
		onclick={() => (session.searchOpen = true)}>[ / ] search</button
	>
	<a href={resolve('/')} class="shrink-0 text-[11px] text-term-muted hover:text-term-fg sm:hidden"
		>exit</a
	>
</div>
