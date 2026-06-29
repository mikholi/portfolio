import React, { useEffect, useState } from "react"

import './Navbar.css'



const Navbar = () => {

    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return(
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className={`logo ${scrolled ? 'scrolled' : ''}`}>MK</div>

            <div className={`navbar-links ${scrolled ? 'scrolled' : ''}`}>
                <a href="#hero">Etusivu</a>
                <a href="#education">Koulutus</a>
                <a href="#jobs">CV</a>
                <a href="#projects">Projektit</a>
                <a href="#contact">Ota yhteyttä</a>
            </div>
        </nav>
    )
}


export default Navbar



