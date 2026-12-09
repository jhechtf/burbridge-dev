<script lang="ts">
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import { buttonVariants, type ButtonVariants } from '../button/variants';

	type LinkProps = Omit<HTMLAnchorAttributes, 'color'> & ButtonVariants;

	let { size, color, rounded, class: className, children, ...props }: LinkProps = $props();
</script>

<a class={[buttonVariants({ size, color, rounded }), className]} {...props}>
	{@render children?.()}
</a>
