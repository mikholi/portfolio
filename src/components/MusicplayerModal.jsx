import { useRef, useState, useEffect } from "react";
import { FaPlay, FaPause, FaStepBackward, FaStepForward } from "react-icons/fa";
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

    const next = () => {
        setCurrent((current + 1) % track.length);
    };

    const prev = () => {
        setCurrent((current -1 + track.length) % track.length);
    };

    useEffect(() => {
        if (playing) audioRef.current.play();
    }, [current]);



return (
    <div className="modalOverlay" onClick={onClose}>

        <div className="musicPlayer" onClick={(e) => e.stopPropagation()}>
            <button className="closeBtn" onClick={onClose}>X</button>
            <ul className="playlist">playlist</ul>
        <div className="player">
            <img className="artwork" src={song.artwork} alt={song.title} />

            <div className="trackInfo">
                <p className="trackTitle">{song.title}</p>
                <p className="trackArtist">{song.artist}</p>
            </div>

            <div className="controls">
                <button onClick={prev}><FaStepBackward /></button>
                <button className="playBtn" onClick={toggle}>
                    {playing ? <FaPause /> : <FaPlay />}
                </button>
                <button onClick={next}><FaStepForward /></button>
                <audio ref={audioRef} src={song.src} onEnded={() => setPlaying(false)} />
            </div>
        </div>
            
        </div>
  </div>
)


}
