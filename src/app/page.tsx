import { Hero } from '@/src/sections/Hero'
import { About } from '@/src/sections/About'
import { Projects } from '@/src/sections/Projects'
import { Experience } from '@/src/sections/Experience'
import { Skills } from '@/src/sections/Skills'
import { Achievements } from '@/src/sections/Achievements'
import { ResearchInterests } from '@/src/sections/ResearchInterests'
import { Certifications } from '@/src/sections/Certifications'
import { Contact } from '@/src/sections/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Achievements />
      <ResearchInterests />
      <Certifications />
      <Contact />
    </>
  )
}
