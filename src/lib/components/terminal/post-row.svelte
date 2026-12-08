<script lang="ts">
	import { resolve } from '$app/paths';
	import { formatDate, type Post } from '$lib/content/posts';

	let { post, index, long = false }: { post: Post; index: number; long?: boolean } = $props();
</script>

<a
	href={resolve(`/terminal/writing/${post.slug}`)}
	data-nav-item
	class="group flex items-center gap-4 border-b border-term-line py-[15px] leading-normal sm:gap-5"
>
	<span class="text-[11px] text-term-dim">{String(index).padStart(3, '0')}</span>
	{#if long}
		<span class="hidden w-[90px] shrink-0 text-[10px] text-term-muted uppercase md:inline"
			>{formatDate(post.date)}</span
		>
	{/if}
	<span class="min-w-0 flex-1 text-[13px] font-medium group-hover:text-term-accent"
		>{post.title}</span
	>
	<span class="hidden w-[106px] shrink-0 text-[10px] text-term-muted sm:inline">/{post.tag}</span>
	<span class="shrink-0 text-[10px] whitespace-nowrap text-term-muted"
		>{post.readingMinutes} min</span
	>
	<span class="text-[15px] text-term-accent" aria-hidden="true">↗</span>
</a>
