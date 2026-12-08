<script lang="ts">
	let {
		href,
		index,
		path,
		kicker,
		title,
		body,
		cta,
		tone = 'card'
	}: {
		href: string;
		index: string;
		path: string;
		kicker: string;
		title: string;
		body: string;
		cta: string;
		tone?: 'card' | 'card-2' | 'card-3';
	} = $props();

	const bg = {
		card: 'bg-site-card',
		'card-2': 'bg-site-card-2',
		'card-3': 'bg-site-card-3'
	};
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- callers pass resolve() output -->
<a
	{href}
	class={[
		'group flex flex-col gap-[29px] rounded-[14px] border border-transparent px-[26px] py-[25px] transition-colors hover:border-site-line',
		bg[tone]
	]}
>
	<span class="flex items-center font-mono text-[10px] leading-normal tracking-[0.05em]">
		<span class="flex-1 text-site-fg">{index}</span>
		<span class="text-site-muted">{path}</span>
	</span>
	<span class="flex flex-col gap-3">
		<span class="font-mono text-[10px] tracking-[0.05em] text-site-muted">{kicker}</span>
		<span class="text-[27px] leading-[1.45] font-medium tracking-[-0.03em] text-site-fg"
			>{title}</span
		>
		<span class="text-xs leading-[1.75] text-site-muted">{body}</span>
	</span>
	<span class="flex items-center leading-normal text-site-fg">
		<span class="flex-1 text-xs font-medium">{cta}</span>
		<span
			class="text-xl transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
			aria-hidden="true">↗</span
		>
	</span>
</a>
<!-- eslint-enable svelte/no-navigation-without-resolve -->
