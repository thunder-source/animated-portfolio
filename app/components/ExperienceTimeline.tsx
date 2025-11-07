'use client'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const experiences = [
  {
    title: 'Senior Front-End Developer',
    company: 'HJ Real Estates',
    period: 'Jan 2025–Sep 2025',
    achievements: [
      'Led 5 developers in HR system architecture',
      '500% traffic increase via Next.js migration',
      'Cross-platform React Native app deployment',
      'Custom CMS with rich text & file upload'
    ]
  },
  {
    title: 'Front End Developer',
    company: 'Lobb Logistics',
    period: 'July 2024–Jan 2025',
    achievements: [
      'Real-time truck tracking with WebSockets',
      'Self-service KYC functionality',
      'Bug resolution in payment & KYC flows'
    ]
  },
  {
    title: 'Front End Developer',
    company: 'Alpha Lion Trucking LLC',
    period: 'Dec 2022–Nov 2023',
    achievements: [
      'Excel-like collaborative app (35% faster)',
      'WebSocket transaction system (60% engagement)',
      'Virtualized 50K+ records with Tanstack Tables'
    ]
  },
  {
    title: 'Front End Developer',
    company: 'Reprar Technology',
    period: 'Aug 2021–Dec 2022',
    achievements: [
      'React Native matrimony app (+20% engagement)',
      'Travel booking site (+25% efficiency)',
      'Chatbot integration across platforms'
    ]
  }
]

export default function ExperienceTimeline() {
  const targetRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start']
  })

  return (
    <section ref={targetRef} className="py-32 px-6">
      <h2 className="text-5xl font-bold text-center mb-24">Experience Journey</h2>

      <div className="relative max-w-6xl mx-auto">
        {/* Timeline line */}
        <motion.div
          className="absolute left-1/2 w-1 h-full bg-gradient-to-b from-purple-500 to-pink-500"
          style={{ scaleY: scrollYProgress }}
        />

        <div className="space-y-24">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              className={`flex items-center ${i % 2 === 0 ? 'justify-start' : 'justify-end'}`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -200 : 200 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="w-5/12 bg-neutral-900 p-8 rounded-3xl border border-neutral-800 cursor-pointer"
                whileHover={{
                  scale: 1.05,
                  rotateY: i % 2 === 0 ? 5 : -5,
                  boxShadow: '0 20px 60px rgba(255, 0, 128, 0.3)'
                }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <h3 className="text-3xl font-bold text-purple-400">{exp.title}</h3>
                <p className="text-xl text-neutral-400 mb-2">{exp.company}</p>
                <p className="text-sm text-pink-400 mb-4">{exp.period}</p>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement) => (
                    <motion.li
                      key={achievement}
                      className="text-neutral-300"
                      whileHover={{ x: 10, color: '#ff0080' }}
                    >
                      → {achievement}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}