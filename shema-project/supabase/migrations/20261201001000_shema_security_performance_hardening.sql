alter function public.set_updated_at() set search_path = pg_catalog;

create index if not exists sermon_series_owner_idx on public.sermon_series(owner_id);
create index if not exists sermons_series_owner_idx on public.sermons(series_id, owner_id);
create index if not exists sermon_sections_owner_idx on public.sermon_sections(owner_id);
create index if not exists sermon_sections_parent_owner_idx on public.sermon_sections(parent_id, owner_id);
create index if not exists sermon_sections_sermon_owner_idx on public.sermon_sections(sermon_id, owner_id);
create index if not exists study_notes_owner_idx on public.study_notes(owner_id);
create index if not exists study_notes_study_owner_idx on public.study_notes(study_id, owner_id);
create index if not exists source_citations_owner_idx on public.source_citations(owner_id);
create index if not exists source_citations_source_owner_idx on public.source_citations(source_id, owner_id);
create index if not exists source_citations_study_owner_idx on public.source_citations(study_id, owner_id);
create index if not exists source_citations_sermon_owner_idx on public.source_citations(sermon_id, owner_id);
create index if not exists ministry_events_sermon_owner_idx on public.ministry_events(sermon_id, owner_id);
create index if not exists ministry_events_study_owner_idx on public.ministry_events(study_id, owner_id);
create index if not exists media_assets_storage_path_owner_idx on public.media_assets(storage_path, owner_id);

alter table public.source_citations drop constraint citations_study_owner_fk;
alter table public.source_citations drop constraint citations_sermon_owner_fk;
alter table public.source_citations drop constraint citation_has_context;
alter table public.source_citations add constraint citations_study_owner_fk foreign key (study_id, owner_id)
 references public.studies(id, owner_id) on delete cascade;
alter table public.source_citations add constraint citations_sermon_owner_fk foreign key (sermon_id, owner_id)
 references public.sermons(id, owner_id) on delete cascade;
alter table public.source_citations add constraint citation_has_context check (study_id is not null or sermon_id is not null);
