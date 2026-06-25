import React from "react"
import './Footer.css'
import { FaLinkedin, FaGithub, FaInstagram} from "react-icons/fa"
import { MdEmail } from "react-icons/md"


const year = new Date().getFullYear()

const Footer = () => {

    return (
        <footer className="footer">
            <div className="social-media-links">
                <a href="https://www.linkedin.com/in/mikko-keränen-3a05952aa/" target="_blank" rel="noopener noreferrer">
                    <FaLinkedin size={30} />
                </a>
                <a href="mailto:keranemi@icloud.com">
                    <MdEmail size={30} />
                </a>
                <a href="https://github.com/mikholi" target="_blank" rel="noopener noreferrer">
                    <FaGithub size={30} />
                    </a>
                <a href="http://instagram.com" target="_blank" rel="noopener noreferrer">
                    <FaInstagram size={30}/>
                    </a>
            
            </div>
            <p className="footer-text">Ota yhteyttä!</p>
            <p className="copyright-text">© Mikko Keränen {year}</p>
        </footer>
    )
}



export default Footer



