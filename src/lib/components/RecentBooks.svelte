<script lang="ts">
	import type { Book, Participant } from '$lib/types/database';

	interface BookWithParticipant extends Book {
		participant: Participant;
	}

	interface Props {
		books: BookWithParticipant[];
	}

	let { books }: Props = $props();

	function formatDate(dateStr: string): string {
		return new Date(dateStr).toLocaleDateString('en-US', {
			month: 'short',
			day: 'numeric'
		});
	}

	function getTeamColor(team: number): string {
		return team === 1 ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700';
	}
</script>

<div class="bg-white rounded-2xl shadow-lg p-6">
	<h2 class="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>

	{#if books.length === 0}
		<p class="text-gray-500 text-center py-4">No books logged yet. Be the first!</p>
	{:else}
		<ul class="space-y-3">
			{#each books as book}
				<li class="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-0">
					<span
						class="shrink-0 px-2 py-1 text-xs font-medium rounded {getTeamColor(
							book.participant.team
						)}"
					>
						T{book.participant.team}
					</span>
					<div class="flex-1 min-w-0">
						<p class="font-medium text-gray-900 truncate">{book.title}</p>
						<p class="text-sm text-gray-500">
							{book.author} · {book.participant.name}
						</p>
					</div>
					<span class="text-sm text-gray-400 shrink-0">
						{formatDate(book.date_finished)}
					</span>
				</li>
			{/each}
		</ul>
	{/if}
</div>
