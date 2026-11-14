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
import "./MusicPlayerModal.css";


const track = [
    {id: 1, title: "Red Letter Day", artist: "Missourin Vuori", artwork: redletterIMG, src: redletterdaym4a},
    {id: 2, title: "Salaatin Kaiho", artist: "Missourin Vuori", artwork: punajuuri_img, src: salaatinkaiho},
    {id: 3, title: "Maksamakkara", artist: "Missourin Vuori", artwork: maksamakkara_img, src: maksamakkara},
    {id: 4, title: "Aquamarine", artist: "Missourin Vuori", artwork: aquamarine_img, src: aquamarine}
]



export default function MusicplayerModal({ onClose}) {
    const audioRef = useRef(null);
    const [playing, setPlaying] = useState(false);
    const [current, setCurrent] = useState(0);

    const song = track[current];


    const toggle = () => {
        if (playing) audioRef.current.pause();
        else audioRef.current.play();
        setPlaying(!playing);
    };



return (
    <div className="modalOverlay" onClick={onClose}>

        <div className="musicPlayer" onClick={(e) => e.stopPropagation()}>
            <button className="closeBtn" onClick={onClose}>X</button>
            <img src={track.artwork} alt={track.title} />
            <div>
                <p className="trackTitle">{track.title}</p>
                <p className="trackArtist">{track.artist}</p>
            </div>
            <button onClick={toggle}>{playing ? <FaPause /> : <FaPlay />}</button>
            <audio ref={audioRef} src={track.src} onEnded={() => setPlaying(false)} />
        </div>
  </div>
)


}
