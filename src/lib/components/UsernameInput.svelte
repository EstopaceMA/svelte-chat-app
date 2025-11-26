<script lang="ts">
	interface Props {
		onsubmit: () => void;
	}

	let { onsubmit }: Props = $props();
	let username = $state('');

	function handleSubmit() {
		if (username.trim()) {
			onsubmit();
		}
	}

	function handleKeyDown(event: KeyboardEvent) {
		if (event.key === 'Enter' && !event.shiftKey) {
			event.preventDefault();
			handleSubmit();
		}
	}

	export function getUsername() {
		return username;
	}
</script>

<div class="flex-1 flex items-center justify-center p-8">
	<div class="w-full max-w-md">
		<div class="text-center mb-8">
			<h2 class="text-2xl font-bold text-gray-800 mb-2">Welcome!</h2>
			<p class="text-gray-600">Please enter your username to start chatting</p>
		</div>
		<div class="space-y-4">
			<input
				type="text"
				bind:value={username}
				onkeydown={handleKeyDown}
				placeholder="Enter your username"
				class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-lg"
				autofocus
			/>
			<button
				onclick={handleSubmit}
				class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
			>
				Start Chatting
			</button>
		</div>
	</div>
</div>
