<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { buttonVariants, type ButtonVariants } from './variants';

	type ButtonProps = Omit<HTMLButtonAttributes, 'color'> & ButtonVariants;

	let { size, color, rounded, class: className, children, ...props }: ButtonProps = $props();
</script>

<button class={[buttonVariants({ size, color, rounded }), className]} {...props}>
	{@render children?.()}
</button>
