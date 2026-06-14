'use client'

import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'

const MapView = dynamic(() => import('@/components/MapView'), { ssr: false })

interface Observation {
  id: string
  type: 'animal' | 'plant' | 'event'
  species_name: string
  description?: string
  image_url?: string
  latitude?: number
  longitude?: number
  location_area: string
  observed_at: string
}

const TYPES: { value: string | null; label: string }[] = [
  { value: null, label: '全部' },
  { value: 'animal', label: '动物' },
  { value: 'plant', label: '植物' },
  { value: 'event', label: '事件' },
]

export default function MapPage() {
  const [observations, setObservations] = useState<Observation[]>([])
  const [filter, setFilter] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const url = filter
          ? `/api/observations?type=${filter}&limit=200`
          : '/api/observations?limit=200'
        const res = await fetch(url)
        const data = await res.json()
        setObservations(Array.isArray(data) ? data : [])
      } catch {
        setObservations([])
      }
      setLoading(false)
    }
    load()
  }, [filter])

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* 头部 */}
      <div className="bg-white shadow-sm p-4 z-10">
        <h1 className="text-lg font-bold text-green-700 mb-3">观测地图</h1>
        <div className="flex gap-2 overflow-x-auto">
          {TYPES.map((t) => (
            <button
              key={t.value || 'all'}
              onClick={() => setFilter(t.value)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                filter === t.value
                  ? 'bg-green-500 text-white shadow'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        {loading && (
          <div className="mt-2 text-xs text-gray-500">加载中...</div>
        )}
        {!loading && observations.length === 0 && (
          <div className="mt-2 text-xs text-gray-500">
            当前筛选条件下没有记录
          </div>
        )}
      </div>

      {/* 地图 */}
      <div className="flex-1 relative">
        <MapView observations={observations} />
        {observations.length > 0 && (
          <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-3 shadow-lg max-w-lg mx-auto">
            <div className="flex items-center justify-around text-xs">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
                <span className="text-gray-600">动物</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
                <span className="text-gray-600">植物</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-blue-500 inline-block" />
                <span className="text-gray-600">事件</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
