'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import ObservationCard from '@/components/ObservationCard'

interface Observation {
  id: string
  type: 'animal' | 'plant' | 'event'
  species_name: string
  description?: string
  image_url?: string
  location_area: string
  observed_at: string
}

interface GroupedObservations {
  [date: string]: Observation[]
}

export default function TimelinePage() {
  const [observations, setObservations] = useState<GroupedObservations>({})
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const offsetRef = useRef(0)
  const loadingRef = useRef(false)

  const fetchData = useCallback(async (reset = false) => {
    if (loadingRef.current) return
    loadingRef.current = true
    setLoading(true)

    const currentOffset = reset ? 0 : offsetRef.current

    try {
      const res = await fetch(`/api/observations?limit=20&offset=${currentOffset}`)
      const data = await res.json()
      const items = Array.isArray(data) ? data : []

      if (items.length === 0) {
        setHasMore(false)
      } else {
        const grouped: GroupedObservations = {}
        items.forEach((obs: Observation) => {
          const date = new Date(obs.observed_at).toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })
          if (!grouped[date]) {
            grouped[date] = []
          }
          grouped[date].push(obs)
        })

        if (reset) {
          setObservations(grouped)
        } else {
          setObservations((prev) => {
            const merged = { ...prev }
            Object.keys(grouped).forEach((date) => {
              if (!merged[date]) {
                merged[date] = grouped[date]
              } else {
                merged[date] = [...merged[date], ...grouped[date]]
              }
            })
            return merged
          })
        }
        offsetRef.current = currentOffset + items.length
      }
    } catch {
      setHasMore(false)
    }

    loadingRef.current = false
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchData(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      if (loadingRef.current || !hasMore) return
      const scrollPosition = window.innerHeight + document.documentElement.scrollTop
      const threshold = document.documentElement.scrollHeight - 100
      if (scrollPosition >= threshold) {
        fetchData(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasMore])

  const dates = Object.keys(observations).sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime()
  )

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="sticky top-0 bg-white shadow-sm z-10 p-4">
        <h1 className="text-xl font-bold text-green-700">观测时间线</h1>
      </div>

      <div className="p-4 space-y-6">
        {dates.map((date) => (
          <div key={date}>
            <h2 className="text-lg font-semibold text-gray-700 mb-3">{date}</h2>
            <div className="space-y-3">
              {observations[date].map((obs) => (
                <ObservationCard key={obs.id} observation={obs} />
              ))}
            </div>
          </div>
        ))}

        {loading && (
          <div className="text-center py-4 text-gray-500">加载中...</div>
        )}

        {!hasMore && dates.length > 0 && (
          <div className="text-center py-4 text-gray-400">没有更多记录了</div>
        )}

        {dates.length === 0 && !loading && (
          <div className="text-center py-10 text-gray-400">暂无观测记录</div>
        )}
      </div>
    </div>
  )
}
