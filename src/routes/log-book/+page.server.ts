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

	return { participant };
};

export const actions: Actions = {
	default: async ({ request, locals: { supabase, safeGetSession } }) => {
		const { user } = await safeGetSession();

		if (!user) {
			return fail(401, { error: 'You must be signed in to log a book' });
		}

		const { data: participant } = await supabase
			.from('participants')
			.select('id')
			.eq('user_id', user.id)
			.single();

		if (!participant) {
			return fail(403, { error: 'Your account is not linked to a participant' });
		}

		const formData = await request.formData();
		const title = formData.get('title') as string;
		const author = formData.get('author') as string;
		const date_finished = formData.get('date_finished') as string;
		const page_count = formData.get('page_count') as string;
		const rating = formData.get('rating') as string;
		const notes = formData.get('notes') as string;

		if (!title?.trim() || !author?.trim() || !date_finished) {
			return fail(400, { error: 'Title, author, and date finished are required' });
		}

		const { error } = await supabase.from('books').insert({
			participant_id: participant.id,
			title: title.trim(),
			author: author.trim(),
			date_finished,
			page_count: page_count ? parseInt(page_count, 10) : null,
			rating: rating ? parseInt(rating, 10) : null,
			notes: notes?.trim() || null
		});

		if (error) {
			console.error('Error logging book:', error);
			return fail(500, { error: 'Failed to log book. Please try again.' });
		}

		return { success: true };
	}
};
