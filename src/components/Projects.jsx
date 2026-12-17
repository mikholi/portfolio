
import './Projects.css'
import { FiGithub } from "react-icons/fi";
import { IoIosLink } from "react-icons/io";
import { FaYoutube } from "react-icons/fa";
import { useState } from 'react';

import kalsarikannit_img from "../assets/kalsarikannit_IMG.webp";
import budjettiapp_img from "../assets/budjettiapp_img.webp";
import childrenapp_img from "../assets/childrenapp_img.webp";
import mythusaeternus_img from "../assets/mythus_img.webp";
import exerciseapp_img from "../assets/exerciseapp_img.webp";

const projects = [
    {
        title: "Portfolio",
        description: "Oma portfolio-sivusto joka tehty Reactilla.",
        github: "https://github.com/mikholi/portfolio",
        tech: ["React", "CSS"]
    },
    {
        title: "Kalsarikännit",
        description: "Vibe-koodauksella Claude-tekoälyn kanssa toteutettu selainpeli. Sisältää karkeaa kielenkäyttöä ja huonoa huumoria.",
        screenshot: kalsarikannit_img,
        link: "https://kalsarikannit.vercel.app/deploy/index.html",
        github: "https://github.com/mikholi/kalsarikannit",
        tech: ["Vibe-koodaus", "Javascript", "HTML"]
    },
    {
        title: "Mythus Aeternus",
        description: "Tekoäly-bändin nettisivut. Biisit ovat tehty Suno-tekoälypalvelulla, lyriikat olen kirjoittanut itse.",
        screenshot: mythusaeternus_img,
        link: "https://mythusaeternus.vercel.app",
        github: "https://github.com/mikholi/band-page",
        tech: ["React", "CSS"]
    },
    {
        title: "Opinnäytetyö",
        description: "Opinnäytetyöni, joka valmistui keväällä 2026. Työ käsittelee mobiilisovelluksen kehittämistä vibe-koodausta apuna käyttäen.",
        link: "https://www.theseus.fi/handle/10024/925362",
        tech: []
    },
    {
        title: "BudgetApp",
        description: "Claude-AI:lla toteutettu budjetti-mobiiliapplikaatio. Tämä toteutettiin opinnäytetyötäni varten. Sovelluksessa käyttäjä voi tallentaa omat tulonsa ja menonsa ja tarkastella niitä.",
        screenshot: budjettiapp_img,
        screenshotType: "mobile",
        github: "https://github.com/mikholi/budget-app",
        tech: ["React Native", "Typescript", "Vibe-koodaus"]
    },
    {
        title: "Exercise App",
        description: "Harjoitussovellus, joka tehtiin koulussa. Sovelluksella voi valita parista treenityypistä ja treenit voi tallentaa localstorageen.",
        screenshot: exerciseapp_img,
        screenshotType: "mobile",
        github: "https://github.com/mikholi/exercise-app",
        tech: ["React Native", "Javascript"],
        demo: "https://youtube.com/shorts/s4QFAfFRAU8?feature=share"
    },
    {
        title: "Recipe Bank",
        description: "Ryhmätyönä koulussa toteutettu mobiilisovellus, jossa käyttäjä voi tallentaa reseptejä sekä laatimaan kauppalistoja.",
        tech: ["React Native", "Javascript"]
    },
    {
        title: "App for children",
        description: "Lapsille suunnattu applikaatio, johon suunnitteilla alle kouluikäisille sopivia pelejä. Tällä hetkellä vielä kesken.",
        screenshot: childrenapp_img,
        screenshotType: "mobile",
        github: "https://github.com/mikholi/children-app",
        tech: ["React Native"]
    }
];

const Projects = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    return (
        <div className="projects-div" id="projects">
            <div className="projects-title">Projektit</div>

            <div className="projects-list">
                {projects.map((project, index) => (
                    <div className="project-card" key={index}>
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>

                        {project.screenshot && (
                            <img
                                className={`project-screenshot ${project.screenshotType || ""}`}
                                src={project.screenshot}
                                alt={`${project.title} screenshot`}
                                onClick={() => setSelectedImage(project.screenshot)}
                            />
                        )}

                        <div className="project-tech">
                            {project.tech.map((t, i) => (
                                <span key={i}>{t}</span>
                            ))}
                        </div>

                        <div className="project-links">
                            {project.github && (
                                <a href={project.github} target="_blank" rel="noreferrer">
                                    <FiGithub /> GitHub
                                </a>
                            )}

                            {project.demo && (
                                <a href={project.demo} target="_blank" rel="noreferrer">
                                    <FaYoutube /> Demo-video sovelluksesta
                                </a>
                            )}

                            {project.link && (
                                <div className="project-link">
                                    <a href={project.link} target="_blank" rel="noreferrer">
                                        <IoIosLink /> Linkki
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {selectedImage && (
                <div
                    className="lightbox"
                    onClick={() => setSelectedImage(null)}
                >
                    <button
                        className="lightbox-close"
                        onClick={() => setSelectedImage(null)}
                        aria-label="Sulje kuva"
                    >
                        &times;
                    </button>

                    <img
                        src={selectedImage}
                        className="lightbox-image"
                        alt="Suurennettu projektikuva"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </div>
    );
};

export default Projects;
