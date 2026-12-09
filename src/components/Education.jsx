import './Education.css'


const education = [
    {
        title: "Tradenomi, tietojenkäsittely",
        school: "Oulun Ammattikorkeakoulu",
        graduation: "syyskuu 2023 - joulukuu 2026",
    },

    {
        title: "Varastonhoitaja, logistiikan perustutkinto",
        school: "OSAO, Kempele",
        graduation: "tammikuu 2020 - toukokuu 2021",
    },
    {
        title: "Merkonomi, asiakaspalvelu ja markkinointi",
        school: "Raahen Porvari- ja kauppakoulu",
        graduation: "elokuu 2007 - toukokuu 2010",
    },
    
    
]


const Education = () => {

    return (

        <div className="education-div" id="education">
            <div className="education-title">Koulutus</div>
            <div className="education-list">
                {education.map((edu, index) => (
                    <div className="education-card" key={index}>
                        <h3>{edu.title}</h3>
                        <p>{edu.school}</p>
                        <p className="education-graduation">{edu.graduation}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Education
