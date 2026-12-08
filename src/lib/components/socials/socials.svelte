<script lang="ts">
	import { mdiDevTo, mdiGithub, mdiGitlab, mdiLinkedin, mdiStackOverflow } from '@mdi/js';
	import Icon from '../icon/icon.svelte';

	const links = [
		{ label: 'GitHub', href: 'https://github.com/jhechtf', icon: mdiGithub },
		{ label: 'GitLab', href: 'https://gitlab.com/jhechtf', icon: mdiGitlab },
		{ label: 'LinkedIn', href: 'https://linkedin.com/in/james-burbridge', icon: mdiLinkedin },
		{
			label: 'StackOverflow',
			href: 'https://stackoverflow.com/users/2825551/jhecht?tab=profile',
			icon: mdiStackOverflow
		},
		{ label: 'Dev.To', href: 'https://dev.to/jhechtf', icon: mdiDevTo }
	];
</script>

<section class="bg-zinc-100 p-5 text-zinc-900">
	<h2 class="text-center text-4xl text-emerald-700">Connect with Me</h2>
	<p class="pb-2 text-center italic">
		I'm on most of the usual developer hangouts, so if you'd like an idea of the sort of things I
		do, please follow these links below.
	</p>
	<ul class="mx-auto grid w-10/12 gap-3 md:grid-cols-5">
		{#each links as link (link.href)}
			<li>
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external profile URL -->
				<a
					href={link.href}
					class="my-2 flex items-center justify-center gap-2 rounded-md border p-2 text-2xl underline"
					target="_blank"
					rel="noopener"
				>
					<Icon path={link.icon} size={1.5} />
					{link.label}
				</a>
			</li>
		{/each}
	</ul>
</section>
