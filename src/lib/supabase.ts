import { createClient, SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.next_public_supabase_url || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.next_public_supabase_anon_key || ''
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.supabase_service_role_key || ''

const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey)
const isAdminConfigured = !!(supabaseUrl && supabaseServiceRoleKey)

let client: SupabaseClient | null = null
let adminClient: SupabaseClient | null = null

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null
  if (!client) {
    client = createClient(supabaseUrl, supabaseAnonKey)
  }
  return client
}

export function getSupabaseAdmin(): SupabaseClient | null {
  if (!isAdminConfigured) return null
  if (!adminClient) {
    adminClient = createClient(supabaseUrl, supabaseServiceRoleKey)
  }
  return adminClient
}

export function isSupabaseAvailable(): boolean {
  return isAdminConfigured
}
