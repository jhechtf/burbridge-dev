<script lang="ts">
	import { resolve } from '$app/paths';
	import { SITE, SOCIALS } from '$lib/content/site';
	import Link from '$components/link/link.svelte';

	const github = SOCIALS.find((s) => s.label === 'GitHub')!;
</script>

<footer class="bg-site-bg">
	<div class="mx-auto flex max-w-[1440px] flex-col gap-[46px] px-6 pt-[55px] pb-[26px] lg:px-22">
		<div class="flex flex-wrap items-center justify-between gap-6">
			<div class="flex flex-col gap-1">
				<h2
					class="text-3xl leading-[1.3] font-medium tracking-[-0.04em] text-site-fg md:text-[38px]"
				>
					Good things start with a hello.
				</h2>
				<p class="text-[13px] text-site-muted">
					An interesting idea, a shared rabbit hole, or just a friendly wave.
				</p>
			</div>
			<Link
				href={`mailto:${SITE.email}?subject=${encodeURIComponent('Chatting')}&body=${encodeURIComponent("What's on your mind?")}`}
				>Let’s talk ↗</Link
			>
		</div>

		<div
			class="flex flex-wrap items-center gap-x-[26px] gap-y-3 border-t border-site-line pt-6 leading-normal"
		>
			<a
				href={resolve('/')}
				class="text-xl font-semibold tracking-[-0.03em] whitespace-nowrap text-site-fg"
				>{SITE.domain}</a
			>
			<p class="min-w-48 flex-1 text-[10px] text-site-muted">
				{SITE.tagline} &copy; 2026 {SITE.name}.
			</p>
			<!-- eslint-disable svelte/no-navigation-without-resolve -- external and mailto URLs -->
			<a
				href={github.href}
				class="text-[11px] text-site-fg hover:underline"
				target="_blank"
				rel="noopener">GitHub ↗</a
			>
			<a href="mailto:{SITE.email}" class="text-[11px] text-site-fg hover:underline">Email ↗</a>
			<!-- eslint-enable svelte/no-navigation-without-resolve -->
			<a href={resolve('/rss.xml')} class="text-[11px] text-site-fg hover:underline">RSS ↗</a>
			<a
				href="#top"
				class="font-mono text-[10px] tracking-[0.05em] text-site-muted hover:text-site-fg"
				>BACK TO TOP ↑</a
			>
		</div>
	</div>
</footer>
