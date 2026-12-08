<script lang="ts">
	import { afterNavigate, goto } from '$app/navigation';
	import { page } from '$app/state';
	import Explorer from '$components/terminal/explorer.svelte';
	import Prompt from '$components/terminal/prompt.svelte';
	import SearchPalette from '$components/terminal/search-palette.svelte';
	import StatusBar from '$components/terminal/status-bar.svelte';
	import Tabs from '$components/terminal/tabs.svelte';
	import type { Project } from '$lib/server/github';
	import { buildFs, cwdFromPathname, labelForPath, ROUTES } from '$lib/terminal/fs';
	import { createKeymap } from '$lib/terminal/keymap';
	import type { SearchEntry } from '$lib/terminal/search';
	import { setSession, TerminalSession } from '$lib/terminal/session.svelte';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();

	let projects = $state<Project[] | null>(null);
	$effect(() => {
		let current = true;
		data.projects.then((list) => {
			if (current) projects = list;
		});
		return () => (current = false);
	});

	const fs = $derived(buildFs(data.posts, projects));
	const cwd = $derived(cwdFromPathname(page.url.pathname));

	const session = setSession(
		new TerminalSession({
			// Every goto target comes from the shell's own /terminal routes or `/`.
			// eslint-disable-next-line svelte/no-navigation-without-resolve
			navigate: (href) => goto(href),
			env: () => ({ fs, cwd })
		})
	);

	let scroller: HTMLDivElement | undefined = $state();
	let main: HTMLElement | undefined = $state();
	let scroll = $state<number | null>(0);
	let drawerOpen = $state(false);

	function updateScroll() {
		if (!scroller) return;
		const max = scroller.scrollHeight - scroller.clientHeight;
		scroll = max <= 4 ? null : Math.round((scroller.scrollTop / max) * 100);
	}

	afterNavigate(() => {
		session.openTab({
			href: page.url.pathname.replace(/\/+$/, '') || ROUTES.home,
			label: labelForPath(page.url.pathname)
		});
		session.persist();
		drawerOpen = false;
		scroller?.scrollTo({ top: 0 });
		updateScroll();
	});

	// Coffee drains slowly while you read. `coffee` refills it.
	$effect(() => {
		const timer = setInterval(() => {
			session.drinkCoffee();
			session.persist();
		}, 30_000);
		return () => clearInterval(timer);
	});

	const onkeydown = createKeymap({
		root: () => main,
		scroller: () => scroller,
		command: () => session.focusPrompt(':'),
		insert: () => session.focusPrompt(),
		search: () => (session.searchOpen = true),
		help: () => {
			session.toggleHelp();
			session.persist();
			if (session.helpVisible) scroller?.scrollTo({ top: 0, behavior: 'smooth' });
		},
		escape: () => {
			session.searchOpen = false;
			session.mode = 'NORMAL';
			drawerOpen = false;
		}
	});

	const searchEntries = $derived<SearchEntry[]>([
		{
			kind: 'page',
			label: 'readme.md',
			detail: 'home · small tools, deep rabbit holes',
			href: ROUTES.home
		},
		{ kind: 'page', label: 'writing/', detail: `${data.posts.length} posts`, href: ROUTES.writing },
		{ kind: 'page', label: 'projects/', detail: 'things I’m building', href: ROUTES.projects },
		{ kind: 'page', label: 'now.md', detail: 'what I’m up to', href: ROUTES.now },
		...data.posts.map<SearchEntry>((p) => ({
			kind: 'post',
			label: p.title,
			detail: `/${p.tag} · ${p.summary}`,
			href: `${ROUTES.writing}/${p.slug}`
		})),
		...(projects ?? []).map<SearchEntry>((p) => ({
			kind: 'project',
			label: p.name,
			detail: p.description ?? p.language ?? '',
			href: p.url
		}))
	]);
</script>

<svelte:window {onkeydown} />

<svelte:head>
	<title>{labelForPath(page.url.pathname)} · ~/internet</title>
</svelte:head>

<div class="term-theme h-dvh bg-term-bg font-mono text-term-fg md:p-6">
	<div
		class="relative flex h-full flex-col overflow-hidden border-term-edge bg-term-window md:rounded-lg md:border"
	>
		<header
			class="flex shrink-0 items-center gap-3 bg-term-title px-4 py-3 leading-normal md:px-[22px] md:py-4"
		>
			<button
				type="button"
				class="cursor-pointer text-[13px] text-term-muted md:hidden"
				aria-expanded={drawerOpen}
				aria-controls="terminal-explorer"
				onclick={() => (drawerOpen = !drawerOpen)}>{drawerOpen ? '✕ files' : '☰ files'}</button
			>
			<span class="hidden text-[13px] whitespace-pre text-term-muted md:inline" aria-hidden="true"
				>● ● ●</span
			>
			<p class="min-w-0 flex-1 truncate text-xs whitespace-pre text-term-muted">
				~/internet — a personal workspace
			</p>
			<p class="hidden text-[11px] whitespace-pre text-term-accent sm:block">
				{`UTF-8   /   ${projects === null ? 'SYNCING' : 'ONLINE'}`}
			</p>
		</header>

		<div class="relative flex min-h-0 flex-1">
			<aside
				id="terminal-explorer"
				class={[
					'w-[232px] shrink-0 border-r border-term-line bg-term-side',
					drawerOpen ? 'absolute inset-y-0 left-0 z-20 block shadow-2xl' : 'hidden md:block'
				]}
			>
				<Explorer posts={data.posts} onnavigate={() => (drawerOpen = false)} />
			</aside>

			<div class="flex min-w-0 flex-1 flex-col px-4 pt-[26px] md:px-9">
				<Tabs />
				<div
					bind:this={scroller}
					onscroll={updateScroll}
					class="min-h-0 flex-1 overflow-y-auto py-8 [scrollbar-color:var(--color-term-line)_transparent]"
				>
					<main bind:this={main} class="flex flex-col gap-8">
						{@render children()}
					</main>
				</div>
				<Prompt />
			</div>
		</div>

		<StatusBar
			{scroll}
			ontop={() => {
				scroller?.scrollTo({ top: 0, behavior: 'smooth' });
			}}
		/>
	</div>
</div>

<SearchPalette entries={searchEntries} />
