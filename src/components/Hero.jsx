import React from "react"
import profilepic from "../assets/profilepic.jpeg"
import './Hero.css'

const Hero = () => {

    return(
       <div className="hero">
        <div className="aboutme">
            <div className="aboutmetitle">
                Mikko Keränen
            </div>
            <div className="aboutmetext">Hei, olen Mikko Keränen.
                Tällä hetkellä opiskelen Oulun Ammattikorkeakoulussa tietojenkäsittelyn tradenomiksi.
                
            </div>
        </div>
        <div className="profilepic">
        <img src={profilepic} alt="Profiili" />
        </div>
        
       </div>
    )
}



export default Hero



