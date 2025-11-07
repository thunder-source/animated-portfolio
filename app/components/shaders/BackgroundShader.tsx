'use client'
import { Canvas } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

function AnimatedMaterial() {
  const materialRef = useRef<THREE.ShaderMaterial>(null)

  const shader = useMemo(() => ({
    uniforms: {
      time: { value: 0 },
      resolution: { value: new THREE.Vector2() }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float time;
      uniform vec2 resolution;
      varying vec2 vUv;
      
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float d = length(p);
        
        // Animated noise
        float noise = sin(d * 10.0 - time * 2.0) * 0.5 + 0.5;
        noise *= sin(p.x * 20.0 + time) * sin(p.y * 20.0 - time);
        
        // Aurora gradient
        vec3 color1 = vec3(0.5, 0.0, 1.0); // Purple
        vec3 color2 = vec3(1.0, 0.0, 0.5); // Pink
        
        vec3 color = mix(color1, color2, noise);
        color *= (1.0 - d * 0.5);
        
        gl_FragColor = vec4(color, 0.1);
      }
    `
  }), [])

  useEffect(() => {
    const animate = () => {
      requestAnimationFrame(animate)
      if (materialRef.current) {
        materialRef.current.uniforms.time.value += 0.01
      }
    }
    animate()
  }, [])

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={materialRef} args={[shader]} transparent />
    </mesh>
  )
}

export default function BackgroundShader() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas>
        <AnimatedMaterial />
      </Canvas>
    </div>
  )
}