import Hero from '@/components/Hero'
import TechStack from '@/components/TechStack'
import ExperienceTimeline from '@/components/ExperienceTimeline'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'
import BackgroundShader from '@/components/shaders/BackgroundShader'

export default function Home() {
  return (
    <main className="relative">
      <BackgroundShader />
      <Hero />
      <TechStack />
      <ExperienceTimeline />
      <Projects />
      <Contact />
    </main>
  )
}