import { NextRequest } from 'next/server'
import { getSupabaseAdmin } from './supabase'

export async function getUserIdFromRequest(
  request: NextRequest
): Promise<string | null> {
  const authHeader = request.headers.get('authorization')

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null
  }

  const token = authHeader.substring(7)

  try {
    const supabase = getSupabaseAdmin()
    if (!supabase) return null
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(token)

    if (error || !user) {
      return null
    }

    return user.id
  } catch {
    return null
  }
}
