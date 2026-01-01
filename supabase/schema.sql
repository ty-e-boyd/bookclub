-- 2026 Book Reading Challenge Database Schema
-- Run this in your Supabase SQL Editor to set up the database

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Participants table
create table if not exists public.participants (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) on delete set null,
  name text not null,
  team integer not null check (team in (1, 2)),
  email text,
  is_admin boolean default false not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,

  constraint unique_name unique (name),
  constraint unique_email unique (email)
);

-- Books table
create table if not exists public.books (
  id uuid default uuid_generate_v4() primary key,
  participant_id uuid not null references public.participants(id) on delete cascade,
  title text not null,
  author text not null,
  date_finished date not null,
  page_count integer check (page_count is null or page_count >= 125),
  genre text,
  rating integer check (rating is null or (rating >= 1 and rating <= 5)),
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create indexes for common queries
create index if not exists idx_participants_team on public.participants(team);
create index if not exists idx_participants_user_id on public.participants(user_id);
create index if not exists idx_participants_email on public.participants(email);
create index if not exists idx_books_participant_id on public.books(participant_id);
create index if not exists idx_books_date_finished on public.books(date_finished desc);

-- Helper function to check if current user is admin
create or replace function public.is_admin()
returns boolean as $$
  select exists (
    select 1 from public.participants
    where user_id = auth.uid() and is_admin = true
  );
$$ language sql security definer;

-- Enable Row Level Security
alter table public.participants enable row level security;
alter table public.books enable row level security;

-- RLS Policies for participants
-- Everyone can read participants
create policy "Participants are viewable by everyone"
  on public.participants for select
  using (true);

-- Admins can insert participants
create policy "Admins can insert participants"
  on public.participants for insert
  with check (public.is_admin());

-- Admins can update any participant, users can update their own
create policy "Admins can update any participant"
  on public.participants for update
  using (public.is_admin() or auth.uid() = user_id);

-- Admins can delete participants
create policy "Admins can delete participants"
  on public.participants for delete
  using (public.is_admin());

-- RLS Policies for books
-- Everyone can read books
create policy "Books are viewable by everyone"
  on public.books for select
  using (true);

-- Users can insert books for their own participant
create policy "Users can insert own books"
  on public.books for insert
  with check (
    participant_id in (
      select id from public.participants where user_id = auth.uid()
    )
  );

-- Users can delete their own books
create policy "Users can delete own books"
  on public.books for delete
  using (
    participant_id in (
      select id from public.participants where user_id = auth.uid()
    )
  );

-- Users can update their own books
create policy "Users can update own books"
  on public.books for update
  using (
    participant_id in (
      select id from public.participants where user_id = auth.uid()
    )
  );

-- Insert initial participants (Team 1)
insert into public.participants (name, team, is_admin) values
  ('Mikayla Boyd', 1, false),
  ('Heather Watterson', 1, false),
  ('Drew Langston', 1, false),
  ('Elysia Imhoff', 1, false),
  ('Ashton Boyd', 1, false),
  ('Angela Winslow', 1, false),
  ('Gracie Wansing', 1, false)
on conflict (name) do nothing;

-- Insert initial participants (Team 2) - Tyler Boyd is admin
insert into public.participants (name, team, is_admin) values
  ('Kim Boyd', 2, false),
  ('Abby Boyd', 2, false),
  ('Chloe Boyd', 2, false),
  ('Elijah Holsinger', 2, false),
  ('Tyler Boyd', 2, true),
  ('Jason Boyd', 2, false),
  ('Eloy Ramos', 2, false),
  ('Denise Elam', 2, false)
on conflict (name) do nothing;
