import React  from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import CV from "./components/CV"
import Projects from "./components/Projects"
import Footer from "./components/Footer"
import Stars from "./components/Stars"
import Education from "./components/Education"
import ContactForm from "./components/ContactForm"
import Musicplayer from "./components/Musicplayer"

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
        <Musicplayer />
        <ContactForm />
        <Footer />
      </div>
    </>
  )
}

export default App
