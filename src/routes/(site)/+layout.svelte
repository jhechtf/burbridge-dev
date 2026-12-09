<script lang="ts">
	import Footer from '$components/site/footer.svelte';
	import Nav from '$components/site/nav.svelte';

	let { children } = $props();
</script>

<div id="top" class="flex min-h-dvh flex-col bg-site-bg text-site-fg">
	<Nav />
	<main class="flex-1">
		{@render children()}
	</main>
	<Footer />
</div>
