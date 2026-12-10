DROP POLICY IF EXISTS "events readable by everyone" ON public.events;
CREATE POLICY "published events readable by everyone" ON public.events
  FOR SELECT TO anon, authenticated
  USING (published = true OR public.is_admin());