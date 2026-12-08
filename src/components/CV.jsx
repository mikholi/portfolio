import './CV.css'
import arina from '../assets/arina.png'
import valio from '../assets/valio.png'
import peztime from '../assets/peztime-logo.svg'
import wisemaster from '../assets/wisemaster.png'

const jobs = [

    {

        logo: wisemaster,
        company: "Wisemaster",
        title: "Harjoittelija",
        time: "syyskuu 2026 - joulukuu 2026 ",
        description: "Ohjelmistotestaus, johon kuului testitapausten laatiminen ja testauksen suorittaminen. Ohjelmistokehitys MAINT-tuotteen kehitystyössä.",
        skills:  [""]

    },
    
    
    {
        logo: peztime,
        company: "Peztime",
        title: "Harjoittelija",
        time: "syyskuu-lokakuu 2025",
        description: "Ensimmäisessä ammattikorkeakoulun harjoittelussa pääsin tutustumaan mobiilisovelluksen manuaalitestaukseen sekä perehtymään Flutterin alkeisiin.",
        skills: [""]
    },
    {
        logo: valio,
        company: "Valio",
        title: "Logistiikkatyöntekijä",
        time: "2021-elokuu 2026",
        description: "Aloitin Valiolla saapuvan tavaran varastolla kesätuuraajana. Työkuvaani kuuluivat saapuvan tavaran vastaanotto ja sen kirjaaminen taustajärjestelmään. Opin tuona aikana SAP-ohjelmiston perusteet. Tämän jälkeen olen työskennellyt jakeluvarastolla, joka on ääniohjattua puhekeräilyä.",
        skills:[""]
    },

    {
        logo: arina,
        company: "Osuuskauppa Arina",
        title:"Myyjä",
        time: "2008-2021",
        description:"Työskentelin Osuuskauppa Arinan kahdessa hypermarketissa, Raahessa ja Kempeleessä. Vuosien varrella työskentelin kassalla, päivittäis- ja käyttötavaraosastoilla. Toimin myös varastomiehenä ja myyjävahtimestarina.",
        skills:[""]
    },

    
    
    
]


const CV = () => {

    return (
        <div className="jobs-div" id="jobs">
            <div className="jobs-title">Työkokemus</div>
            <div className="jobs-list">
                {jobs.map((job, index) => (
                    <div className="jobs-card" key={index}>
                        <img src={job.logo} alt={`${job.company} logo`} className="job-logo"/>
                    <h3>{job.title}</h3>
                    <h4>{job.time}</h4>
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





