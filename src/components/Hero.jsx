import React from "react"
import { TypeAnimation } from "react-type-animation"
import Stars from "./Stars"
import profilepic from "../assets/profilepic.jpeg"
import './Hero.css'

const Hero = () => {

    return(
       <div className="hero">
            <Stars />
        <div className="aboutme">
            <div className="hello">HEI, OLEN</div>
            <TypeAnimation
                sequence={["Mikko Keränen", 1000]}
                wrapper="div"
                className="aboutmetitle"
                speed={1}
                cursor={true}
                repeat={0}
            />
            
            <div className="aboutmetext">
                No niin ja tervetuloa meikäläisen sivuille!
            </div>
        </div>
        <div className="profilepic">
        <img src={profilepic} alt="Profiili" />
        </div>
        
       </div>
    );
}



export default Hero



