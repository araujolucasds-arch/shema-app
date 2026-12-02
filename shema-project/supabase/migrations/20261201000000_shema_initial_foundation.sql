-- Shema initial foundation — private-by-default data model
create extension if not exists pgcrypto with schema extensions;

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;
revoke all on function public.set_updated_at() from public;

create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text, avatar_path text,
 timezone text not null default 'America/Sao_Paulo',
 preferred_bible_translation text,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table public.sermon_series (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade,
 title text not null check (char_length(trim(title)) between 1 and 180),
 description text,
 status text not null default 'active' check (status in ('planned','active','completed','archived')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 unique(id, owner_id)
);

create table public.sermons (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade,
 series_id uuid,
 title text not null default 'Nova mensagem' check (char_length(trim(title)) between 1 and 240),
 subtitle text, base_reference text,
 sermon_type text not null default 'expository' check (sermon_type in ('expository','textual','topical','narrative','devotional','evangelistic','teaching','other')),
 status text not null default 'draft' check (status in ('draft','in_progress','ready','preached','archived')),
 theme text, central_proposition text, objective text,
 introduction text, development text, conclusion text, appeal text, manuscript text, private_notes text,
 tags text[] not null default '{}', preached_at timestamptz,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 unique(id, owner_id),
 constraint sermons_series_owner_fk foreign key (series_id, owner_id)
  references public.sermon_series(id, owner_id) on delete set null (series_id)
);

create table public.sermon_sections (
 id uuid primary key default gen_random_uuid(), sermon_id uuid not null,
 owner_id uuid not null references auth.users(id) on delete cascade,
 parent_id uuid,
 section_type text not null default 'point' check (section_type in ('introduction','context','point','explanation','illustration','application','transition','conclusion','appeal','note')),
 title text not null default '', content text not null default '',
 sort_order integer not null default 0, is_private boolean not null default false,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 constraint sermon_sections_sermon_owner_fk foreign key (sermon_id, owner_id)
  references public.sermons(id, owner_id) on delete cascade,
 constraint sermon_sections_parent_owner_fk foreign key (parent_id, owner_id)
  references public.sermon_sections(id, owner_id) on delete cascade,
 unique(id, owner_id)
);

create table public.studies (
 id uuid primary key default gen_random_uuid(), owner_id uuid not null references auth.users(id) on delete cascade,
 title text not null check (char_length(trim(title)) between 1 and 240), passage_reference text,
 study_type text not null default 'exegetical' check (study_type in ('exegetical','thematic','historical','word_study','book_overview','devotional','other')),
 status text not null default 'in_progress' check (status in ('in_progress','completed','archived')),
 summary text, historical_context text, literary_context text, structure_analysis text,
 original_languages jsonb not null default '[]'::jsonb,
 biblical_connections jsonb not null default '[]'::jsonb,
 theological_themes jsonb not null default '[]'::jsonb,
 pastoral_application text, research_data jsonb not null default '{}'::jsonb,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique(id, owner_id)
);

create table public.study_notes (
 id uuid primary key default gen_random_uuid(), owner_id uuid not null references auth.users(id) on delete cascade,
 study_id uuid, passage_reference text,
 category text not null default 'observation' check (category in ('observation','interpretation','application','historical','literary','language','theology','question','other')),
 title text, content text not null default '', sort_order integer not null default 0,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 constraint study_notes_study_owner_fk foreign key (study_id, owner_id)
  references public.studies(id, owner_id) on delete cascade
);

create table public.sources (
 id uuid primary key default gen_random_uuid(), owner_id uuid not null references auth.users(id) on delete cascade,
 title text not null, authors text, publication_year integer, publisher text,
 source_type text not null default 'book' check (source_type in ('book','article','website','commentary','lexicon','grammar','academic_paper','other')),
 url text, isbn text, personal_notes text,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique(id, owner_id)
);

create table public.source_citations (
 id uuid primary key default gen_random_uuid(), owner_id uuid not null references auth.users(id) on delete cascade,
 source_id uuid not null, study_id uuid, sermon_id uuid,
 locator text, quotation text, note text, created_at timestamptz not null default now(),
 constraint citations_source_owner_fk foreign key (source_id, owner_id)
  references public.sources(id, owner_id) on delete cascade,
 constraint citations_study_owner_fk foreign key (study_id, owner_id)
  references public.studies(id, owner_id) on delete cascade,
 constraint citations_sermon_owner_fk foreign key (sermon_id, owner_id)
  references public.sermons(id, owner_id) on delete cascade,
 constraint citation_has_context check (study_id is not null or sermon_id is not null)
);

create table public.bible_notes (
 id uuid primary key default gen_random_uuid(), owner_id uuid not null references auth.users(id) on delete cascade,
 passage_reference text not null, translation_code text, title text, content text not null default '', color text,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table public.bible_bookmarks (
 id uuid primary key default gen_random_uuid(), owner_id uuid not null references auth.users(id) on delete cascade,
 passage_reference text not null, label text, color text, created_at timestamptz not null default now(),
 unique(owner_id, passage_reference)
);

create table public.ministry_events (
 id uuid primary key default gen_random_uuid(), owner_id uuid not null references auth.users(id) on delete cascade,
 title text not null check (char_length(trim(title)) between 1 and 200), description text, location text,
 starts_at timestamptz not null, ends_at timestamptz, timezone text not null default 'America/Sao_Paulo',
 event_type text not null default 'service' check (event_type in ('service','preaching','teaching','meeting','prayer','conference','other')),
 sermon_id uuid, study_id uuid,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 constraint event_time_order check (ends_at is null or ends_at >= starts_at),
 constraint events_sermon_owner_fk foreign key (sermon_id, owner_id)
  references public.sermons(id, owner_id) on delete set null (sermon_id),
 constraint events_study_owner_fk foreign key (study_id, owner_id)
  references public.studies(id, owner_id) on delete set null (study_id)
);

create table public.ai_generations (
 id uuid primary key default gen_random_uuid(), owner_id uuid not null references auth.users(id) on delete cascade,
 task_type text not null check (task_type in ('research','develop','generate','review','summarize','other')),
 model_provider text, model_name text, prompt_summary text,
 input_context jsonb not null default '{}'::jsonb, output_content text,
 source_references jsonb not null default '[]'::jsonb,
 status text not null default 'completed' check (status in ('queued','running','completed','failed')),
 created_at timestamptz not null default now()
);

create table public.media_assets (
 id uuid primary key default gen_random_uuid(), owner_id uuid not null references auth.users(id) on delete cascade,
 storage_path text not null, file_name text not null, mime_type text, size_bytes bigint,
 related_type text check (related_type in ('sermon','study','source','event','profile','other')),
 related_id uuid, created_at timestamptz not null default now(), unique(owner_id, storage_path),
 constraint media_assets_path_owner_check check (storage_path like owner_id::text || '/%')
);

create index sermons_owner_updated_idx on public.sermons(owner_id, updated_at desc);
create index sermons_series_idx on public.sermons(series_id);
create index sermon_sections_order_idx on public.sermon_sections(sermon_id, parent_id, sort_order);
create index studies_owner_updated_idx on public.studies(owner_id, updated_at desc);
create index study_notes_study_idx on public.study_notes(study_id, sort_order);
create index sources_owner_title_idx on public.sources(owner_id, title);
create index citations_study_idx on public.source_citations(study_id);
create index citations_sermon_idx on public.source_citations(sermon_id);
create index bible_notes_passage_idx on public.bible_notes(owner_id, passage_reference);
create index ministry_events_owner_start_idx on public.ministry_events(owner_id, starts_at);
create index ai_generations_owner_created_idx on public.ai_generations(owner_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.sermon_series enable row level security;
alter table public.sermons enable row level security;
alter table public.sermon_sections enable row level security;
alter table public.studies enable row level security;
alter table public.study_notes enable row level security;
alter table public.sources enable row level security;
alter table public.source_citations enable row level security;
alter table public.bible_notes enable row level security;
alter table public.bible_bookmarks enable row level security;
alter table public.ministry_events enable row level security;
alter table public.ai_generations enable row level security;
alter table public.media_assets enable row level security;

create policy "profiles_select_own" on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy "profiles_insert_own" on public.profiles for insert to authenticated with check (id = (select auth.uid()));
create policy "profiles_update_own" on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "series_manage_own" on public.sermon_series for all to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "sermons_manage_own" on public.sermons for all to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "sermon_sections_manage_own" on public.sermon_sections for all to authenticated
 using (owner_id = (select auth.uid()) and exists (select 1 from public.sermons s where s.id = sermon_id and s.owner_id = (select auth.uid())))
 with check (owner_id = (select auth.uid()) and exists (select 1 from public.sermons s where s.id = sermon_id and s.owner_id = (select auth.uid()))
 and (parent_id is null or exists (select 1 from public.sermon_sections p where p.id = parent_id and p.owner_id = (select auth.uid()))));
create policy "studies_manage_own" on public.studies for all to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "study_notes_manage_own" on public.study_notes for all to authenticated
 using (owner_id = (select auth.uid()) and (study_id is null or exists (select 1 from public.studies s where s.id = study_id and s.owner_id = (select auth.uid()))))
 with check (owner_id = (select auth.uid()) and (study_id is null or exists (select 1 from public.studies s where s.id = study_id and s.owner_id = (select auth.uid()))));
create policy "sources_manage_own" on public.sources for all to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "citations_manage_own" on public.source_citations for all to authenticated
 using (owner_id = (select auth.uid()) and exists (select 1 from public.sources s where s.id = source_id and s.owner_id = (select auth.uid())))
 with check (owner_id = (select auth.uid()) and exists (select 1 from public.sources s where s.id = source_id and s.owner_id = (select auth.uid()))
 and (study_id is null or exists (select 1 from public.studies st where st.id = study_id and st.owner_id = (select auth.uid())))
 and (sermon_id is null or exists (select 1 from public.sermons se where se.id = sermon_id and se.owner_id = (select auth.uid()))));
create policy "bible_notes_manage_own" on public.bible_notes for all to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "bible_bookmarks_manage_own" on public.bible_bookmarks for all to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "events_manage_own" on public.ministry_events for all to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "ai_generations_manage_own" on public.ai_generations for all to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "media_assets_manage_own" on public.media_assets for all to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));

grant select, insert, update, delete on public.profiles, public.sermon_series, public.sermons, public.sermon_sections,
 public.studies, public.study_notes, public.sources, public.source_citations, public.bible_notes, public.bible_bookmarks,
 public.ministry_events, public.ai_generations, public.media_assets to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('shema-private','shema-private',false,104857600,
 array['image/*','application/pdf','audio/*','video/mp4','text/plain','application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict (id) do nothing;
create policy "shema_storage_select_own" on storage.objects for select to authenticated
 using (bucket_id = 'shema-private' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "shema_storage_insert_own" on storage.objects for insert to authenticated
 with check (bucket_id = 'shema-private' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "shema_storage_update_own" on storage.objects for update to authenticated
 using (bucket_id = 'shema-private' and (storage.foldername(name))[1] = (select auth.uid())::text)
 with check (bucket_id = 'shema-private' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "shema_storage_delete_own" on storage.objects for delete to authenticated
 using (bucket_id = 'shema-private' and (storage.foldername(name))[1] = (select auth.uid())::text);

create trigger profiles_set_updated_at before update on public.profiles for each row execute function public.set_updated_at();
create trigger series_set_updated_at before update on public.sermon_series for each row execute function public.set_updated_at();
create trigger sermons_set_updated_at before update on public.sermons for each row execute function public.set_updated_at();
create trigger sermon_sections_set_updated_at before update on public.sermon_sections for each row execute function public.set_updated_at();
create trigger studies_set_updated_at before update on public.studies for each row execute function public.set_updated_at();
create trigger study_notes_set_updated_at before update on public.study_notes for each row execute function public.set_updated_at();
create trigger sources_set_updated_at before update on public.sources for each row execute function public.set_updated_at();
create trigger bible_notes_set_updated_at before update on public.bible_notes for each row execute function public.set_updated_at();
create trigger events_set_updated_at before update on public.ministry_events for each row execute function public.set_updated_at();
