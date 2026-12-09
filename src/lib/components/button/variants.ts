import { cva, type VariantProps } from 'class-variance-authority';

/**
 * Shared look for `Button` and `Link`. `site:*` colors belong to the plain
 * edition (pill shaped, Plex Sans); `term:*` to the terminal (square, Plex Mono).
 */
export const buttonVariants = cva(
	'inline-flex items-center gap-2 border leading-normal whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2',
	{
		variants: {
			color: {
				site: 'border-site-accent bg-site-accent font-medium text-site-on-accent hover:border-site-fg hover:bg-site-fg focus-visible:outline-site-accent',
				'site:outline':
					'border-site-line text-site-fg hover:border-site-muted focus-visible:outline-site-accent',
				term: 'border-term-accent bg-term-accent font-mono font-medium text-term-on-accent hover:border-term-fg hover:bg-term-fg focus-visible:outline-term-accent',
				'term:outline':
					'border-term-line font-mono text-term-fg hover:border-term-accent hover:text-term-accent focus-visible:outline-term-accent'
			},
			size: {
				md: 'px-6 py-3.5 text-[13px]',
				sm: 'px-4 py-2.5 text-xs',
				xs: 'px-4 py-2 text-xs'
			},
			rounded: {
				full: 'rounded-full',
				none: 'rounded-none',
				sm: 'rounded-sm'
			}
		},
		defaultVariants: {
			size: 'md',
			rounded: 'full',
			color: 'site'
		}
	}
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;
