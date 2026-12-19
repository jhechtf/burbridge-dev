<script lang="ts">
	import { resolve } from '$app/paths';
	import { ABOUT, NOW, SITE } from '$lib/content/site';
	import Link from '$components/link/link.svelte';
	import DestinationCard from '$components/site/destination-card.svelte';
	import PostRow from '$components/site/post-row.svelte';
	import SectionHeading from '$components/site/section-heading.svelte';
	import TerminalTeaser from '$components/site/terminal-teaser.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const wrap = 'mx-auto w-full max-w-[1440px] px-6 lg:px-22';
</script>

<svelte:head>
	<title>{SITE.name} · {SITE.domain}</title>
	<meta name="description" content="{SITE.name} builds for the web and writes as he goes." />
</svelte:head>

<section class="bg-site-hero">
	<div class={[wrap, 'flex flex-col gap-16.5 pt-19 pb-6']}>
		<div class="flex flex-col items-center gap-12 lg:flex-row lg:gap-18.5">
			<div class="flex min-w-0 flex-1 flex-col gap-6.5">
				<p class="font-mono text-[11px] tracking-[0.05em] text-site-fg">
					JIM BURBRIDGE / DEVELOPER &amp; WRITER
				</p>
				<h1
					class="text-5xl leading-[1.1] font-medium tracking-[-0.05em] text-site-fg sm:text-6xl lg:text-[80px]"
				>
					A little space to<br /><span class="text-site-accent">think &amp; build.</span>
				</h1>
				<p class="text-base leading-[1.7] text-site-muted">
					I’m Jim Burbridge. I build for the web and write as I go.<br />
					Part portfolio, part notebook, always a work in progress.
				</p>
				<div class="flex flex-wrap items-center gap-5.5">
					<Link href="#explore">Find your way around ↘</Link>
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- mailto URL -->
					<a
						href="mailto:{SITE.email}?subject=Hello&body={encodeURIComponent(
							"What's on your mind?"
						)}"
						class="text-[14px] text-site-fg hover:underline">Or just say hello ↗</a
					>
				</div>
			</div>
			<TerminalTeaser />
		</div>
		<div
			class="flex items-center font-mono text-[11px] leading-normal tracking-[0.05em] text-site-muted"
		>
			<p class="flex-1">BUILT WITH HUMOR. OPEN TO CURIOSITY.</p>
			<a href="#explore" class="hidden whitespace-pre hover:text-site-fg sm:inline"
				>SCROLL TO EXPLORE ↓</a
			>
		</div>
	</div>
</section>

<section id="explore" class="scroll-mt-4">
	<div class={[wrap, 'flex flex-col gap-[30px] py-[70px]']}>
		<SectionHeading kicker="01 / Make yourself at home" title="Follow your curiosity.">
			{#snippet aside()}
				<p class="text-[13px] text-site-muted">Three ways in. No wrong turns.</p>
			{/snippet}
		</SectionHeading>
		<div class="grid gap-5 md:grid-cols-3">
			<DestinationCard
				href={resolve('/writing')}
				index="01"
				path="/writing"
				kicker="THE JOURNAL"
				title="Read a little."
				body="Notes from the workbench: web development, small discoveries, and things worth sharing."
				cta="Explore the writing"
			/>
			<DestinationCard
				href={resolve('/projects')}
				index="02"
				path="/projects"
				kicker="THE WORKBENCH"
				title="See what’s growing."
				body="Useful little tools, ongoing experiments, and the occasional happy accident."
				cta="Browse the projects"
				tone="card-2"
			/>
			<DestinationCard
				href={resolve('/terminal')}
				index="03"
				path="/terminal"
				kicker="THE PLAYGROUND"
				title="Take the scenic route."
				body="The same curious corner of the internet. A more terminal-shaped way to explore it."
				cta="Enter the terminal"
				tone="card-3"
			/>
		</div>
	</div>
</section>

<section>
	<div class={[wrap, 'flex flex-col gap-[26px] pt-2 pb-[72px]']}>
		<SectionHeading kicker="02 / From the journal" title="A few things on my mind.">
			{#snippet aside()}
				<a href={resolve('/writing')} class="text-[13px] font-medium text-site-fg hover:underline"
					>All writing ↗</a
				>
			{/snippet}
		</SectionHeading>
		<div>
			{#each data.posts as post, i (post.slug)}
				<PostRow {post} index={i + 1} />
			{:else}
				<p class="border-t border-site-line py-6 text-site-muted">Nothing published yet.</p>
			{/each}
		</div>
	</div>
</section>

<section class="bg-site-about">
	<div class={[wrap, 'flex flex-col gap-10 py-[54px] lg:flex-row lg:items-center lg:gap-[100px]']}>
		<div class="flex shrink-0 flex-col gap-[18px] lg:w-[470px]">
			<p class="font-mono text-[10px] tracking-[0.05em] text-site-muted">
				03 / THE PERSON BEHIND THE PIXELS
			</p>
			<h2 class="text-4xl leading-[1.15] font-medium tracking-[-0.04em] md:text-[42px]">
				Always learning.<br />Usually tinkering.
			</h2>
		</div>
		<div class="flex flex-1 flex-col gap-5">
			<p class="text-base leading-normal">{ABOUT.short}</p>
			<ul class="flex flex-wrap gap-[9px]" aria-label="Current interests">
				{#each NOW as item (item)}
					<li class="rounded-full border border-site-chip px-3 py-[7px] text-[10px] leading-normal">
						{item}
					</li>
				{/each}
			</ul>
			<a href={resolve('/about')} class="text-xs font-medium hover:underline"
				>A little more about me ↗</a
			>
		</div>
	</div>
</section>
