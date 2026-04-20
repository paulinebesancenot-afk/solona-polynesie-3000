import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import type { Island } from '../types/island'
import { fetchWeather, type WeatherData } from '../utils/weather'
import { fetchWikipediaImage } from '../utils/wikipedia'

const ARCHIPELAGO_COLOR: Record<Island['archipelago'], string> = {
  Society:   '#2dd4bf',
  Tuamotu:   '#fb923c',
  Marquesas: '#f472b6',
  Austral:   '#a78bfa',
  Gambier:   '#facc15',
}

function WeatherSkeleton() {
  return (
    <div className="flex gap-4 animate-pulse">
      <div className="h-7 w-14 rounded-lg bg-white/10" />
      <div className="h-7 w-24 rounded-lg bg-white/10" />
      <div className="h-7 w-16 rounded-lg bg-white/10" />
    </div>
  )
}

function WeatherRow({ weather }: { weather: WeatherData }) {
  return (
    <div className="flex flex-wrap gap-5 text-sm">
      <span className="flex items-center gap-2">
        <span className="text-2xl">{weather.emoji}</span>
        <span className="text-white font-semibold">{weather.condition}</span>
      </span>
      <span className="flex items-center gap-1 text-white/60">
        🌡️ <span className="text-white font-semibold ml-1">{weather.temperature}°C</span>
      </span>
      <span className="flex items-center gap-1 text-white/60">
        💨 <span className="text-white font-semibold ml-1">{weather.windSpeed} km/h</span>
      </span>
    </div>
  )
}

interface IslandModalProps {
  island: Island | null
  isOpen: boolean
  onClose: () => void
}

export default function IslandModal({ island, isOpen, onClose }: IslandModalProps) {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loadingWeather, setLoadingWeather] = useState(false)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [loadingImage, setLoadingImage] = useState(false)

  useEffect(() => {
    if (!isOpen || !island) { setWeather(null); setImageUrl(null); return }
    setLoadingWeather(true)
    setLoadingImage(true)
    fetchWeather(island.coordinates.lat, island.coordinates.lng).then(data => {
      setWeather(data)
      setLoadingWeather(false)
    })
    fetchWikipediaImage(island.name).then(url => {
      setImageUrl(url)
      setLoadingImage(false)
    })
  }, [isOpen, island])

  useEffect(() => {
    if (!isOpen) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isOpen, onClose])

  if (!island) return null

  const accentColor = ARCHIPELAGO_COLOR[island.archipelago]

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="h-full overflow-y-auto flex flex-col gap-5 p-6"
      style={{
        background: 'linear-gradient(160deg, #0d1f4e 0%, #0a1628 100%)',
        borderLeft: `1px solid ${accentColor}44`,
        boxShadow: `-8px 0 40px rgba(0,0,0,0.4), inset 0 0 60px ${accentColor}08`,
      }}
    >
      {/* Hero image */}
      <div
        className="relative rounded-xl overflow-hidden shrink-0"
        style={{ height: 180 }}
      >
        {loadingImage ? (
          <div className="w-full h-full animate-pulse" style={{ background: `${accentColor}22` }} />
        ) : imageUrl ? (
          <img
            src={imageUrl}
            alt={island.name}
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.88) saturate(1.15)' }}
          />
        ) : (
          <div
            className="w-full h-full"
            style={{ background: `linear-gradient(135deg, ${accentColor}33, ${accentColor}08)` }}
          />
        )}
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(to top, #0a1628cc 0%, transparent 60%)` }}
        />
        <span
          className="absolute bottom-3 left-3 text-[10px] font-semibold uppercase tracking-widest"
          style={{ color: accentColor }}
        >
          {island.archipelago} Archipelago
        </span>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-white/40 text-xs tracking-wide mb-1">🎯 The dart landed on…</p>
          <h2 className="text-3xl font-bold text-white leading-tight">{island.name}</h2>
        </div>
        <button
          onClick={onClose}
          className="text-white/30 hover:text-white transition-colors cursor-pointer mt-1 shrink-0"
          aria-label="Close"
        >
          <X size={18} />
        </button>
      </div>

      <div className="h-px" style={{ background: `linear-gradient(to right, ${accentColor}44, transparent)` }} />

      {/* Main attraction */}
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-widest text-white/35 mb-1.5">🏝️ Main Attraction</p>
        <p className="text-white/85 leading-relaxed text-sm">{island.mainAttraction}</p>
      </div>

      {/* Weather */}
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-widest text-white/35 mb-2">🌤️ Current Weather</p>
        {loadingWeather || !weather ? <WeatherSkeleton /> : <WeatherRow weather={weather} />}
      </div>

      {/* Fun fact */}
      <div
        className="rounded-xl p-4"
        style={{ background: `${accentColor}0f`, border: `1px solid ${accentColor}22` }}
      >
        <p className="text-[10px] font-semibold uppercase tracking-widest text-white/35 mb-1.5">🤓 Fun Fact</p>
        <p className="text-white/65 text-sm leading-relaxed italic">{island.funFact}</p>
      </div>

      {/* Slack placeholder */}
      <div className="rounded-xl p-4 border border-dashed border-white/12 mt-auto"
        style={{ background: 'rgba(255,255,255,0.02)' }}
      >
        <p className="text-[10px] font-semibold uppercase tracking-widest text-white/25 mb-1">📣 Slack Announcement</p>
        <p className="text-white/20 text-sm italic">Coming in Step 6…</p>
      </div>
    </motion.div>
  )
}
