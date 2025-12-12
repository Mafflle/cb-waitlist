<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<script
		defer
		src="https://cloud.umami.is/script.js"
		data-website-id="cfe91aa1-8b26-42bd-ba0a-eebd8ea1462c"
	></script>
</svelte:head>

{@render children?.()}
