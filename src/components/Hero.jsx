import React, { useState } from "react"
import { TypeAnimation } from "react-type-animation"
import Stars from "./Stars"
import profilepic from "../assets/profilepic.jpeg"
import modalprofilepic from "../assets/modalprofilepic.jpeg"
import './Hero.css'


const Hero = () => {

    const [open, setOpen] = useState(false)

    return(
        <div className="hero" id="hero">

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
                <TypeAnimation
                    sequence={["Tietojenkäsittelyn opiskelija", 2000]}
                    wrapper="div"
                    className="aboutmetitle-occupation"
                    speed={1}
                    cursor={true}
                    repeat={0}
                />


                <div className="aboutmetext">
                    <p>Tervetuloa portfolio-sivulleni! Sivultani löydät tietoa minusta ja projekteista mitä olen tähän mennessä tehnyt. </p>

                    
                    <button className="modalButton" onClick={() => setOpen(true)}>KUKA MINÄ OLEN</button>

                    {open && (
                        <div className="modal-overlay" onClick={() => setOpen(false)}>
                            <div className="modal" onClick={e => e.stopPropagation()}>
                                <button className="closeModal" onClick={() => setOpen(false)}>X</button>

                                <p className="modalTitle">MIKKO KERÄNEN</p>

                                <div className="modalContent">
                                    <div className="modalLeft">
                                        <p className="modalText">
                                            <b>Opiskelen</b> tällä hetkellä kolmatta vuotta tietojenkäsittelyn tradenomiksi Oulun Ammattikorkeakoulussa. Tällä hetkellä suoritan ammattiharjoittelua Wisemasterilla,
                                            jossa työtehtäviini kuuluvat manuaali- ja mobiilitestaaminen. <b>Valmistun</b> joulukuussa 2026. Opinnäytetyöni käsitteli mobiilisovelluksen kehittämistä vibe-koodauksella,
                                            ja työni valmistui keväällä 2026.
                                        </p>
                                        <p><b>Vapaa-ajallani</b> harrastan lukemista, lenkkeilyä, Pleikkarin pelaamista, musiikin kuuntelua ja kirjoittamista. Viime aikoina olen innostunut Suno-tekoälyllä "tekemään" biisejä. Sanoittelen biisejä ja annan tekoälyn hoitaa loput. Joitakin näistä tuotoksista löytyy myös näiltä sivuilta. </p>
                                        <p className="skillTitle">TAIDOT</p>
                                        <div className="skillBadges">
                                            {["React", "React Native", "HTML", "CSS", "WordPress", "Javascript"].map(skill => (
                                                <span key={skill} className="skillBadge">{skill}</span>
                                            ))}
                                        </div>
                                        <p className="language-skills">KIELITAITO</p>
                                        <div className="skillBadges-languages">
                                            {[
                                                { lang: "Suomi", level: "Äidinkieli" },
                                                { lang: "Englanti", level: "Sujuva" },
                                            ].map(({ lang, level }) => (
                                                <span key={lang} className="skillBadge">
                                                    {lang} · <span style={{ opacity: 0.6 }}>{level}</span>
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <img className="modalProfilepic" src={modalprofilepic} alt="ModalPic" />
                                </div>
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
