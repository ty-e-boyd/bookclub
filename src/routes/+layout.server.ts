import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals: { supabase, safeGetSession }, cookies }) => {
	const { session, user } = await safeGetSession();

	let participant = null;

	if (user) {
		const { data } = await supabase
			.from('participants')
			.select('id, name, team, is_admin')
			.eq('user_id', user.id)
			.single();

		participant = data;
	}

	return {
		session,
		user,
		participant,
		cookies: cookies.getAll()
	};
};
