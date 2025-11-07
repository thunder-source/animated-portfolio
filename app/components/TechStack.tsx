'use client'
import { motion } from 'framer-motion'
import { useRef } from 'react'

const techStack = [
  'Next.js', 'React', 'TypeScript', 'Node.js', 'MongoDB',
  'PostgreSQL', 'Redis', 'Docker', 'Vercel', 'Framer Motion'
]

const marqueeVariants = {
  animate: {
    x: [0, -1035],
    transition: {
      x: {
        repeat: Infinity,
        repeatType: 'loop',
        duration: 30,
        ease: 'linear'
      }
    }
  }
}

export default function TechStack() {
  const ref = useRef<HTMLDivElement>(null)

  return (
    <section className="py-32 overflow-hidden">
      <motion.h2
        className="text-5xl font-bold text-center mb-16"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Tech Arsenal
      </motion.h2>

      <div className="relative">
        <motion.div
          className="flex gap-8 whitespace-nowrap"
          variants={marqueeVariants}
          animate="animate"
        >
          {[...techStack, ...techStack].map((tech, i) => (
            <motion.div
              key={`${tech}-${i}`}
              className="flex-shrink-0 px-12 py-6 bg-neutral-900 rounded-2xl border border-neutral-800"
              whileHover={{
                scale: 1.2,
                rotateZ: 5,
                backgroundColor: '#ff0080',
                borderColor: '#ff0080',
                boxShadow: '0 10px 40px rgba(255, 0, 128, 0.4)'
              }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <span className="text-2xl font-bold">{tech}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}