<script lang="ts">
	import { resolve } from '$app/paths';
	import { formatDate, type Post } from '$lib/content/posts';

	let { post, index = 1 }: { post: Post; index?: number } = $props();
</script>

<a
	href={resolve(`/terminal/writing/${post.slug}`)}
	data-nav-item
	class="group flex flex-col gap-4 border border-term-warm-line bg-term-warm-bg p-6 leading-normal transition-colors hover:border-term-warm sm:flex-row sm:items-center sm:gap-[26px]"
>
	<span
		class="flex shrink-0 flex-row items-end gap-3 font-medium text-term-warm sm:w-[98px] sm:flex-col sm:items-start sm:gap-2"
	>
		<span class="text-[46px] leading-none">{String(index).padStart(3, '0')}</span>
		<span class="text-[10px]">FEATURED<br />ESSAY</span>
	</span>
	<span class="flex min-w-0 flex-1 flex-col gap-[10px]">
		<span class="text-xl font-medium md:text-[27px]">{post.title}</span>
		<span class="max-w-[60ch] text-xs text-term-muted">{post.summary}</span>
		<span class="text-[10px] whitespace-pre-wrap text-term-warm uppercase"
			>{`${formatDate(post.date)}  ·  ${post.readingMinutes} min read  ·  /${post.tag}`}</span
		>
	</span>
	<span
		class="hidden text-[28px] text-term-warm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:inline"
		aria-hidden="true">↗</span
	>
</a>
