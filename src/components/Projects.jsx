import React from "react"
import './Projects.css'
import { FiGithub } from "react-icons/fi";
import { IoIosLink } from "react-icons/io";





const projects = [
    {
        title: "Portfolio",
        description: "Oma portfolio-sivusto joka tehty Reactilla.",
        github: "https://github.com",
        tech: ["React", "CSS"]

    },

    {
        title: "Opinnäytetyö",
        description: "Opinnäytetyöni, joka valmistui keväällä 2026. Työ käsittelee mobiilisovelluksen kehittämistä vibe-koodausta apuna käyttäen.",
        link: "https://www.theseus.fi/handle/10024/925362",
        tech: [],

    },

    {
        title: "Exercise App",
        description: "Harjoitussovellus, joka tehtiin koulussa. Sovelluksella voi valita parista treenityypistä ja treenit voi tallentaa localstorageen.",
        github: "https://github.com/mikholi/exercise-app",
        tech: ["React Native", "Javascript"]
    },

    {
        title: "Recipe Bank",
        description: "Ryhmätyönä toteutettu mobiilisovellus, jossa käyttäjä voi tallentaa reseptejä sekä laatimaan kauppalistoja.",
        github: "https://github.com/psaavala/reseptipankki",
        tech: ["React Native", "Javascript"]    
    }
]

const Projects = () => {

    return (
        
        <div className="projects-div" id="projects">
            <div className="projects-title">Projektit</div>
            <div className="projects-list">
                {projects.map((project, index) => (
                    <div className="project-card" key={index}>
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                        <div className="project-tech">
                            {project.tech.map((t, i) => <span key={i}>{t}</span>)}
                        </div>
                        <div className="project-links">
                            {project.github && <a href={project.github} target="_blank" rel="noreferrer"> <FiGithub /> GitHub</a>}
                            {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Demo</a>}
                            {project.link && <div className="project-link"><a href={project.link} target="_blank" rel="noreferrer"> <IoIosLink /> Linkki Theseukseen</a></div>}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}



export default Projects



