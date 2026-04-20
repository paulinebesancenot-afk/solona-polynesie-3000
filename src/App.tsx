import { motion, AnimatePresence } from 'framer-motion'
import PolynesiaMap from './components/PolynesiaMap'
import DartButton from './components/DartButton'
import IslandModal from './components/IslandModal'
import { useDartThrow } from './hooks/useDartThrow'
import './index.css'

export default function App() {
  const { selectedIsland, isThrowing, throwDart, reset } = useDartThrow()

  return (
    <div className="min-h-screen bg-[#0d2b6e] text-white flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="text-center py-6 px-4 shrink-0"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-2 tracking-tight">
          <span className="text-[#ff6b6b]">🌴</span>{' '}
          <span style={{
            background: 'linear-gradient(135deg, #2dd4bf, #ff6b6b, #fbbf24)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Solona Polynésie 3000
          </span>{' '}
          <span className="text-[#2dd4bf]">🎯</span>
        </h1>
        <p className="text-[#2dd4bf] text-sm tracking-widest uppercase font-light">
          Voyage au cœur du Pacifique
        </p>
      </motion.div>

      {/* Main content: map + optional side panel */}
      <div className="flex flex-1 px-4 md:px-8 gap-4 min-h-0">

        {/* Left column: map + legend + button */}
        <div className="flex flex-col flex-1 min-w-0 gap-3 pb-6">
          <PolynesiaMap highlightedIslandId={selectedIsland?.id ?? null} />

          {/* Legend */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4 text-sm"
          >
            {(
              [
                { label: 'Society',   color: '#2dd4bf' },
                { label: 'Tuamotu',   color: '#fb923c' },
                { label: 'Marquesas', color: '#f472b6' },
                { label: 'Austral',   color: '#a78bfa' },
                { label: 'Gambier',   color: '#facc15' },
              ] as const
            ).map(({ label, color }) => (
              <div key={label} className="flex items-center gap-2">
                <span className="inline-block w-3 h-3 rounded-full"
                  style={{ background: color, boxShadow: `0 0 6px ${color}` }} />
                <span style={{ color }} className="font-medium tracking-wide">{label}</span>
              </div>
            ))}
          </motion.div>

          {/* Dart button */}
          <div className="flex justify-center">
            <DartButton onClick={throwDart} isThrowing={isThrowing} />
          </div>
        </div>

        {/* Right panel: slides in when island selected */}
        <AnimatePresence>
          {selectedIsland && (
            <motion.div
              key={selectedIsland.id}
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 420, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 30 }}
              className="shrink-0 overflow-hidden rounded-2xl"
              style={{ height: '70vh', alignSelf: 'flex-start' }}
            >
              <IslandModal
                island={selectedIsland}
                isOpen={!!selectedIsland}
                onClose={reset}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
