<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';

	let { data, form } = $props();
	let loading = $state(false);
</script>

<div class="max-w-xl mx-auto">
	<div class="bg-white rounded-2xl shadow-lg p-8">
		<h1 class="text-2xl font-bold text-gray-900 mb-2">Log a Book</h1>
		<p class="text-gray-600 mb-6">Add a book you've finished reading</p>

		{#if form?.success}
			<div class="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4">
				Book logged successfully! +1 point for your team.
			</div>
		{/if}

		{#if form?.error}
			<div class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
				{form.error}
			</div>
		{/if}

		{#if !data.participant}
			<div class="bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-3 rounded-lg">
				Your email isn't linked to a participant yet. Contact Tyler to get set up.
			</div>
		{:else}
			<div class="mb-6 p-3 bg-gray-50 rounded-lg">
				<p class="text-sm text-gray-600">
					Logging as <span class="font-medium text-gray-900">{data.participant.name}</span>
					(Team {data.participant.team})
				</p>
			</div>

			<form
				method="POST"
				use:enhance={() => {
					loading = true;
					return async ({ result, update }) => {
						loading = false;
						if (result.type === 'success') {
							await update({ reset: true });
						} else {
							await update();
						}
					};
				}}
			>
				<div class="space-y-4">
					<div>
						<label for="title" class="block text-sm font-medium text-gray-700 mb-1">
							Book Title
						</label>
						<input
							type="text"
							id="title"
							name="title"
							required
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
							placeholder="The Great Gatsby"
						/>
					</div>

					<div>
						<label for="author" class="block text-sm font-medium text-gray-700 mb-1">Author</label>
						<input
							type="text"
							id="author"
							name="author"
							required
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
							placeholder="F. Scott Fitzgerald"
						/>
					</div>

					<div>
						<label for="date_finished" class="block text-sm font-medium text-gray-700 mb-1">
							Date Finished
						</label>
						<input
							type="date"
							id="date_finished"
							name="date_finished"
							required
							max={new Date().toISOString().split('T')[0]}
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
						/>
					</div>

					<div>
						<label for="page_count" class="block text-sm font-medium text-gray-700 mb-1">
							Page Count <span class="text-gray-400">(optional, min 125)</span>
						</label>
						<input
							type="number"
							id="page_count"
							name="page_count"
							min="125"
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
							placeholder="280"
						/>
					</div>

					<div>
						<label for="rating" class="block text-sm font-medium text-gray-700 mb-1">
							Rating <span class="text-gray-400">(optional, 1-5)</span>
						</label>
						<select
							id="rating"
							name="rating"
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
						>
							<option value="">No rating</option>
							<option value="1">1 - Did not like</option>
							<option value="2">2 - It was okay</option>
							<option value="3">3 - Good</option>
							<option value="4">4 - Really liked it</option>
							<option value="5">5 - Loved it</option>
						</select>
					</div>

					<div>
						<label for="notes" class="block text-sm font-medium text-gray-700 mb-1">
							Notes <span class="text-gray-400">(optional)</span>
						</label>
						<textarea
							id="notes"
							name="notes"
							rows="3"
							class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
							placeholder="Any thoughts about the book..."
						></textarea>
					</div>
				</div>

				<button
					type="submit"
					disabled={loading}
					class="mt-6 w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
				>
					{loading ? 'Logging...' : 'Log Book'}
				</button>
			</form>
		{/if}
	</div>
</div>
