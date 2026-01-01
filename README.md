# 2026 Book Reading Challenge

A web app to track a team-based book reading competition. Two teams compete to read the most books from January 1 to December 25, 2026.

## Features

- Live scoreboard showing team totals
- Individual leaderboard per team
- Book logging with title, author, date, rating, and notes
- Magic link authentication (passwordless)
- Admin panel for participant management
- Auto-linking users to participants by email
- Recent activity feed

## Tech Stack

- SvelteKit 2 with Svelte 5
- Supabase (PostgreSQL + Auth)
- Tailwind CSS 4
- TypeScript

## Setup

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the database to provision

### 2. Set Up the Database

1. In Supabase dashboard, go to SQL Editor
2. Run the contents of `supabase/schema.sql` to create tables and seed participants
3. The schema creates Tyler Boyd as the admin by default

### 3. Configure Environment Variables

1. Copy `.env.example` to `.env`
2. Fill in your Supabase project URL and anon key (Settings > API)

```bash
cp .env.example .env
```

### 4. Link Your Admin Account

1. Run the app and sign up with your email
2. In Supabase dashboard, find your user ID in Authentication > Users
3. Run this SQL to link your account to the Tyler Boyd participant:

```sql
UPDATE participants
SET user_id = 'your-auth-user-id'
WHERE name = 'Tyler Boyd';
```

### 5. Run the App

```bash
npm install
npm run dev
```

## Admin Workflow

Once you're linked as admin, you can access `/admin` to:

1. **Add participants** with their name, team, and email
2. **Edit participants** to change team assignments or update emails
3. **Delete participants** (except yourself)
4. **View link status** - shows who has signed up

### Auto-linking

When you add a participant with their email, and they sign up using that same email, they're automatically linked. No manual intervention needed.

### Flow for participants

1. Admin adds them with their email in the admin panel
2. They click "Sign In" and enter their email
3. They click the magic link in their email
4. They're automatically linked and can start logging books

## Deployment

The app uses `@sveltejs/adapter-auto` which auto-detects deployment platforms. Recommended options:

- **Vercel**: Zero config, just connect your repo
- **Netlify**: Zero config, just connect your repo
- **Cloudflare Pages**: Install `@sveltejs/adapter-cloudflare`

Set the environment variables in your deployment platform's dashboard.

## Challenge Rules

1. Each completed book = 1 point for your team
2. Books must be at least 125 pages
3. Physical books and ebooks count. No audiobooks.
4. Graphic novels and manga do not count.
5. Rereads are allowed
6. Losing team members each contribute $20 to buy books for winners
