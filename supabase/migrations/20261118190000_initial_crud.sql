create extension if not exists pgcrypto;

create table if not exists public.destinations (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category text not null,
  location text not null,
  visit_time text not null,
  price text not null,
  rating numeric(2,1),
  image_url text not null,
  description text not null,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.reservations (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  destination_id uuid not null references public.destinations(id) on delete restrict,
  reservation_date date not null,
  reservation_time time not null,
  people smallint not null check (people between 1 and 15),
  customer_name text not null,
  email text not null,
  phone text not null,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists reservations_destination_id_idx
  on public.reservations(destination_id);

alter table public.destinations enable row level security;
alter table public.reservations enable row level security;

create policy "Destinos públicos de lectura"
  on public.destinations
  for select
  to anon, authenticated
  using (true);

create policy "Reservas: creación pública"
  on public.reservations
  for insert
  to anon, authenticated
  with check (
    char_length(customer_name) between 3 and 120
    and char_length(email) between 3 and 254
    and phone ~ '^[0-9]{8}$'
    and people between 1 and 15
  );

grant usage on schema public to anon, authenticated;
grant select on table public.destinations to anon, authenticated;
grant insert on table public.reservations to anon, authenticated;

insert into public.destinations
  (slug, name, category, location, visit_time, price, rating, image_url, description)
values
  ('cristo-de-la-concordia', 'Cristo de la Concordia', 'Cultura', 'San Pedro, Cochabamba', '1–2 horas', 'Consultar tarifa de acceso', 4.8, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANdGcQOwRCcJhT41ZbIgAllbev247FBrHc7vh7vaBlD6rOsmg&s=10', 'Uno de los símbolos más reconocidos de Cochabamba. Su mirador permite disfrutar una vista panorámica de la ciudad y sus alrededores.'),
  ('laguna-angostura', 'Laguna Angostura', 'Naturaleza', 'Valle Alto, Cochabamba', '2–4 horas', 'Acceso variable según actividad', 4.5, 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0b/00/03/93/cam01225-largejpg.jpg?w=1200&h=-1&s=1', 'Destino ideal para descansar y disfrutar del paisaje. Sus alrededores permiten realizar actividades recreativas y pasar una jornada al aire libre.'),
  ('palacio-portales', 'Palacio Portales', 'Historia', 'Queru Queru, Cochabamba', '1–2 horas', 'Consultar tarifa de visita', 4.7, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANdGcRoEfQmuvgnxX4LzWQCqqGa-9xbT1VPB6s1mN3lmb8vQ&s=10', 'Edificio patrimonial reconocido por su arquitectura, jardines y valor cultural. Una visita recomendada para conocer parte de la historia de la ciudad.'),
  ('parque-nacional-tunari', 'Parque Nacional Tunari', 'Aventura', 'Cordillera del Tunari', '3–6 horas', 'Según ruta y actividad', 4.7, 'https://www.laregion.bo/wp-content/uploads/2022/08/tunari.jpg', 'Área natural con montañas y paisajes para caminatas, contemplación y aventura. La duración depende del recorrido elegido.'),
  ('plaza-14-de-septiembre', 'Plaza 14 de Septiembre', 'Cultura', 'Centro histórico', '1 hora', 'Gratuito', 4.6, 'https://thumbs.dreamstime.com/b/de-septiembre-y-catedral-metropolitana-cochabamba-bolivia-foto-alta-calidad-238478276.jpg', 'Corazón del centro histórico de Cochabamba, rodeado de arquitectura representativa, espacios públicos y puntos de interés urbano.'),
  ('convento-de-santa-teresa', 'Convento de Santa Teresa', 'Historia', 'Centro de Cochabamba', '1–2 horas', 'Consultar tarifa de visita', 4.6, 'https://www.laregion.bo/wp-content/uploads/2015/10/Santa_Teresa.jpg', 'Patrimonio histórico y arquitectónico del centro de Cochabamba. Su recorrido permite conocer parte de la historia y arquitectura colonial.')
  on conflict (slug) do update set
  name = excluded.name,
  category = excluded.category,
  location = excluded.location,
  visit_time = excluded.visit_time,
  price = excluded.price,
  rating = excluded.rating,
  image_url = excluded.image_url,
  description = excluded.description;
