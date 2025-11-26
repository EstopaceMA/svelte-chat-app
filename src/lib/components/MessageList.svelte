<script lang="ts">
	import type { Message } from '$lib/types/message';
	import MessageBubble from './MessageBubble.svelte';

	interface Props {
		messages: Message[];
	}

	let { messages }: Props = $props();
	let messagesContainer: HTMLDivElement;

	export function scrollToBottom() {
		if (messagesContainer) {
			messagesContainer.scrollTop = messagesContainer.scrollHeight;
		}
	}
</script>

<div bind:this={messagesContainer} class="flex-1 overflow-y-auto p-6 space-y-4">
	{#each messages as message (message.id)}
		<MessageBubble {message} />
	{/each}
</div>
