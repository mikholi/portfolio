import React, { useEffect, useState } from "react"
import './Navbar.css'
import { IoIosSchool } from "react-icons/io";
import { PiFinnTheHumanFill } from "react-icons/pi";
import { PiReadCvLogoLight } from "react-icons/pi";
import { SiGithubcopilot } from "react-icons/si";
import { MdContactPhone } from "react-icons/md";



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
                <a href="#hero"><PiFinnTheHumanFill />Minä</a>
                <a href="#education"><IoIosSchool />Koulutus</a>
                <a href="#jobs"><PiReadCvLogoLight />CV</a>
                <a href="#projects"><SiGithubcopilot />Projektit</a>
                <a href="#contact"><MdContactPhone />Ota yhteyttä</a>
            </div>
        </nav>
    )
}


export default Navbar



