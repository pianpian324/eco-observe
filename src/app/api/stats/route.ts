import { NextResponse } from 'next/server'
import { getStats } from '@/lib/observations'

export async function GET() {
  try {
    const stats = await getStats()
    return NextResponse.json(stats)
  } catch (error) {
    return NextResponse.json(
      { total: 0, animal: 0, plant: 0, event: 0 },
      { status: 500 }
    )
  }
}
