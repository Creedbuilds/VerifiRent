import React from 'react'
import { motion } from 'framer-motion'
import { APPLE_EASE } from './animations/introVariants'

interface NodePoint {
  id: number
  x: number
  y: number
  label?: string
  delay: number
}

const NEIGHBORHOOD_NODES: NodePoint[] = [
  { id: 1, x: 20, y: 30, label: 'Yaba', delay: 0.2 },
  { id: 2, x: 35, y: 55, label: 'VI', delay: 0.4 },
  { id: 3, x: 60, y: 35, label: 'Ikeja', delay: 0.6 },
  { id: 4, x: 75, y: 65, label: 'Lekki', delay: 0.8 },
  { id: 5, x: 48, y: 25, label: 'Surulere', delay: 1.0 },
  { id: 6, x: 30, y: 75, label: 'Ikoyi', delay: 1.2 }
]

const CONNECTIONS = [
  { from: 1, to: 5 },
  { from: 5, to: 3 },
  { from: 1, to: 2 },
  { from: 2, to: 6 },
  { from: 6, to: 4 },
  { from: 3, to: 4 }
]

export const IntroGrid: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.8, ease: APPLE_EASE }}
      className="absolute inset-0 w-full h-full pointer-events-none flex items-center justify-center overflow-hidden"
    >
      {/* Background Grid Lines */}
      <div className="absolute inset-0 bg-grid opacity-40" />

      {/* Radial Center Highlight */}
      <div className="absolute inset-0 glow-hero" />

      {/* City Network SVG Container */}
      <svg className="w-full h-full max-w-4xl max-h-[600px] opacity-75" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Animated Connecting Network Lines */}
        {CONNECTIONS.map((conn, idx) => {
          const source = NEIGHBORHOOD_NODES.find((n) => n.id === conn.from)
          const target = NEIGHBORHOOD_NODES.find((n) => n.id === conn.to)
          if (!source || !target) return null

          return (
            <motion.line
              key={`conn-${idx}`}
              x1={source.x}
              y1={source.y}
              x2={target.x}
              y2={target.y}
              stroke="rgba(59, 130, 246, 0.25)"
              strokeWidth="0.4"
              strokeDasharray="1 1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ delay: 0.5 + idx * 0.15, duration: 0.7, ease: APPLE_EASE }}
            />
          )
        })}

        {/* Location Nodes */}
        {NEIGHBORHOOD_NODES.map((node) => (
          <g key={node.id}>
            {/* Soft Pulse Ring */}
            <motion.circle
              cx={node.x}
              cy={node.y}
              r="2"
              fill="none"
              stroke="#3B82F6"
              strokeWidth="0.3"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 0.8, 0], scale: [0.5, 2.5, 3] }}
              transition={{
                delay: node.delay + 0.3,
                duration: 2.4,
                repeat: Infinity,
                ease: 'easeOut'
              }}
            />
            {/* Node Dot */}
            <motion.circle
              cx={node.x}
              cy={node.y}
              r="0.8"
              fill="#60A5FA"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: node.delay, duration: 0.4, ease: APPLE_EASE }}
            />
          </g>
        ))}
      </svg>
    </motion.div>
  )
}
