-- Remove inherited/public table grants. Authenticated access remains controlled by RLS.
revoke all on all tables in schema public from anon, public;
grant select, insert, update, delete on
  public.profiles,
  public.sermon_series,
  public.sermons,
  public.sermon_sections,
  public.studies,
  public.study_notes,
  public.sources,
  public.source_citations,
  public.bible_notes,
  public.bible_bookmarks,
  public.ministry_events,
  public.ai_generations,
  public.media_assets
to authenticated;
