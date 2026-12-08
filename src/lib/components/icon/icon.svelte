<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';

	type IconProps = {
		/** SVG path data, e.g. from `@mdi/js` */
		path: string;
		/** Size in `em`, so the icon scales with the surrounding font size. */
		size?: number;
		/** Accessible label. When omitted the icon is treated as decorative. */
		title?: string;
	} & Omit<SVGAttributes<SVGSVGElement>, 'viewBox'>;

	let { path, size = 1, title, ...props }: IconProps = $props();
</script>

<svg
	viewBox="0 0 24 24"
	width="{size}em"
	height="{size}em"
	fill="currentColor"
	role={title ? 'img' : undefined}
	aria-hidden={title ? undefined : 'true'}
	aria-label={title}
	{...props}
>
	{#if title}<title>{title}</title>{/if}
	<path d={path} />
</svg>
