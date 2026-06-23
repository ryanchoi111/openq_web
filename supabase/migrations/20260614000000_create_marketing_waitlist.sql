CREATE TABLE IF NOT EXISTS public.marketing_waitlist_signups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  source TEXT NOT NULL DEFAULT 'landing-page',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT marketing_waitlist_email_length CHECK (char_length(email) <= 254),
  CONSTRAINT marketing_waitlist_source_length CHECK (char_length(source) <= 80)
);

ALTER TABLE public.marketing_waitlist_signups ENABLE ROW LEVEL SECURITY;

-- No public policies are intentional. The landing-page API writes with the
-- server-only service role, while anonymous clients cannot read or write rows.
