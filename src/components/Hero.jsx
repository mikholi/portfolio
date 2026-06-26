import React, { useState } from "react"
import { TypeAnimation } from "react-type-animation"
import Stars from "./Stars"
import profilepic from "../assets/profilepic.jpeg"
import './Hero.css'

const Hero = () => {

    const [open, setOpen] =useState(false)

    return(
       <div className="hero">
            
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
                <p>Tervetuloa portfolio-sivulleni! Sivultani löydät tietoa minusta ja projekteista mitä olen tähän mennessä tehnyt. </p>
                
         {/*Tähän lisätään about-me modal*/}
            <button className="modalButton" onClick={() => setOpen(true)}>KUKA MINÄ OLEN</button>
            {open && (
                <div className="modal-overlay" onClick={() => setOpen(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <button onClick={() => setOpen(false)}>X</button>
                        <p className="modalButtonText">Tässä lisätietoja meikästä</p>
                    </div>
                </div>
            )}
            </div>
        </div>
        <div className="profilepic">
        <img src={profilepic} alt="Profiili" />
        </div>
       </div>
    );
}



export default Hero



