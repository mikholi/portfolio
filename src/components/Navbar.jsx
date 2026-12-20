import { useEffect, useState } from "react"
import './Navbar.css'
import { IoIosSchool } from "react-icons/io";
import { PiFinnTheHumanFill } from "react-icons/pi";
import { PiReadCvLogoLight } from "react-icons/pi";
import { SiGithubcopilot } from "react-icons/si";
import { AiOutlinePicture } from "react-icons/ai";
import { FaMusic} from "react-icons/fa";



const Navbar = () => {

    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] =useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const closeMenu = () => setMenuOpen(false)

    return(
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className={`logo ${scrolled ? 'scrolled' : ''}`}>MK</div>

            <button
                className={`hamburger ${menuOpen ? 'open' : ''} ${scrolled ? 'scrolled' : ''}`}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Valikko"
            >
                <span></span>
                <span></span>
                <span></span>
            </button>
            <div className={`navbar-links ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'mobile-open' : ''}`}>
                <a href="#hero" onClick={closeMenu}><PiFinnTheHumanFill />Minä</a>
                <a href="#education" onClick={closeMenu}><IoIosSchool />Koulutus</a>
                <a href="#jobs" onClick={closeMenu}><PiReadCvLogoLight />Työkokemus</a>
                <a href="#projects" onClick={closeMenu}><SiGithubcopilot />Projektit</a>
                <a href="#gallery" onClick={closeMenu}><AiOutlinePicture/>Galleria</a>
                <a href="#musicplayer" onClick={closeMenu}><FaMusic />AI-biisit</a>
            </div>
        </nav>

    )
}


export default Navbar



