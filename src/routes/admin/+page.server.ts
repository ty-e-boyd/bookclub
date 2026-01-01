import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals: { supabase, safeGetSession } }) => {
	const { user } = await safeGetSession();

	if (!user) {
		redirect(303, '/login');
	}

	// Check if user is admin
	const { data: currentParticipant } = await supabase
		.from('participants')
		.select('is_admin')
		.eq('user_id', user.id)
		.single();

	if (!currentParticipant?.is_admin) {
		redirect(303, '/');
	}

	// Get all participants with book counts
	const { data: participants } = await supabase
		.from('participants')
		.select('*')
		.order('team')
		.order('name');

	const { data: books } = await supabase.from('books').select('participant_id');

	const bookCounts = new Map<string, number>();
	books?.forEach((book) => {
		const count = bookCounts.get(book.participant_id) ?? 0;
		bookCounts.set(book.participant_id, count + 1);
	});

	return {
		participants:
			participants?.map((p) => ({
				...p,
				bookCount: bookCounts.get(p.id) ?? 0
			})) ?? []
	};
};

export const actions: Actions = {
	addParticipant: async ({ request, locals: { supabase, safeGetSession } }) => {
		const { user } = await safeGetSession();
		if (!user) return fail(401, { error: 'Unauthorized' });

		const { data: admin } = await supabase
			.from('participants')
			.select('is_admin')
			.eq('user_id', user.id)
			.single();

		if (!admin?.is_admin) return fail(403, { error: 'Forbidden' });

		const formData = await request.formData();
		const name = formData.get('name') as string;
		const team = parseInt(formData.get('team') as string, 10);
		const email = (formData.get('email') as string) || null;

		if (!name?.trim() || ![1, 2].includes(team)) {
			return fail(400, { error: 'Name and valid team required' });
		}

		const { error } = await supabase.from('participants').insert({
			name: name.trim(),
			team,
			email: email?.trim().toLowerCase() || null
		});

		if (error) {
			if (error.code === '23505') {
				return fail(400, { error: 'Name or email already exists' });
			}
			return fail(500, { error: 'Failed to add participant' });
		}

		return { success: true };
	},

	updateParticipant: async ({ request, locals: { supabase, safeGetSession } }) => {
		const { user } = await safeGetSession();
		if (!user) return fail(401, { error: 'Unauthorized' });

		const { data: admin } = await supabase
			.from('participants')
			.select('is_admin')
			.eq('user_id', user.id)
			.single();

		if (!admin?.is_admin) return fail(403, { error: 'Forbidden' });

		const formData = await request.formData();
		const id = formData.get('id') as string;
		const name = formData.get('name') as string;
		const team = parseInt(formData.get('team') as string, 10);
		const email = (formData.get('email') as string) || null;

		if (!id || !name?.trim() || ![1, 2].includes(team)) {
			return fail(400, { error: 'Invalid data' });
		}

		const { error } = await supabase
			.from('participants')
			.update({
				name: name.trim(),
				team,
				email: email?.trim().toLowerCase() || null
			})
			.eq('id', id);

		if (error) {
			if (error.code === '23505') {
				return fail(400, { error: 'Name or email already exists' });
			}
			return fail(500, { error: 'Failed to update participant' });
		}

		return { success: true };
	},

	deleteParticipant: async ({ request, locals: { supabase, safeGetSession } }) => {
		const { user } = await safeGetSession();
		if (!user) return fail(401, { error: 'Unauthorized' });

		const { data: admin } = await supabase
			.from('participants')
			.select('is_admin')
			.eq('user_id', user.id)
			.single();

		if (!admin?.is_admin) return fail(403, { error: 'Forbidden' });

		const formData = await request.formData();
		const id = formData.get('id') as string;

		if (!id) return fail(400, { error: 'ID required' });

		const { error } = await supabase.from('participants').delete().eq('id', id);

		if (error) {
			return fail(500, { error: 'Failed to delete participant' });
		}

		return { success: true };
	},

	linkUser: async ({ request, locals: { supabase, safeGetSession } }) => {
		const { user } = await safeGetSession();
		if (!user) return fail(401, { error: 'Unauthorized' });

		const { data: admin } = await supabase
			.from('participants')
			.select('is_admin')
			.eq('user_id', user.id)
			.single();

		if (!admin?.is_admin) return fail(403, { error: 'Forbidden' });

		const formData = await request.formData();
		const participantId = formData.get('participant_id') as string;
		const userId = formData.get('user_id') as string;

		if (!participantId || !userId) {
			return fail(400, { error: 'Participant and user required' });
		}

		const { error } = await supabase
			.from('participants')
			.update({ user_id: userId })
			.eq('id', participantId);

		if (error) {
			return fail(500, { error: 'Failed to link user' });
		}

		return { success: true };
	},

	unlinkUser: async ({ request, locals: { supabase, safeGetSession } }) => {
		const { user } = await safeGetSession();
		if (!user) return fail(401, { error: 'Unauthorized' });

		const { data: admin } = await supabase
			.from('participants')
			.select('is_admin')
			.eq('user_id', user.id)
			.single();

		if (!admin?.is_admin) return fail(403, { error: 'Forbidden' });

		const formData = await request.formData();
		const participantId = formData.get('participant_id') as string;

		if (!participantId) return fail(400, { error: 'Participant required' });

		const { error } = await supabase
			.from('participants')
			.update({ user_id: null })
			.eq('id', participantId);

		if (error) {
			return fail(500, { error: 'Failed to unlink user' });
		}

		return { success: true };
	}
};
