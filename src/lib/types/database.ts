export type Json =
	| string
	| number
	| boolean
	| null
	| { [key: string]: Json | undefined }
	| Json[];

export interface Database {
	public: {
		Tables: {
			participants: {
				Row: {
					id: string;
					user_id: string | null;
					name: string;
					team: number;
					email: string | null;
					is_admin: boolean;
					created_at: string;
				};
				Insert: {
					id?: string;
					user_id?: string | null;
					name: string;
					team: number;
					email?: string | null;
					is_admin?: boolean;
					created_at?: string;
				};
				Update: {
					id?: string;
					user_id?: string | null;
					name?: string;
					team?: number;
					email?: string | null;
					is_admin?: boolean;
					created_at?: string;
				};
			};
			books: {
				Row: {
					id: string;
					participant_id: string;
					title: string;
					author: string;
					date_finished: string;
					page_count: number | null;
					genre: string | null;
					rating: number | null;
					notes: string | null;
					created_at: string;
				};
				Insert: {
					id?: string;
					participant_id: string;
					title: string;
					author: string;
					date_finished: string;
					page_count?: number | null;
					genre?: string | null;
					rating?: number | null;
					notes?: string | null;
					created_at?: string;
				};
				Update: {
					id?: string;
					participant_id?: string;
					title?: string;
					author?: string;
					date_finished?: string;
					page_count?: number | null;
					genre?: string | null;
					rating?: number | null;
					notes?: string | null;
					created_at?: string;
				};
			};
		};
		Views: Record<string, never>;
		Functions: Record<string, never>;
		Enums: Record<string, never>;
	};
}

export type Participant = Database['public']['Tables']['participants']['Row'];
export type Book = Database['public']['Tables']['books']['Row'];
export type NewBook = Database['public']['Tables']['books']['Insert'];
