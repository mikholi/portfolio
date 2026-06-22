import React from "react"
import './CV.css'
import arina from '../assets/arina.png'
import valio from '../assets/valio.png'
import peztime from '../assets/peztime-logo.svg'

const jobs = [
    {
        logo: arina,
        title:"Myyjän retale",
        description:"Paska duunia kaikkineen",
        skills:["Hyvät hermot"]
    },
    {
        logo: valio,
        title: "Logistiikkatyöntekijä",
        description: "Semmosta sekin",
        skills:["Paljon voimaa!"]
    },
    {
        logo: peztime,
        title: "Harjoittelija",
        description: "Uusia juttuja",
        skills: ["Flutter basics"]
    }
]


const CV = () => {

    return (
        <div className="jobs-div" id="jobs">
            <div className="jobs-title">Työkokemus</div>
            <div className="jobs-list">
                {jobs.map((job, index) => (
                    <div className="jobs-card" key={index}>
                        <img src={job.logo} alt={job.title} className="job-logo"/>
                    <h3>{job.title}</h3>
                    <p>{job.description}</p>
                    <div className="job-skills">
                        {job.skills.map((t, i) => <span key={i}>{t}</span>)}
                    </div>
                </div>
                ))}
            </div>
        </div>
    )
}




export default CV





