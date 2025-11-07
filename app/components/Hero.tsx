'use client'
import { motion, Variants } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as random from 'maath/random/dist/maath-random.esm'

const floatAnimation: Variants = {
  initial: { y: 0 },
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
}

const glitchVariants: Variants = {
  animate: {
    textShadow: [
      '2px 2px #ff0080, -2px -2px #00ff80',
      '-2px -2px #ff0080, 2px 2px #00ff80',
      '2px -2px #ff0080, -2px 2px #00ff80'
    ],
    transition: {
      duration: 0.1,
      repeat: Infinity,
      repeatType: 'reverse'
    }
  }
}

function ParticleField() {
  const [sphere] = useState(() =>
    random.inSphere(new Float32Array(5000), { radius: 3 })
  )

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points positions={sphere} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#ff0080"
          size={0.015}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  )
}

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* WebGL Background */}
      <div className="absolute inset-0 -z-10">
        <Canvas camera={{ position: [0, 0, 1] }}>
          <ParticleField />
        </Canvas>
      </div>

      {/* Mouse parallax overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-transparent to-pink-600/10"
        animate={{
          backgroundPosition: `${mousePos.x * 100}% ${mousePos.y * 100}%`
        }}
        transition={{ type: 'spring', stiffness: 50 }}
      />

      <div className="text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1.5,
            type: 'spring',
            stiffness: 100
          }}
        >
          <motion.h1
            className="text-6xl md:text-8xl font-black mb-4 tracking-tighter"
            variants={glitchVariants}
            animate="animate"
          >
            PRADITYA MANJHI
          </motion.h1>

          <motion.p
            className="text-2xl md:text-3xl text-neutral-400 mb-8"
            variants={floatAnimation}
            initial="initial"
            animate="animate"
          >
            Full-Stack MERN Developer
          </motion.p>

          <motion.div
            className="flex gap-4 justify-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8, type: 'spring' }}
          >
            {['LinkedIn', 'Github', 'Leetcode'].map((link, i) => (
              <motion.a
                key={link}
                href="#"
                className="px-6 py-3 border-2 border-white rounded-full hover:bg-white hover:text-black transition-colors"
                whileHover={{
                  scale: 1.1,
                  boxShadow: '0 0 30px rgba(255, 255, 255, 0.5)'
                }}
                whileTap={{ scale: 0.95 }}
              >
                {link}
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-white rounded-full mt-2"
            animate={{ opacity: [1, 0], y: [0, 10] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  )
}