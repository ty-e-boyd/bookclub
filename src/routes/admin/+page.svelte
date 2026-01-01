<script lang="ts">
	import { enhance } from '$app/forms';

	let { data, form } = $props();

	let showAddForm = $state(false);
	let editingId = $state<string | null>(null);

	const team1 = $derived(data.participants.filter((p) => p.team === 1));
	const team2 = $derived(data.participants.filter((p) => p.team === 2));
</script>

<div class="max-w-4xl mx-auto space-y-8">
	<div class="flex items-center justify-between">
		<h1 class="text-3xl font-bold text-gray-900">Admin Panel</h1>
		<button
			onclick={() => (showAddForm = !showAddForm)}
			class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
		>
			{showAddForm ? 'Cancel' : 'Add Participant'}
		</button>
	</div>

	{#if form?.error}
		<div class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
			{form.error}
		</div>
	{/if}

	{#if form?.success}
		<div class="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
			Action completed successfully
		</div>
	{/if}

	{#if showAddForm}
		<div class="bg-white rounded-xl shadow-lg p-6">
			<h2 class="text-xl font-semibold mb-4">Add Participant</h2>
			<form
				method="POST"
				action="?/addParticipant"
				use:enhance={() => {
					return async ({ update }) => {
						await update();
						showAddForm = false;
					};
				}}
				class="space-y-4"
			>
				<div class="grid grid-cols-1 md:grid-cols-3 gap-4">
					<div>
						<label for="name" class="block text-sm font-medium text-gray-700 mb-1">Name</label>
						<input
							type="text"
							id="name"
							name="name"
							required
							class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
						/>
					</div>
					<div>
						<label for="team" class="block text-sm font-medium text-gray-700 mb-1">Team</label>
						<select
							id="team"
							name="team"
							required
							class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
						>
							<option value="1">Team 1</option>
							<option value="2">Team 2</option>
						</select>
					</div>
					<div>
						<label for="email" class="block text-sm font-medium text-gray-700 mb-1"
							>Email (optional)</label
						>
						<input
							type="email"
							id="email"
							name="email"
							class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
						/>
					</div>
				</div>
				<button type="submit" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
					Add Participant
				</button>
			</form>
		</div>
	{/if}

	<div class="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-700">
		<strong>How linking works:</strong> Add participants with their email addresses. When they sign up
		using that email, they'll be automatically linked. The "Linked" status shows who can log books.
	</div>

	<div class="grid md:grid-cols-2 gap-8">
		<div class="bg-white rounded-xl shadow-lg p-6">
			<h2 class="text-xl font-bold text-blue-600 mb-4">Team 1 ({team1.length} members)</h2>
			<ul class="space-y-3">
				{#each team1 as participant}
					<li class="border-b border-gray-100 pb-3 last:border-0">
						{#if editingId === participant.id}
							<form
								method="POST"
								action="?/updateParticipant"
								use:enhance={() => {
									return async ({ update }) => {
										await update();
										editingId = null;
									};
								}}
								class="space-y-2"
							>
								<input type="hidden" name="id" value={participant.id} />
								<input
									type="text"
									name="name"
									value={participant.name}
									required
									class="w-full px-2 py-1 border rounded text-sm"
								/>
								<input
									type="email"
									name="email"
									value={participant.email ?? ''}
									placeholder="Email"
									class="w-full px-2 py-1 border rounded text-sm"
								/>
								<select name="team" class="w-full px-2 py-1 border rounded text-sm">
									<option value="1" selected={participant.team === 1}>Team 1</option>
									<option value="2" selected={participant.team === 2}>Team 2</option>
								</select>
								<div class="flex gap-2">
									<button type="submit" class="text-green-600 text-sm">Save</button>
									<button type="button" onclick={() => (editingId = null)} class="text-gray-500 text-sm"
										>Cancel</button
									>
								</div>
							</form>
						{:else}
							<div class="flex items-center justify-between">
								<div>
									<span class="font-medium text-gray-900">{participant.name}</span>
									{#if participant.is_admin}
										<span class="ml-2 text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded"
											>Admin</span
										>
									{/if}
									<div class="text-sm text-gray-500">
										{participant.bookCount} books
										{#if participant.email}
											· {participant.email}
										{/if}
									</div>
									<div class="text-xs text-gray-400">
										{#if participant.user_id}
											<span class="text-green-600">Linked</span>
										{:else}
											<span class="text-orange-500">Not linked</span>
										{/if}
									</div>
								</div>
								<div class="flex items-center gap-2">
									<button
										onclick={() => (editingId = participant.id)}
										class="text-blue-600 hover:text-blue-800 text-sm"
									>
										Edit
									</button>
									{#if participant.user_id}
										<form method="POST" action="?/unlinkUser" use:enhance>
											<input type="hidden" name="participant_id" value={participant.id} />
											<button type="submit" class="text-orange-600 hover:text-orange-800 text-sm">
												Unlink
											</button>
										</form>
									{/if}
									{#if !participant.is_admin}
										<form method="POST" action="?/deleteParticipant" use:enhance>
											<input type="hidden" name="id" value={participant.id} />
											<button
												type="submit"
												class="text-red-600 hover:text-red-800 text-sm"
												onclick={(e) => {
													if (!confirm(`Delete ${participant.name}?`)) e.preventDefault();
												}}
											>
												Delete
											</button>
										</form>
									{/if}
								</div>
							</div>
						{/if}
					</li>
				{/each}
			</ul>
		</div>

		<div class="bg-white rounded-xl shadow-lg p-6">
			<h2 class="text-xl font-bold text-emerald-600 mb-4">Team 2 ({team2.length} members)</h2>
			<ul class="space-y-3">
				{#each team2 as participant}
					<li class="border-b border-gray-100 pb-3 last:border-0">
						{#if editingId === participant.id}
							<form
								method="POST"
								action="?/updateParticipant"
								use:enhance={() => {
									return async ({ update }) => {
										await update();
										editingId = null;
									};
								}}
								class="space-y-2"
							>
								<input type="hidden" name="id" value={participant.id} />
								<input
									type="text"
									name="name"
									value={participant.name}
									required
									class="w-full px-2 py-1 border rounded text-sm"
								/>
								<input
									type="email"
									name="email"
									value={participant.email ?? ''}
									placeholder="Email"
									class="w-full px-2 py-1 border rounded text-sm"
								/>
								<select name="team" class="w-full px-2 py-1 border rounded text-sm">
									<option value="1" selected={participant.team === 1}>Team 1</option>
									<option value="2" selected={participant.team === 2}>Team 2</option>
								</select>
								<div class="flex gap-2">
									<button type="submit" class="text-green-600 text-sm">Save</button>
									<button type="button" onclick={() => (editingId = null)} class="text-gray-500 text-sm"
										>Cancel</button
									>
								</div>
							</form>
						{:else}
							<div class="flex items-center justify-between">
								<div>
									<span class="font-medium text-gray-900">{participant.name}</span>
									{#if participant.is_admin}
										<span class="ml-2 text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded"
											>Admin</span
										>
									{/if}
									<div class="text-sm text-gray-500">
										{participant.bookCount} books
										{#if participant.email}
											· {participant.email}
										{/if}
									</div>
									<div class="text-xs text-gray-400">
										{#if participant.user_id}
											<span class="text-green-600">Linked</span>
										{:else}
											<span class="text-orange-500">Not linked</span>
										{/if}
									</div>
								</div>
								<div class="flex items-center gap-2">
									<button
										onclick={() => (editingId = participant.id)}
										class="text-blue-600 hover:text-blue-800 text-sm"
									>
										Edit
									</button>
									{#if participant.user_id}
										<form method="POST" action="?/unlinkUser" use:enhance>
											<input type="hidden" name="participant_id" value={participant.id} />
											<button type="submit" class="text-orange-600 hover:text-orange-800 text-sm">
												Unlink
											</button>
										</form>
									{/if}
									{#if !participant.is_admin}
										<form method="POST" action="?/deleteParticipant" use:enhance>
											<input type="hidden" name="id" value={participant.id} />
											<button
												type="submit"
												class="text-red-600 hover:text-red-800 text-sm"
												onclick={(e) => {
													if (!confirm(`Delete ${participant.name}?`)) e.preventDefault();
												}}
											>
												Delete
											</button>
										</form>
									{/if}
								</div>
							</div>
						{/if}
					</li>
				{/each}
			</ul>
		</div>
	</div>
</div>
