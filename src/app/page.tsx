import BottomNav from '@/components/BottomNav'
import StatCard from '@/components/StatCard'
import ObservationCard from '@/components/ObservationCard'
import { getObservations, getStats } from '@/lib/observations'

export default async function Home() {
  let stats = { total: 0, animal: 0, plant: 0, event: 0 }
  let observations: Array<{
    id: string
    type: 'animal' | 'plant' | 'event'
    species_name: string
    description?: string
    image_url?: string
    location_area: string
    observed_at: string
  }> = []

  try {
    const [s, o] = await Promise.all([
      getStats(),
      getObservations({ limit: 10 }),
    ])
    stats = s
    observations = o.map((obs) => ({
      id: obs.id,
      type: obs.type,
      species_name: obs.species_name,
      description: obs.description,
      image_url: obs.image_url,
      location_area: obs.location_area || '未知',
      observed_at: obs.observed_at,
    }))
  } catch {
    // keep defaults
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <header className="bg-gradient-to-r from-green-600 to-green-500 text-white px-4 py-6">
        <div className="max-w-lg mx-auto">
          <h1 className="text-2xl font-bold mb-1">生态观测</h1>
          <p className="text-green-100 text-sm mb-4">记录自然，发现生命之美</p>
          <a
            href="/record"
            className="inline-flex items-center gap-2 bg-white text-green-600 px-4 py-2 rounded-full font-medium text-sm hover:bg-green-50 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            快速记录
          </a>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-6">
        <section className="mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">观测统计</h2>
          <div className="grid grid-cols-2 gap-3">
            <StatCard title="总记录" value={stats.total} icon="total" color="bg-green-500" />
            <StatCard title="动物" value={stats.animal} icon="animal" color="bg-amber-500" />
            <StatCard title="植物" value={stats.plant} icon="plant" color="bg-emerald-500" />
            <StatCard title="事件" value={stats.event} icon="event" color="bg-blue-500" />
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-gray-800">最新记录</h2>
            <a href="/timeline" className="text-sm text-green-600 hover:text-green-700">查看全部</a>
          </div>
          {observations.length > 0 ? (
            <div className="space-y-3">
              {observations.map((obs) => (
                <ObservationCard key={obs.id} observation={obs} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl p-8 text-center">
              <div className="text-4xl mb-3">🌱</div>
              <p className="text-gray-500 mb-4">还没有观测记录</p>
              <a
                href="/record"
                className="inline-flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full font-medium text-sm hover:bg-green-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                记录第一条
              </a>
            </div>
          )}
        </section>
      </main>

      <BottomNav activeId="home" />
    </div>
  )
}
