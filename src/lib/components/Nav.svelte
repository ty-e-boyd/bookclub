<script lang="ts">
	import type { User } from '@supabase/supabase-js';
	import type { Participant } from '$lib/types/database';

	interface Props {
		user: User | null;
		participant: Pick<Participant, 'id' | 'name' | 'team' | 'is_admin'> | null;
	}

	let { user, participant }: Props = $props();
</script>

<nav class="bg-white shadow-sm border-b border-gray-200">
	<div class="container mx-auto px-4">
		<div class="flex items-center justify-between h-16">
			<a href="/" class="text-xl font-bold text-gray-900">
				2026 Book Challenge
			</a>

			<div class="flex items-center gap-4">
				<a href="/" class="text-gray-600 hover:text-gray-900">Scoreboard</a>

				{#if user}
					{#if participant}
						<a href="/log-book" class="text-gray-600 hover:text-gray-900">Log Book</a>
						<a href="/my-books" class="text-gray-600 hover:text-gray-900">My Books</a>
					{:else}
						<span class="text-sm text-orange-600">Awaiting team assignment</span>
					{/if}

					{#if participant?.is_admin}
						<a href="/admin" class="text-purple-600 hover:text-purple-800 font-medium">Admin</a>
					{/if}

					<form method="POST" action="/auth/signout">
						<button type="submit" class="text-gray-600 hover:text-gray-900">Sign Out</button>
					</form>
				{:else}
					<a
						href="/login"
						class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
					>
						Sign In
					</a>
				{/if}
			</div>
		</div>
	</div>
</nav>
