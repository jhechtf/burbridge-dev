<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { SITE } from '$lib/content/site';

	const links = [
		{ label: 'Writing', href: resolve('/writing') },
		{ label: 'Projects', href: resolve('/projects') },
		{ label: 'About', href: resolve('/about') }
	];

	const isActive = (href: string) => page.url.pathname.startsWith(href);
</script>

<header class="bg-site-bg">
	<nav
		class="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-[34px] gap-y-3 px-6 py-[27px] lg:px-22"
		aria-label="Main"
	>
		<a
			href={resolve('/')}
			class="flex-1 text-[22px] leading-normal font-semibold tracking-[-0.03em] text-site-fg"
		>
			{SITE.domain}
		</a>
		<ul class="flex items-center gap-6 text-[13px] sm:gap-[34px]">
			{#each links as link (link.href)}
				<li>
					<!-- eslint-disable svelte/no-navigation-without-resolve -- resolved in `links` above -->
					<a
						href={link.href}
						class={[
							'text-site-fg underline-offset-4 hover:underline',
							isActive(link.href) && 'underline'
						]}
						aria-current={isActive(link.href) ? 'page' : undefined}>{link.label}</a
					>
					<!-- eslint-enable svelte/no-navigation-without-resolve -->
				</li>
			{/each}
		</ul>
		<a
			href={resolve('/terminal')}
			class="rounded-full border border-site-line px-4 py-[9px] font-mono text-xs whitespace-pre text-site-fg transition-colors hover:border-site-accent hover:text-site-accent"
			>&gt;_ Terminal</a
		>
	</nav>
</header>
