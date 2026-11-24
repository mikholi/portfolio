import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import CV from "./components/CV"
import Projects from "./components/Projects"
import Footer from "./components/Footer"
import Stars from "./components/Stars"
import Education from "./components/Education"
import Musicplayer from "./components/Musicplayer"
import Gallery from "./components/Gallery"
import { Analytics } from '@vercel/analytics/react';

const App = () => {
  return (
    <>
      <Stars />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Navbar />
        <Hero />
        <CV />
        <Education />
        <Projects />
        <Gallery />
        <Musicplayer />
        <Footer />
        <Analytics />
      </div>
    </>
  )
}

export default App
