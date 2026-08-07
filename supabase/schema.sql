create table if not exists services (
  id bigint generated always as identity primary key,
  name text not null,
  description text not null,
  image text not null,
  sort_order bigint not null default 0
);

create table if not exists gallery (
  id bigint generated always as identity primary key,
  image_url text not null,
  name text
);

create table if not exists messages (
  id bigint generated always as identity primary key,
  fullname text not null,
  email text not null,
  phone text,
  service text,
  waktu text,
  deskripsi text,
  is_read bigint not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists admin_users (
  id bigint generated always as identity primary key,
  username text unique not null,
  password_hash text not null
);

create policy "storage public read gallery"
on storage.objects for select
to public
using (bucket_id = 'gallery');
