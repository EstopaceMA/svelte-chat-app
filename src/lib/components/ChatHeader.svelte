<script lang="ts">
	interface Props {
		username?: string;
		isUsernameSet: boolean;
	}

	let { username, isUsernameSet }: Props = $props();
</script>

<div class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
	<h1 class="text-3xl font-bold">Chat Application</h1>
	{#if isUsernameSet && username}
		<p class="text-blue-100 mt-1">Logged in as <span class="font-semibold">{username}</span></p>
	{/if}
</div>
