import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals: { supabase } }) => {
	const { data: participants } = await supabase
		.from('participants')
		.select('*')
		.order('name');

	const { data: books } = await supabase
		.from('books')
		.select('*, participant:participants(*)')
		.order('date_finished', { ascending: false })
		.limit(10);

	const team1Members = participants?.filter((p) => p.team === 1) ?? [];
	const team2Members = participants?.filter((p) => p.team === 2) ?? [];

	const bookCounts = new Map<string, number>();
	books?.forEach((book) => {
		const count = bookCounts.get(book.participant_id) ?? 0;
		bookCounts.set(book.participant_id, count + 1);
	});

	const { data: allBooks } = await supabase.from('books').select('participant_id');

	const fullBookCounts = new Map<string, number>();
	allBooks?.forEach((book) => {
		const count = fullBookCounts.get(book.participant_id) ?? 0;
		fullBookCounts.set(book.participant_id, count + 1);
	});

	const team1 = {
		team: 1,
		name: 'Team 1',
		score: team1Members.reduce((sum, m) => sum + (fullBookCounts.get(m.id) ?? 0), 0),
		members: team1Members.map((m) => ({
			name: m.name,
			books: fullBookCounts.get(m.id) ?? 0
		}))
	};

	const team2 = {
		team: 2,
		name: 'Team 2',
		score: team2Members.reduce((sum, m) => sum + (fullBookCounts.get(m.id) ?? 0), 0),
		members: team2Members.map((m) => ({
			name: m.name,
			books: fullBookCounts.get(m.id) ?? 0
		}))
	};

	return {
		team1,
		team2,
		recentBooks: books ?? []
	};
};
