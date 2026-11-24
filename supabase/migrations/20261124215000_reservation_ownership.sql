-- Preserve historical reservations. Only new API inserts receive an owner.
alter table public.reservations
  add column user_id uuid references auth.users(id) on delete set null;

alter table public.reservations alter column user_id set default auth.uid();

create index reservations_user_id_idx on public.reservations (user_id);

drop policy if exists "Reservas: creación pública" on public.reservations;
revoke all on public.reservations from public, anon, authenticated;

grant insert (code, destination_id, reservation_date, reservation_time, people, customer_name, email, phone)
  on public.reservations to authenticated;
grant select (code, destination_id, reservation_date, reservation_time, people)
  on public.reservations to authenticated;

create policy "Users can create their own reservations"
  on public.reservations for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and char_length(trim(customer_name)) between 3 and 120
    and char_length(email) <= 254
    and email ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'
    and phone ~ '^[0-9]{8}$'
    and reservation_date >= (now() at time zone 'America/La_Paz')::date
    and reservation_time in ('09:00', '11:00', '14:00', '16:00')
    and people between 1 and 15
  );

create policy "Users can view their own reservations"
  on public.reservations for select to authenticated
  using (user_id = (select auth.uid()));
