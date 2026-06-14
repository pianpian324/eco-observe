'use client'

import { useState, useEffect } from 'react'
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

export default function ProfilePage() {
  const [observations, setObservations] = useState<Observation[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  
  useEffect(() => {
    fetchMyObservations()
  }, [])
  
  const fetchMyObservations = async () => {
    setLoading(true)
    const res = await fetch('/api/observations?limit=50')
    const data = await res.json()
    setObservations(data.slice(0, 10))
    setLoading(false)
  }
  
  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这条记录吗？')) return
    
    const res = await fetch(`/api/observations/${id}`, {
      method: 'DELETE'
    })
    
    if (res.ok) {
      setObservations(prev => prev.filter(obs => obs.id !== id))
    }
  }
  
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-green-600 text-white p-6">
        <h1 className="text-2xl font-bold">我的观测记录</h1>
        <p className="text-green-100 mt-1">共 {observations.length} 条记录</p>
      </div>
      
      <div className="p-4 space-y-3">
        {observations.map(obs => (
          <div key={obs.id} className="relative">
            <ObservationCard observation={obs} />
            <div className="absolute top-2 right-2 flex gap-2">
              <button
                onClick={() => setEditingId(obs.id)}
                className="p-2 bg-white rounded-full shadow text-blue-500 hover:bg-blue-50"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </button>
              <button
                onClick={() => handleDelete(obs.id)}
                className="p-2 bg-white rounded-full shadow text-red-500 hover:bg-red-50"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        ))}
        
        {loading && (
          <div className="text-center py-8 text-gray-500">加载中...</div>
        )}
        
        {!loading && observations.length === 0 && (
          <div className="text-center py-10 text-gray-400">
            暂无记录，<a href="/record" className="text-green-600">去记录</a>
          </div>
        )}
      </div>
    </div>
  )
}