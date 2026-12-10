/**
 * Content shared by both editions of the site. Edit here, and the plain site,
 * the terminal and the shell's virtual files all pick it up.
 */

export const SITE = {
	name: 'Jim Burbridge',
	domain: 'jim.burbridge.dev',
	tagline: 'A small, independent corner of the web.',
	url: 'https://jim.burbridge.dev',
	// TODO: confirm the public contact address before launch.
	email: 'hello@burbridge.dev',
	githubUser: 'jhechtf'
} as const;

export interface SocialLink {
	label: string;
	href: string;
}

/** Shown in the plain footer and the terminal's ELSEWHERE list (first three) and by `contact`. */
export const SOCIALS: SocialLink[] = [
	{ label: 'GitHub', href: 'https://github.com/jhechtf' },
	{ label: 'GitLab', href: 'https://gitlab.com/jhechtf' },
	{ label: 'LinkedIn', href: 'https://linkedin.com/in/james-burbridge' },
	{ label: 'StackOverflow', href: 'https://stackoverflow.com/users/2825551/jhecht?tab=profile' },
	{ label: 'Dev.To', href: 'https://dev.to/jhechtf' }
];

/** What I'm up to right now. Powers the "now" chips, `/terminal/now` and `cat now.md`. */
export const NOW: string[] = [
	'Learning Rust',
	'Reading source, not feeds',
	'Shipping small things'
];

export const ABOUT = {
	short:
		'I’m a developer drawn to thoughtful interfaces, small tools, and the messy middle of figuring things out. This is where those interests meet.',
	long: [
		'I’m Jim Burbridge, a software engineer who likes building for the web and poking at the systems underneath it.',
		'Most days that means TypeScript, Svelte and whatever tooling makes the work feel lighter. Some days it means a rabbit hole that has nothing to do with any of that.',
		'This site is part portfolio, part notebook. It is always a work in progress.'
	]
};

/**
 * Repositories to show first, by name. Anything not listed falls back to the
 * most recently updated repos from GitHub.
 */
export const FEATURED_REPOS: string[] = [];
