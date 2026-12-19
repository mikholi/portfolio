import { useState } from "react";
import './Musicplayer.css'
import MusicplayerModal from "./MusicplayerModal";



const Musicplayer = () =>{

    const [open, setOpen] =useState(false)

    return (
        <div className="musicplayer-div" id="musicplayer">
            <div className="musicplayer-title">AI-biisejä</div>
        <button className="MusicmodalButton" onClick={() => setOpen(true)}>KLIKKAA PLAYER AUKI</button>

        {open && <MusicplayerModal onClose={() => setOpen(false)} />}
            <div className="musicplayer-text">
                Biisit ovat tehty <a href="http://www.suno.com"><b>Sunon AI-musiikkipalvelulla</b></a>. Lyriikat olen kirjoittanut itse ja antamieni promptien perusteella tekoäly on toteuttanut biisit. Tämä on tällainen harrastus mitä vapaa-ajallani aina joskus teen omaksi ilokseni. Lyriikoiden aiheet vaihtelevat, kirjoitan siitä mitä mieleen tulee. 
            </div>
        </div>
    )
}




export default Musicplayer