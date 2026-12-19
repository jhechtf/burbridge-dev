<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<a
	href={resolve('/terminal')}
	class="group flex w-full shrink-0 flex-col gap-5 rounded-[18px] border border-site-raised-line bg-site-raised p-[23px] transition-colors hover:border-site-accent lg:w-[408px]"
>
	<span class="font-mono text-[11px] tracking-[0.05em] text-site-fg"
		>SOMETHING A LITTLE DIFFERENT</span
	>
	<span class="flex flex-col gap-6.25 rounded-[10px] bg-site-inset px-6 pt-3.75 pb-6">
		<span class="flex items-center font-mono text-[9px] leading-normal" aria-hidden="true">
			<span class="flex-1 text-site-accent/80">● ● ●</span>
			<span class="text-site-muted">~/a-small-idea</span>
		</span>
		<span
			class="text-[34px] leading-[1.45] font-medium tracking-[-0.03em] text-balance text-site-fg"
		>
			Learn about me how I learned computers
		</span>
		<span class="flex flex-col gap-2 font-mono leading-normal">
			<span class="text-[11px] text-site-accent">visitor@burbridge.dev:~$ explore</span>
			<span class="text-[9px] whitespace-pre text-site-muted"
				>→ writing → projects → curiosities</span
			>
		</span>
	</span>
	<span class="flex items-center leading-normal text-site-fg">
		<span class="flex-1 text-xs font-medium">Prefer the scenic route?</span>
		<span class="text-[11px] underline-offset-4 group-hover:underline">Try the terminal ↗</span>
	</span>
</a>
