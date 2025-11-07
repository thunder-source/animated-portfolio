'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'

const projects = [
  {
    name: 'Musicfy',
    desc: 'Immersive music streaming with real-time playlists',
    stack: ['Next.js', 'TypeScript', 'Redux'],
    link: '#'
  },
  {
    name: 'Form Builder',
    desc: 'Drag-and-drop form builder with 20% conversion boost',
    stack: ['MERN', 'Zustand', 'Radix UI'],
    link: '#'
  },
  {
    name: 'Portfolio v1',
    desc: 'Next.js portfolio with day/night themes',
    stack: ['Next.js', 'Framer Motion', 'Shard CN'],
    link: '#'
  }
]

export default function Projects() {
  return (
    <section className="py-32 px-6 bg-neutral-950">
      <h2 className="text-5xl font-bold text-center mb-24">Featured Projects</h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: any }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className="relative h-96 bg-neutral-900 rounded-3xl overflow-hidden border border-neutral-800"
      whileHover={{ scale: 1.05 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600"
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1.2 : 1
        }}
        transition={{ duration: 0.4 }}
      />

      <div className="relative p-8 h-full flex flex-col justify-end">
        <h3 className="text-3xl font-bold mb-4">{project.name}</h3>
        <p className="text-neutral-300 mb-4">{project.desc}</p>
        <div className="flex gap-2 flex-wrap">
          {project.stack.map((tech: string) => (
            <motion.span
              key={tech}
              className="px-3 py-1 bg-neutral-800 rounded-full text-sm"
              whileHover={{ scale: 1.2, backgroundColor: '#ff0080' }}
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}