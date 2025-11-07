'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export function AnimatedCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px'
        cursorRef.current.style.top = e.clientY + 'px'
      }
    }
    window.addEventListener('mousemove', moveCursor)
    return () => window.removeEventListener('mousemove', moveCursor)
  }, [])

  return (
    <>
      <motion.div
        ref={cursorRef}
        className="fixed w-8 h-8 rounded-full border-2 border-purple-500 pointer-events-none z-50 mix-blend-difference"
        style={{ translateX: '-50%', translateY: '-50%' }}
        animate={{
          scale: [1, 1.5, 1]
        }}
        transition={{
          duration: 0.5,
          repeat: Infinity
        }}
      />
      {/* Click ripple effect */}
      <style jsx global>{`
        * {
          cursor: none !important;
        }
      `}</style>
    </>
  )
}