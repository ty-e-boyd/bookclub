<script lang="ts">
	import Scoreboard from '$lib/components/Scoreboard.svelte';
	import RecentBooks from '$lib/components/RecentBooks.svelte';

	let { data } = $props();
</script>

<div class="max-w-4xl mx-auto space-y-8">
	<header class="text-center">
		<h1 class="text-4xl font-bold text-gray-900 mb-2">2026 Book Reading Challenge</h1>
		<p class="text-gray-600">January 1 - December 25, 2026</p>
	</header>

	<Scoreboard team1={data.team1} team2={data.team2} />

	<RecentBooks books={data.recentBooks} />

	<div class="bg-white rounded-2xl shadow-lg p-6">
		<h2 class="text-xl font-bold text-gray-900 mb-4">Challenge Rules</h2>
		<ul class="space-y-2 text-gray-600">
			<li class="flex gap-2">
				<span class="text-blue-500">1.</span>
				Each completed book = 1 point for your team
			</li>
			<li class="flex gap-2">
				<span class="text-blue-500">2.</span>
				Books must be at least 125 pages
			</li>
			<li class="flex gap-2">
				<span class="text-blue-500">3.</span>
				Physical books and ebooks count. No audiobooks.
			</li>
			<li class="flex gap-2">
				<span class="text-blue-500">4.</span>
				Rereads are allowed
			</li>
			<li class="flex gap-2">
				<span class="text-blue-500">5.</span>
				Losing team members each contribute $20 to buy books for winners
			</li>
		</ul>
	</div>
</div>
