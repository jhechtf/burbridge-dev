<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import type { Post } from '$lib/content/posts';
	import { SITE, SOCIALS } from '$lib/content/site';
	import { ROUTES } from '$lib/terminal/fs';
	import { getSession } from '$lib/terminal/session.svelte';

	let { posts, onnavigate }: { posts: Post[]; onnavigate?: () => void } = $props();

	const session = getSession();
	const path = $derived(page.url.pathname.replace(/\/+$/, '') || '/');
	const inWriting = $derived(path.startsWith(ROUTES.writing));

	const github = SOCIALS.find((s) => s.label === 'GitHub')!;

	const row =
		'block py-[7px] pl-[10px] text-xs leading-normal whitespace-pre hover:text-term-fg focus-visible:bg-term-select focus-visible:outline-none';
	const tone = (active: boolean) => (active ? 'text-term-fg' : 'text-term-muted');
</script>

<!-- eslint-disable svelte/no-useless-mustaches -- the leading spaces draw the tree; Svelte trims them from plain text -->
<nav
	aria-label="Files"
	class="flex h-full flex-col justify-between gap-10 overflow-y-auto px-[18px] pt-7 pb-6"
>
	<div class="flex flex-col gap-[30px]">
		<a
			href={resolve('/terminal')}
			onclick={onnavigate}
			class="flex flex-col gap-0.5 leading-normal"
		>
			<span class="text-[22px] font-semibold text-term-accent">dev / space</span>
			<span class="text-[10px] text-term-muted">a corner of the internet</span>
		</a>

		<div class="flex flex-col gap-1">
			<p class="text-[10px] leading-normal font-medium text-term-muted">EXPLORER</p>
			<a
				href={resolve('/terminal')}
				onclick={onnavigate}
				class="bg-term-select py-[9px] pl-[10px] text-xs leading-normal font-medium whitespace-pre text-term-accent"
				>⌄ ~/internet</a
			>
			<ul>
				<li>
					<a
						href={resolve('/terminal')}
						onclick={onnavigate}
						class={[row, tone(path === ROUTES.home)]}
						aria-current={path === ROUTES.home ? 'page' : undefined}>{'   ├─ readme.md'}</a
					>
				</li>
				<li>
					<a
						href={resolve('/terminal/writing')}
						onclick={onnavigate}
						class={[row, tone(path === ROUTES.writing)]}
						aria-current={path === ROUTES.writing ? 'page' : undefined}>{`   ├─ writing/`}</a
					>
					{#if inWriting}
						<ul>
							{#each posts as post, i (post.slug)}
								{@const href = resolve(`/terminal/writing/${post.slug}`)}
								<li>
									<a
										{href}
										onclick={onnavigate}
										title={post.title}
										class={[row, 'truncate', tone(path === href)]}
										aria-current={path === href ? 'page' : undefined}
										>{`   │  ${i === posts.length - 1 ? '└─' : '├─'} ${post.slug}.md`}</a
									>
								</li>
							{/each}
						</ul>
					{/if}
				</li>
				<li>
					<a
						href={resolve('/terminal/projects')}
						onclick={onnavigate}
						class={[row, tone(path === ROUTES.projects)]}
						aria-current={path === ROUTES.projects ? 'page' : undefined}>{'   ├─ projects/'}</a
					>
				</li>
				<li>
					<a
						href={resolve('/terminal/now')}
						onclick={onnavigate}
						class={[row, tone(path === ROUTES.now)]}
						aria-current={path === ROUTES.now ? 'page' : undefined}>{'   ├─ now.md'}</a
					>
				</li>
				<li>
					<button
						type="button"
						class={[row, tone(false), 'w-full cursor-pointer text-left']}
						title="Run ./contact.sh"
						onclick={() => {
							session.run('./contact.sh');
							onnavigate?.();
						}}>{'   └─ contact.sh'}</button
					>
				</li>
			</ul>
		</div>

		<div class="flex flex-col gap-[13px] text-xs leading-normal">
			<p class="text-[10px] font-medium text-term-muted">ELSEWHERE</p>
			<!-- eslint-disable svelte/no-navigation-without-resolve -- external and mailto URLs -->
			<a
				href={github.href}
				target="_blank"
				rel="noopener"
				class="whitespace-pre hover:text-term-accent">↗ GitHub</a
			>
			<a href="mailto:{SITE.email}" class="whitespace-pre hover:text-term-accent">↗ Email</a>
			<!-- eslint-enable svelte/no-navigation-without-resolve -->
			<a href={resolve('/rss.xml')} class="whitespace-pre hover:text-term-accent">↗ RSS feed</a>
			<a href={resolve('/')} class="whitespace-pre hover:text-term-accent">← Plain site</a>
		</div>
	</div>

	<div class="flex flex-col gap-[14px] text-[11px] leading-normal whitespace-nowrap">
		<p class="text-[10px] text-term-accent">[ PERSONAL WEBSITE ]</p>
		<p class="text-term-muted">Built with intention.<br />Best explored slowly.</p>
		<p class="text-term-dim">Light on pixels.<br />Heavy on curiosity.</p>
	</div>
</nav>
