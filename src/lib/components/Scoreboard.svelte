<script lang="ts">
	interface TeamScore {
		team: number;
		name: string;
		score: number;
		members: { name: string; books: number }[];
	}

	interface Props {
		team1: TeamScore;
		team2: TeamScore;
	}

	let { team1, team2 }: Props = $props();

	let leader = $derived(team1.score > team2.score ? 1 : team1.score < team2.score ? 2 : 0);
</script>

<div class="grid md:grid-cols-2 gap-8">
	<div
		class="bg-white rounded-2xl shadow-lg p-6 border-4 {leader === 1
			? 'border-blue-500'
			: 'border-transparent'}"
	>
		<div class="flex items-center justify-between mb-4">
			<h2 class="text-2xl font-bold text-blue-600">Team 1</h2>
			{#if leader === 1}
				<span class="text-2xl">🏆</span>
			{/if}
		</div>

		<div class="text-6xl font-bold text-center text-gray-900 mb-6">
			{team1.score}
		</div>

		<div class="text-center text-gray-500 mb-4">books read</div>

		<div class="border-t pt-4">
			<h3 class="font-semibold text-gray-700 mb-2">Members</h3>
			<ul class="space-y-1">
				{#each team1.members.sort((a, b) => b.books - a.books) as member}
					<li class="flex justify-between text-sm">
						<span class="text-gray-600">{member.name}</span>
						<span class="font-medium text-gray-900">{member.books}</span>
					</li>
				{/each}
			</ul>
		</div>
	</div>

	<div
		class="bg-white rounded-2xl shadow-lg p-6 border-4 {leader === 2
			? 'border-emerald-500'
			: 'border-transparent'}"
	>
		<div class="flex items-center justify-between mb-4">
			<h2 class="text-2xl font-bold text-emerald-600">Team 2</h2>
			{#if leader === 2}
				<span class="text-2xl">🏆</span>
			{/if}
		</div>

		<div class="text-6xl font-bold text-center text-gray-900 mb-6">
			{team2.score}
		</div>

		<div class="text-center text-gray-500 mb-4">books read</div>

		<div class="border-t pt-4">
			<h3 class="font-semibold text-gray-700 mb-2">Members</h3>
			<ul class="space-y-1">
				{#each team2.members.sort((a, b) => b.books - a.books) as member}
					<li class="flex justify-between text-sm">
						<span class="text-gray-600">{member.name}</span>
						<span class="font-medium text-gray-900">{member.books}</span>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</div>

{#if leader === 0}
	<div class="text-center mt-4 text-gray-500">It's a tie!</div>
{/if}
