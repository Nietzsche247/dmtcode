create table public.oas_viewers (
  email text primary key,
  constraint oas_viewers_email_lowercase
    check (email <> '' and email = lower(btrim(email)))
);

alter table public.oas_viewers enable row level security;

revoke all on table public.oas_viewers from public, anon, authenticated;

comment on table public.oas_viewers is
  'Allow list for /oas-playbook. Service role only. RLS on with no policies by design.';