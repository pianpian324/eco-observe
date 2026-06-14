interface ObservationCardProps {
  observation: {
    id: string
    type: 'animal' | 'plant' | 'event'
    species_name: string
    description?: string
    image_url?: string
    location_area?: string
    observed_at: string
  }
}

const typeConfig = {
  animal: { emoji: '🦋', label: '动物', color: 'bg-amber-100 text-amber-700', borderColor: 'border-amber-300' },
  plant: { emoji: '🌿', label: '植物', color: 'bg-green-100 text-green-700', borderColor: 'border-green-300' },
  event: { emoji: '✨', label: '事件', color: 'bg-blue-100 text-blue-700', borderColor: 'border-blue-300' },
}

const areaLabels: Record<string, string> = {
  yanchi: '盐池',
  street: '街道',
  zhongtiao: '中条山',
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return '刚刚'
  if (diffMins < 60) return String(diffMins) + '分钟前'
  if (diffHours < 24) return String(diffHours) + '小时前'
  if (diffDays < 7) return String(diffDays) + '天前'
  return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })
}

export default function ObservationCard({ observation }: ObservationCardProps) {
  const config = typeConfig[observation.type]
  const areaLabel =
    (observation.location_area
      ? areaLabels[observation.location_area] || observation.location_area
      : '未知')

  return (
    <div
      className={`bg-white rounded-xl border ${config.borderColor} p-4 shadow-sm`}
    >
      <div className="flex items-start gap-3">
        <div className="text-3xl flex-shrink-0">{config.emoji}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-medium text-gray-900 truncate">
              {observation.species_name}
            </h3>
            <span
              className={`text-xs px-2 py-0.5 rounded-full ${config.color}`}
            >
              {config.label}
            </span>
          </div>
          {observation.description && (
            <p className="text-sm text-gray-500 mb-2 line-clamp-2">
              {observation.description}
            </p>
          )}
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {areaLabel}
            </span>
            <span>{formatDate(observation.observed_at)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
