<script lang="ts">
	import { SITE } from '$lib/content/site';
	import PostRow from '$components/site/post-row.svelte';
	import SectionHeading from '$components/site/section-heading.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Writing · {SITE.domain}</title>
</svelte:head>

<section
	class="mx-auto flex w-full max-w-[1440px] flex-col gap-[26px] px-6 pt-12 pb-[72px] lg:px-22"
>
	<SectionHeading kicker="The journal" title="Writing" level={1}>
		{#snippet aside()}
			<p class="text-[13px] text-site-muted">
				{data.posts.length}
				{data.posts.length === 1 ? 'post' : 'posts'}, newest first.
			</p>
		{/snippet}
	</SectionHeading>
	<div>
		{#each data.posts as post, i (post.slug)}
			<PostRow {post} index={i + 1} />
		{:else}
			<p class="border-t border-site-line py-6 text-site-muted">Nothing published yet.</p>
		{/each}
	</div>
</section>
