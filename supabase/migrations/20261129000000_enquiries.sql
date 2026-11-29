-- Stores a copy of every website enquiry (the email via Resend is the primary channel).
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text,
  project_type text,
  message text not null,
  status text not null default 'new'
);

-- Only the server (service role) can read or write enquiries.
alter table public.enquiries enable row level security;
