<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Post } from '$lib/content/posts';

	let { post, index }: { post: Post; index: number } = $props();
</script>

<a
	href={resolve(`/writing/${post.slug}`)}
	class="group flex items-center gap-4 border-t border-site-line py-[23px] leading-normal sm:gap-[28px]"
>
	<span class="font-mono text-[10px] tracking-[0.05em] text-site-muted">
		{String(index).padStart(2, '0')}
	</span>
	<span class="flex min-w-0 flex-1 flex-col gap-[5px]">
		<span class="font-mono text-[10px] tracking-[0.05em] text-site-muted uppercase">
			{post.category}
		</span>
		<span
			class="text-xl font-medium tracking-[-0.02em] text-site-fg underline-offset-4 group-hover:underline md:text-2xl"
		>
			{post.title}
		</span>
	</span>
	<span class="hidden font-mono text-[10px] tracking-[0.05em] text-site-muted sm:inline">
		{post.readingMinutes} min read
	</span>
	<span
		class="text-[21px] text-site-fg transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
		aria-hidden="true">↗</span
	>
</a>
