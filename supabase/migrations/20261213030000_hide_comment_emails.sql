-- Keep commenter emails private.
-- The "Anyone can read comments" policy lets the public (anon) key read every column,
-- including author_email. Column privileges restrict what anon/authenticated can SELECT,
-- while edge functions (service role) keep full access.

REVOKE SELECT ON public.comments FROM anon, authenticated;
GRANT SELECT (id, content_slug, content_type, author_name, reaction, comment, created_at)
  ON public.comments TO anon, authenticated;

-- Basic abuse limits (the form already enforces these in the browser).
ALTER TABLE public.comments
  ADD CONSTRAINT comments_author_name_length CHECK (char_length(author_name) BETWEEN 1 AND 100),
  ADD CONSTRAINT comments_comment_length CHECK (char_length(comment) BETWEEN 1 AND 1000),
  ADD CONSTRAINT comments_author_email_length CHECK (author_email IS NULL OR char_length(author_email) <= 255);
