import { getSupabaseAdmin, isSupabaseAvailable } from './supabase'

export interface Observation {
  id: string
  user_id: string
  type: 'animal' | 'plant' | 'event'
  species_name: string
  description?: string
  image_url?: string
  latitude?: number
  longitude?: number
  location_area?: string
  observed_at: string
  created_at: string
  updated_at: string
}

const STORAGE_KEY = 'eco_observations_local'

function getLocalObservations(): Observation[] {
  try {
    const data = globalThis.localStorage?.getItem(STORAGE_KEY)
    if (data) return JSON.parse(data)
  } catch {
    // ignore
  }
  return [
    {
      id: 'local-demo-1',
      user_id: 'demo',
      type: 'animal',
      species_name: '白鹭',
      description: '在盐池边发现一只白鹭正在觅食',
      image_url: '',
      latitude: 34.85,
      longitude: 111.15,
      location_area: 'yanchi',
      observed_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      created_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      updated_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    },
    {
      id: 'local-demo-2',
      user_id: 'demo',
      type: 'plant',
      species_name: '野菊',
      description: '中条山脚下一片野菊花正在盛开',
      image_url: '',
      latitude: 34.92,
      longitude: 111.22,
      location_area: 'zhongtiao',
      observed_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
      created_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
      updated_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    },
    {
      id: 'local-demo-3',
      user_id: 'demo',
      type: 'event',
      species_name: '候鸟迁徙',
      description: '观察到大群候鸟经过盐池上空',
      image_url: '',
      latitude: 34.87,
      longitude: 111.18,
      location_area: 'yanchi',
      observed_at: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
      created_at: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
      updated_at: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    },
  ]
}

function saveLocalObservations(items: Observation[]) {
  try {
    globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // ignore
  }
}

export async function getObservations(options: {
  type?: string
  limit?: number
  offset?: number
}): Promise<Observation[]> {
  const { type, limit = 20, offset = 0 } = options

  if (isSupabaseAvailable()) {
    const supabase = getSupabaseAdmin()
    let query = supabase!
      .from('observations')
      .select('*')
      .order('observed_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (type) {
      query = query.eq('type', type)
    }

    const { data, error } = await query
    if (error) throw error
    return data as Observation[]
  }

  let items = getLocalObservations()
  if (type) items = items.filter((i) => i.type === type)
  items.sort((a, b) => new Date(b.observed_at).getTime() - new Date(a.observed_at).getTime())
  return items.slice(offset, offset + limit)
}

export async function createObservation(
  body: Omit<Observation, 'id' | 'created_at' | 'updated_at'> & Partial<Pick<Observation, 'id' | 'created_at' | 'updated_at'>>
): Promise<Observation> {
  const now = new Date().toISOString()
  const record: Observation = {
    id: body.id || crypto.randomUUID(),
    user_id: body.user_id || 'local',
    type: body.type,
    species_name: body.species_name,
    description: body.description,
    image_url: body.image_url,
    latitude: body.latitude,
    longitude: body.longitude,
    location_area: body.location_area,
    observed_at: body.observed_at || now,
    created_at: now,
    updated_at: now,
  }

  if (isSupabaseAvailable()) {
    const supabase = getSupabaseAdmin()
    const { data, error } = await supabase!
      .from('observations')
      .insert({
        user_id: record.user_id,
        type: record.type,
        species_name: record.species_name,
        description: record.description,
        image_url: record.image_url,
        latitude: record.latitude,
        longitude: record.longitude,
        location_area: record.location_area,
        observed_at: record.observed_at,
      })
      .select()
      .single()

    if (error) throw error
    return data as Observation
  }

  const items = getLocalObservations()
  items.unshift(record)
  saveLocalObservations(items)
  return record
}

export async function updateObservation(
  id: string,
  body: Partial<Observation>
): Promise<Observation> {
  const now = new Date().toISOString()

  if (isSupabaseAvailable()) {
    const supabase = getSupabaseAdmin()
    const { data, error } = await supabase!
      .from('observations')
      .update({ ...body, updated_at: now })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data as Observation
  }

  const items = getLocalObservations()
  const idx = items.findIndex((i) => i.id === id)
  if (idx < 0) throw new Error('记录不存在')
  items[idx] = { ...items[idx], ...body, updated_at: now }
  saveLocalObservations(items)
  return items[idx]
}

export async function deleteObservation(id: string): Promise<void> {
  if (isSupabaseAvailable()) {
    const supabase = getSupabaseAdmin()
    const { error } = await supabase!.from('observations').delete().eq('id', id)
    if (error) throw error
    return
  }

  const items = getLocalObservations()
  const filtered = items.filter((i) => i.id !== id)
  saveLocalObservations(filtered)
}

export async function getStats(): Promise<{
  total: number
  animal: number
  plant: number
  event: number
}> {
  if (isSupabaseAvailable()) {
    const supabase = getSupabaseAdmin()
    const q = (t?: string) =>
      t
        ? supabase!.from('observations').select('*', { count: 'exact', head: true }).eq('type', t)
        : supabase!.from('observations').select('*', { count: 'exact', head: true })

    const [{ count: total }, { count: animals }, { count: plants }, { count: events }] =
      await Promise.all([q(), q('animal'), q('plant'), q('event')])

    return {
      total: total || 0,
      animal: animals || 0,
      plant: plants || 0,
      event: events || 0,
    }
  }

  const items = getLocalObservations()
  return {
    total: items.length,
    animal: items.filter((i) => i.type === 'animal').length,
    plant: items.filter((i) => i.type === 'plant').length,
    event: items.filter((i) => i.type === 'event').length,
  }
}
