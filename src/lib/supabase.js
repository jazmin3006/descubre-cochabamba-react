import { createClient } from '@supabase/supabase-js'

let supabaseClient

export function getSupabaseClient() {
  const url = import.meta.env.VITE_SUPABASE_URL
  const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

  if (!url || !publishableKey) {
    throw new Error(
      'Configura VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY en el archivo .env local.',
    )
  }

  if (!supabaseClient) {
    supabaseClient = createClient(url, publishableKey)
  }

  return supabaseClient
}
