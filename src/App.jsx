import React  from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import CV from "./components/CV"
import Projects from "./components/Projects"
import Footer from "./components/Footer"

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <CV />
      <Projects />
      <Footer />
      
    </div>
    
  )
}

export default App
