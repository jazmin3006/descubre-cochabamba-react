import { getSupabaseClient } from '../lib/supabase.js'

export async function listDestinations() {
  const { data, error } = await getSupabaseClient()
    .from('destinations')
    .select('id,slug,name,category,location,visit_time,price,rating,image_url,description')
    .order('name')

  if (error) throw error

  return (data ?? []).map((destination) => ({
    id: destination.id,
    slug: destination.slug,
    name: destination.name,
    category: destination.category,
    location: destination.location,
    time: destination.visit_time,
    price: destination.price,
    rating: String(destination.rating),
    image: destination.image_url,
    description: destination.description,
  }))
}

export async function createReservation(reservation) {
  const code = `COCHA-${crypto.randomUUID().slice(0, 8).toUpperCase()}`

  const { error } = await getSupabaseClient()
    .from('reservations')
    .insert({
      code,
      destination_id: reservation.destinationId,
      reservation_date: reservation.date,
      reservation_time: reservation.time,
      people: reservation.people,
      customer_name: reservation.name,
      email: reservation.email,
      phone: reservation.phone,
    })

  if (error) throw error

  return { ...reservation, code, createdAt: new Date().toISOString() }
}
