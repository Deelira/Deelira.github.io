-- Painel administrativo do portfólio (21/12/2026)
-- Rodar uma vez no SQL Editor do Supabase jobs-fotografias.
-- Não altera tabelas, funções ou buckets do Jobs/Live Fotos.
-- Idempotente: pode rodar de novo sem apagar conteúdo já editado.

create extension if not exists pgcrypto;

create or replace function public.portfolio_eh_admin()
returns boolean
language sql
stable
as $$
  select coalesce(auth.jwt() ->> 'email', '') = 'alisson@lira.com.br';
$$;

create table if not exists public.portfolio_content (
  id text primary key,
  draft_data jsonb not null default '{}'::jsonb,
  published_data jsonb,
  version integer not null default 1,
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  constraint portfolio_content_draft_object check (jsonb_typeof(draft_data) = 'object'),
  constraint portfolio_content_published_object check (
    published_data is null or jsonb_typeof(published_data) = 'object'
  )
);

create table if not exists public.portfolio_identities (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  legacy_key text unique,
  name text not null,
  category text not null default 'Identidade visual',
  slogan text not null default '',
  description text not null default '',
  palette jsonb not null default '[]'::jsonb,
  typography text not null default '',
  tags jsonb not null default '[]'::jsonb,
  pages jsonb not null default '[]'::jsonb,
  cover_index integer not null default 0,
  pdf_path text,
  source_filename text,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  constraint portfolio_identities_palette_array check (jsonb_typeof(palette) = 'array'),
  constraint portfolio_identities_tags_array check (jsonb_typeof(tags) = 'array'),
  constraint portfolio_identities_pages_array check (jsonb_typeof(pages) = 'array'),
  constraint portfolio_identities_cover_nonnegative check (cover_index >= 0)
);

create index if not exists portfolio_identities_public_idx
  on public.portfolio_identities (published, sort_order, created_at);

alter table public.portfolio_content enable row level security;
alter table public.portfolio_identities enable row level security;

revoke all on public.portfolio_content from anon, authenticated;
revoke all on public.portfolio_identities from anon, authenticated;
-- Visitante lê só colunas publicadas; rascunho e caminho do PDF ficam fora.
grant select (id, published_data, published_at) on public.portfolio_content to anon;
grant select (
  id, slug, legacy_key, name, category, slogan, description, palette,
  typography, tags, pages, cover_index, published, sort_order, published_at
) on public.portfolio_identities to anon;
grant select on public.portfolio_content to authenticated;
grant select on public.portfolio_identities to authenticated;
grant insert, update, delete on public.portfolio_content to authenticated;
grant insert, update, delete on public.portfolio_identities to authenticated;

drop policy if exists "portfolio content public read" on public.portfolio_content;
create policy "portfolio content public read"
  on public.portfolio_content for select
  to anon
  using (published_data is not null);

drop policy if exists "portfolio content admin write" on public.portfolio_content;
create policy "portfolio content admin write"
  on public.portfolio_content for all
  to authenticated
  using (public.portfolio_eh_admin())
  with check (public.portfolio_eh_admin());

drop policy if exists "portfolio identities public read" on public.portfolio_identities;
create policy "portfolio identities public read"
  on public.portfolio_identities for select
  to anon
  using (published = true);

drop policy if exists "portfolio identities admin write" on public.portfolio_identities;
create policy "portfolio identities admin write"
  on public.portfolio_identities for all
  to authenticated
  using (public.portfolio_eh_admin())
  with check (public.portfolio_eh_admin());

-- Imagens otimizadas das identidades publicadas. O bucket é público para
-- leitura por CDN, mas só o admin escreve/apaga. Rascunhos usam caminhos
-- opacos; o visitante só recebe URLs de registros publicados.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-public', 'portfolio-public', true, 8388608,
  array['image/webp', 'image/jpeg', 'image/png']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- PDF original entregue pelo chefe: privado, nunca servido ao visitante.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-private', 'portfolio-private', false, 31457280,
  array['application/pdf']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Sem policy de leitura/listagem para visitante: a URL pública do bucket
-- serve a imagem publicada, mas ninguém lista caminhos de rascunhos.
drop policy if exists "portfolio public images read" on storage.objects;

drop policy if exists "portfolio public images admin write" on storage.objects;
create policy "portfolio public images admin write"
  on storage.objects for all
  to authenticated
  using (bucket_id = 'portfolio-public' and public.portfolio_eh_admin())
  with check (bucket_id = 'portfolio-public' and public.portfolio_eh_admin());

drop policy if exists "portfolio private pdf admin" on storage.objects;
create policy "portfolio private pdf admin"
  on storage.objects for all
  to authenticated
  using (bucket_id = 'portfolio-private' and public.portfolio_eh_admin())
  with check (bucket_id = 'portfolio-private' and public.portfolio_eh_admin());

-- Identidades atuais como registros editáveis ligados ao fallback embutido.
-- pages=[] significa: manter imagens atuais do HTML até importar o PDF.
insert into public.portfolio_identities (
  slug, legacy_key, name, category, slogan, description, palette,
  typography, tags, pages, cover_index, published, sort_order, published_at
) values
(
  'cafe-do-vale', 'cafe', 'Café do Vale', 'Identidade visual · Cafeteria',
  '“A pausa que o seu dia merece.”',
  'A identidade do Café do Vale combina a tradição do café com uma sensação de pausa, aconchego e simplicidade. O desenho linear da xícara e a fonte serifada criam uma personalidade acolhedora, elegante e atemporal.',
  '[{"name":"Marrom café","hex":"#3B1D11"},{"name":"Off-white","hex":"#F6F5F3"},{"name":"Bege quente","hex":"#D9C8B8"},{"name":"Marrom médio","hex":"#75513F"}]'::jsonb,
  'Playfair Display · Montserrat',
  '["Logotipo e versões","Paleta cromática","Cartão de visita","Copo","Sacola de papel","Avental","Fachada"]'::jsonb,
  '[]'::jsonb, 0, true, 1, now()
),
(
  'ana-clara-alves', 'ana', 'Ana Clara Alves', 'Identidade visual · Psicóloga',
  'Acolhimento · confiança · leveza · crescimento · transformação',
  'Uma identidade visual que traduz acolhimento, transformação e desenvolvimento humano com leveza, elegância e profissionalismo. O símbolo une a árvore e a borboleta ao contorno do cérebro — crescimento e transformação como centro da marca.',
  '[{"name":"","hex":"#D4A373"},{"name":"","hex":"#A28DA2"},{"name":"","hex":"#6B8F80"},{"name":"","hex":"#A7AD91"},{"name":"","hex":"#F5F2EB"},{"name":"","hex":"#8C6E5A"}]'::jsonb,
  'Aref Ruqaa Ink · DM Sans',
  '["Logotipo e versões","Paleta de cores","Elementos e símbolos","Receituário","Cartão de visita","Fachada e placa"]'::jsonb,
  '[]'::jsonb, 0, true, 2, now()
)
on conflict (slug) do nothing;
