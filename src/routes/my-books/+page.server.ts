import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals: { supabase, safeGetSession } }) => {
	const { user } = await safeGetSession();

	if (!user) {
		redirect(303, '/login');
	}

	const { data: participant } = await supabase
		.from('participants')
		.select('*')
		.eq('user_id', user.id)
		.single();

	if (!participant) {
		return { participant: null, books: [] };
	}

	const { data: books } = await supabase
		.from('books')
		.select('*')
		.eq('participant_id', participant.id)
		.order('date_finished', { ascending: false });

	return { participant, books: books ?? [] };
};

export const actions: Actions = {
	delete: async ({ request, locals: { supabase, safeGetSession } }) => {
		const { user } = await safeGetSession();

		if (!user) {
			return fail(401, { error: 'Unauthorized' });
		}

		const formData = await request.formData();
		const book_id = formData.get('book_id') as string;

		if (!book_id) {
			return fail(400, { error: 'Book ID required' });
		}

		const { data: participant } = await supabase
			.from('participants')
			.select('id')
			.eq('user_id', user.id)
			.single();

		if (!participant) {
			return fail(403, { error: 'Forbidden' });
		}

		const { error } = await supabase
			.from('books')
			.delete()
			.eq('id', book_id)
			.eq('participant_id', participant.id);

		if (error) {
			return fail(500, { error: 'Failed to delete book' });
		}

		return { success: true };
	}
};
