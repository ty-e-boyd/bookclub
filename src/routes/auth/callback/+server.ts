import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ url, locals: { supabase } }) => {
	const code = url.searchParams.get('code');
	const next = url.searchParams.get('next') ?? '/';

	if (code) {
		const { error, data } = await supabase.auth.exchangeCodeForSession(code);

		if (!error && data.user) {
			// Auto-link user to participant if email matches
			const userEmail = data.user.email?.toLowerCase();

			if (userEmail) {
				// Check if there's a participant with this email that isn't linked yet
				const { data: participant } = await supabase
					.from('participants')
					.select('id, user_id')
					.eq('email', userEmail)
					.single();

				if (participant && !participant.user_id) {
					// Link the user to the participant
					await supabase
						.from('participants')
						.update({ user_id: data.user.id })
						.eq('id', participant.id);
				}
			}

			redirect(303, next);
		}
	}

	redirect(303, '/login?error=auth');
};
