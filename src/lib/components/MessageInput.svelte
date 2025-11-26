<script lang="ts">
	interface Props {
		onsend: (text: string) => void;
	}

	let { onsend }: Props = $props();
	let messageText = $state('');

	function handleSend() {
		if (messageText.trim()) {
			onsend(messageText);
			messageText = '';
		}
	}

	function handleKeyDown(event: KeyboardEvent) {
		if (event.key === 'Enter' && !event.shiftKey) {
			event.preventDefault();
			handleSend();
		}
	}
</script>

<div class="border-t border-gray-200 p-4 bg-gray-50">
	<div class="flex gap-2">
		<input
			type="text"
			bind:value={messageText}
			onkeydown={handleKeyDown}
			placeholder="Type your message..."
			class="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
		/>
		<button
			onclick={handleSend}
			disabled={!messageText.trim()}
			class="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
		>
			Send
		</button>
	</div>
</div>
