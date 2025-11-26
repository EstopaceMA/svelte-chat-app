<script lang="ts">
	import { messages } from '$lib/stores/chatStore';
	import { onMount } from 'svelte';
	import ChatHeader from '$lib/components/ChatHeader.svelte';
	import UsernameInput from '$lib/components/UsernameInput.svelte';
	import MessageList from '$lib/components/MessageList.svelte';
	import MessageInput from '$lib/components/MessageInput.svelte';

	let username = $state('');
	let isUsernameSet = $state(false);
	let usernameInputRef = $state<UsernameInput>();
	let messageListRef = $state<MessageList>();

	function handleSetUsername() {
		const inputUsername = usernameInputRef?.getUsername();
		if (inputUsername?.trim()) {
			username = inputUsername;
			isUsernameSet = true;
		}
	}

	function handleSendMessage(text: string) {
		if (text.trim() && username.trim()) {
			messages.addMessage(text, username, 'user');
			setTimeout(() => messageListRef?.scrollToBottom(), 100);
		}
	}

	onMount(() => {
		messages.addMessage('Welcome to the chat!', 'System', 'other');
	});
</script>

<div
	class="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4"
>
	<div
		class="w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
		style="height: 600px;"
	>
		<ChatHeader {username} {isUsernameSet} />

		{#if !isUsernameSet}
			<UsernameInput bind:this={usernameInputRef} onsubmit={handleSetUsername} />
		{:else}
			<MessageList bind:this={messageListRef} messages={$messages} />
			<MessageInput onsend={handleSendMessage} />
		{/if}
	</div>
</div>
