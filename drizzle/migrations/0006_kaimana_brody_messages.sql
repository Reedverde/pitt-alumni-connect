CREATE TABLE public.kaimana_brody_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id uuid NOT NULL,
  author_name text NOT NULL,
  body text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX kaimana_brody_messages_user_idx ON public.kaimana_brody_messages (auth_user_id);
CREATE INDEX kaimana_brody_messages_created_idx ON public.kaimana_brody_messages (created_at desc);
ALTER TABLE public.kaimana_brody_messages ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.kaimana_brody_messages TO anon;
GRANT SELECT, INSERT, DELETE ON public.kaimana_brody_messages TO authenticated;
CREATE POLICY kbm_select ON public.kaimana_brody_messages FOR SELECT TO anon, authenticated USING (NOT (select public.kaimana_is_brody()));
CREATE POLICY kbm_insert ON public.kaimana_brody_messages FOR INSERT TO authenticated WITH CHECK ((select public.kaimana_can_access()) AND auth_user_id = (select auth.uid()) AND length(body) BETWEEN 1 AND 4000 AND length(author_name) BETWEEN 1 AND 80);
CREATE POLICY kbm_delete ON public.kaimana_brody_messages FOR DELETE TO authenticated USING ((select public.kaimana_can_access()) AND (auth_user_id = (select auth.uid()) OR (select public.kaimana_is_coordinator())));