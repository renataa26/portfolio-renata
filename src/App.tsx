import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Certificates from './components/Certificates'
import Hobbies from './components/Hobbies'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CursorGlow from './components/CursorGlow'
import SakuraPetals from './components/SakuraPetals'
import GalaxyStars from './components/GalaxyStars'
import MeteorShower from './components/MeteorShower'
import Opening from './components/Opening'
import { profile } from './data/content'

export default function App() {
  return (
    <div className="relative min-h-dvh overflow-x-clip">
      <Opening />
      <GalaxyStars />
      <MeteorShower />
      <SakuraPetals />
      <CursorGlow />
      <Header />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certificates certificates={profile.certificates} achievements={profile.achievements} />
        <Hobbies />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
