<script lang="ts">
	import type { Message } from '$lib/types/message';

	interface Props {
		message: Message;
	}

	let { message }: Props = $props();

	function formatTime(date: Date): string {
		return new Intl.DateTimeFormat('en-US', {
			hour: 'numeric',
			minute: '2-digit',
			hour12: true
		}).format(date);
	}
</script>

<div class="flex {message.sender === 'user' ? 'justify-end' : 'justify-start'}">
	<div class="max-w-xs lg:max-w-md">
		<div
			class="flex items-baseline gap-2 mb-1 {message.sender === 'user' ? 'flex-row-reverse' : ''}"
		>
			<span
				class="text-xs font-semibold {message.sender === 'user'
					? 'text-blue-600'
					: 'text-gray-600'}"
			>
				{message.username}
			</span>
			<span class="text-xs text-gray-400">
				{formatTime(message.timestamp)}
			</span>
		</div>
		<div
			class="px-4 py-3 rounded-2xl {message.sender === 'user'
				? 'bg-blue-600 text-white rounded-tr-none'
				: 'bg-gray-200 text-gray-800 rounded-tl-none'}"
		>
			<p class="wrap-break-word">{message.text}</p>
		</div>
	</div>
</div>
