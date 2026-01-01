<script lang="ts">
	import { enhance } from '$app/forms';

	let { data } = $props();

	function formatDate(dateStr: string): string {
		return new Date(dateStr).toLocaleDateString('en-US', {
			month: 'short',
			day: 'numeric',
			year: 'numeric'
		});
	}
</script>

<div class="max-w-2xl mx-auto">
	<div class="bg-white rounded-2xl shadow-lg p-8">
		<div class="flex items-center justify-between mb-6">
			<div>
				<h1 class="text-2xl font-bold text-gray-900">My Books</h1>
				{#if data.participant}
					<p class="text-gray-600">
						{data.participant.name} - Team {data.participant.team}
					</p>
				{/if}
			</div>
			<div class="text-right">
				<div class="text-3xl font-bold text-blue-600">{data.books.length}</div>
				<div class="text-sm text-gray-500">books read</div>
			</div>
		</div>

		{#if data.books.length === 0}
			<div class="text-center py-8">
				<p class="text-gray-500 mb-4">You haven't logged any books yet.</p>
				<a
					href="/log-book"
					class="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
				>
					Log Your First Book
				</a>
			</div>
		{:else}
			<ul class="divide-y divide-gray-100">
				{#each data.books as book}
					<li class="py-4 flex items-start justify-between gap-4">
						<div class="flex-1 min-w-0">
							<p class="font-medium text-gray-900">{book.title}</p>
							<p class="text-sm text-gray-500">{book.author}</p>
							<div class="flex items-center gap-2 mt-1 text-sm text-gray-400">
								<span>{formatDate(book.date_finished)}</span>
								{#if book.page_count}
									<span>· {book.page_count} pages</span>
								{/if}
								{#if book.rating}
									<span>· {'★'.repeat(book.rating)}{'☆'.repeat(5 - book.rating)}</span>
								{/if}
							</div>
							{#if book.notes}
								<p class="mt-2 text-sm text-gray-600 italic">"{book.notes}"</p>
							{/if}
						</div>
						<form method="POST" action="?/delete" use:enhance>
							<input type="hidden" name="book_id" value={book.id} />
							<button
								type="submit"
								class="text-red-500 hover:text-red-700 text-sm"
								onclick={(e) => {
									if (!confirm('Delete this book?')) {
										e.preventDefault();
									}
								}}
							>
								Delete
							</button>
						</form>
					</li>
				{/each}
			</ul>
		{/if}
	</div>
</div>
