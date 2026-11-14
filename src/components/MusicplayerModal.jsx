import { useRef, useState } from "react";
import { FaPlay, FaPause } from "react-icons/fa";
import redletterIMG from "../assets/redletter.png";
import aquamarine_img from "../assets/aquamarine_img.png"
import maksamakkara_img from "../assets/maksamakkara_img.png"
import punajuuri_img from "../assets/punajuurisalaatti_img.png"
import aquamarine from "../assets/songs/aquamarine.mp3"
import maksamakkara from "../assets/songs/maksamakkara.mp3"
import salaatinkaiho from "../assets/songs/salaatinkaiho.m4a"
import redletterdaym4a from "../assets/songs/redletterday.m4a";
import "./Musicplayer.css";


const tracks = [

    
]

export default function MusicplayerModal({ onClose}) {
    const audioRef = useRef(null);
    const [playing, setPlaying] = useState(false);


    const toggle = () => {
        if (playing) audioRef.current.pause();
        else audioRef.current.play();
        setPlaying(!playing);
    };



return (
    <div className="musicPlayer">
        <button onClick={onClose}>X</button>
        <img src={track.artwork} alt={track.title} />
        <div>
            <p className="trackTitle">{track.title}</p>
            <p className="trackArtist">{track.artist}</p>
        </div>
        <button onClick={toggle}>{playing ? <FaPause /> : <FaPlay />}</button>
        <audio ref={audioRef} src={track.src} onEnded={() => setPlaying(false)} />
    </div>
)


}
