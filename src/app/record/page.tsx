'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'

const LOCATION_AREAS = [
  { value: 'yanchi', label: '盐池' },
  { value: 'street', label: '街道' },
  { value: 'zhongtiao', label: '中条山' },
]

const OBSERVATION_TYPES = [
  { value: 'animal', label: '动物', emoji: '🦋' },
  { value: 'plant', label: '植物', emoji: '🌿' },
  { value: 'event', label: '生物事件', emoji: '✨' },
]

export default function RecordPage() {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [type, setType] = useState<string>('animal')
  const [speciesName, setSpeciesName] = useState('')
  const [description, setDescription] = useState('')
  const [locationArea, setLocationArea] = useState<string>('yanchi')
  const [latitude, setLatitude] = useState<number | null>(null)
  const [longitude, setLongitude] = useState<number | null>(null)
  const [locationError, setLocationError] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setImagePreview(url)
    }
  }

  const getLocation = () => {
    setLocationError(false)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLatitude(position.coords.latitude)
          setLongitude(position.coords.longitude)
        },
        () => {
          setLocationError(true)
        }
      )
    } else {
      setLocationError(true)
    }
  }

  const handleSubmit = async () => {
    setError(null)
    if (!speciesName.trim()) {
      setError('请输入物种名称')
      return
    }

    setIsSubmitting(true)

    try {
      const res = await fetch('/api/observations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: 'local',
          type,
          species_name: speciesName,
          description,
          image_url: imagePreview,
          latitude,
          longitude,
          location_area: locationArea,
          observed_at: new Date().toISOString(),
        }),
      })

      if (res.ok) {
        router.push('/')
      } else {
        const err = await res.json()
        setError(err.error || '提交失败')
      }
    } catch {
      setError('网络错误，请稍后再试')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      <header className="flex items-center gap-4 px-4 py-4 bg-white border-b sticky top-0 z-10">
        <button
          onClick={() => router.push('/')}
          className="p-2 rounded-full hover:bg-gray-100"
          aria-label="返回"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-lg font-semibold">记录观测</h1>
      </header>

      <main className="max-w-lg mx-auto p-4 space-y-4">
        {error && (
          <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm border border-red-200">
            {error}
          </div>
        )}

        {/* 图片上传 */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <label className="block text-sm font-medium mb-3 text-gray-700">图片</label>
          <input
            type="file"
            ref={fileInputRef}
            accept="image/*"
            capture="environment"
            onChange={handleImageSelect}
            className="hidden"
          />
          <div
            onClick={() => fileInputRef.current?.click()}
            className="w-full aspect-video rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-3 hover:border-green-400 hover:bg-green-50 transition-colors cursor-pointer overflow-hidden"
          >
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="预览"
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-gray-500 text-sm">点击拍照或选择图片</span>
              </>
            )}
          </div>
        </div>

        {/* 观测类型 */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <label className="block text-sm font-medium mb-3 text-gray-700">观测类型</label>
          <div className="flex gap-2">
            {OBSERVATION_TYPES.map((t) => (
              <button
                key={t.value}
                onClick={() => setType(t.value)}
                className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-colors ${
                  type === t.value
                    ? 'bg-green-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <div className="text-lg mb-1">{t.emoji}</div>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* 物种名称 */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <label className="block text-sm font-medium mb-2 text-gray-700">物种名称</label>
          <input
            type="text"
            value={speciesName}
            onChange={(e) => setSpeciesName(e.target.value)}
            placeholder="例如：白鹭、野菊、候鸟迁徙..."
            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-400 transition"
          />
        </div>

        {/* 位置选择 */}
        <div className="bg-white rounded-xl p-4 shadow-sm space-y-4">
          <label className="block text-sm font-medium text-gray-700">位置</label>

          <button
            onClick={getLocation}
            className="w-full py-3 px-4 rounded-lg bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {latitude && longitude ? '已定位，重新获取' : '获取当前位置'}
          </button>

          {latitude && longitude && (
            <div className="text-sm text-green-600 bg-green-50 p-2 rounded-lg">
              ✓ 坐标: {latitude.toFixed(4)}, {longitude.toFixed(4)}
            </div>
          )}

          {locationError && (
            <div className="text-sm text-orange-600">
              ⚠ 无法获取位置，请手动选择区域
            </div>
          )}

          <div>
            <div className="text-xs text-gray-500 mb-2">或选择大致区域:</div>
            <div className="flex gap-2">
              {LOCATION_AREAS.map((area) => (
                <button
                  key={area.value}
                  onClick={() => setLocationArea(area.value)}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                    locationArea === area.value
                      ? 'bg-green-500 text-white shadow'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {area.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 描述 */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <label className="block text-sm font-medium mb-2 text-gray-700">描述</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="描述你所观察到的细节..."
            rows={4}
            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-400 resize-none transition"
          />
        </div>

        {/* 提交按钮 */}
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="w-full py-4 rounded-xl bg-green-500 text-white font-semibold hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-green-200"
        >
          {isSubmitting ? '提交中...' : '✓ 提交观测记录'}
        </button>
      </main>
    </div>
  )
}
