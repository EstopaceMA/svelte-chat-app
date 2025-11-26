import { writable } from 'svelte/store';
import type { Message } from '$lib/types/message';

function createChatStore() {
	const { subscribe, update } = writable<Message[]>([]);

	return {
		subscribe,
		addMessage: (text: string, username: string, sender: 'user' | 'other' = 'user') => {
			const message: Message = {
				id: crypto.randomUUID(),
				text,
				sender,
				timestamp: new Date(),
				username
			};
			update((messages) => [...messages, message]);
		},
		clear: () => update(() => [])
	};
}

export const messages = createChatStore();
