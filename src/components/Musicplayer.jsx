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
        </div>
    )
}




export default Musicplayer