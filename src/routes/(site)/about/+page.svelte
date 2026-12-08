<script lang="ts">
	import { ABOUT, NOW, SITE, SOCIALS } from '$lib/content/site';
</script>

<svelte:head>
	<title>About · {SITE.domain}</title>
</svelte:head>

<section class="mx-auto flex w-full max-w-[760px] flex-col gap-8 px-6 pt-12 pb-[72px]">
	<div class="flex flex-col gap-[18px]">
		<p class="font-mono text-[10px] tracking-[0.05em] text-site-muted">
			THE PERSON BEHIND THE PIXELS
		</p>
		<h1 class="text-4xl leading-[1.15] font-medium tracking-[-0.04em] md:text-[42px]">
			Always learning.<br />Usually tinkering.
		</h1>
	</div>

	{#each ABOUT.long as paragraph (paragraph)}
		<p class="text-base leading-[1.7]">{paragraph}</p>
	{/each}

	<div class="flex flex-col gap-3">
		<h2 class="font-mono text-[10px] tracking-[0.05em] text-site-muted">RIGHT NOW</h2>
		<ul class="flex flex-wrap gap-[9px]">
			{#each NOW as item (item)}
				<li class="rounded-full border border-site-chip px-3 py-[7px] text-[11px]">{item}</li>
			{/each}
		</ul>
	</div>

	<div class="flex flex-col gap-3">
		<h2 class="font-mono text-[10px] tracking-[0.05em] text-site-muted">ELSEWHERE</h2>
		<ul class="flex flex-wrap gap-x-6 gap-y-2 text-[13px]">
			{#each SOCIALS as link (link.href)}
				<li>
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external profile URL -->
					<a href={link.href} target="_blank" rel="noopener" class="hover:underline"
						>{link.label} ↗</a
					>
				</li>
			{/each}
		</ul>
	</div>
</section>
