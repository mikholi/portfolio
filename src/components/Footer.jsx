import React from "react"
import './Footer.css'
import { FaLinkedin, FaGithub, FaInstagram} from "react-icons/fa"
import { MdEmail } from "react-icons/md"
const Footer = () => {

    return (
        <footer className="footer">
            <div className="social-media-links">
                <a href="www.linkki.fi" target="_blank" rel="noopener noreferrer">
                    <FaLinkedin size={30} />
                </a>
                <a href="mailto:keranemi@icloud.com">
                    <MdEmail size={30} />
                </a>
                <a href="http://github.com" target="_blank" rel="noopener noreferrer">
                    <FaGithub size={30} />
                    </a>
                <a href="http://instagram.com" target="_blank" rel="noopener noreferrer">
                    <FaInstagram size={30}/>
                    </a>
            
            </div>
            <p className="footer-text">Ota yhteyttä!</p>
        </footer>
    )
}



export default Footer



