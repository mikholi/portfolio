import { useRef, useState } from "react";
import { FaPlay, FaPause } from "react-icons/fa";
import redletterIMG from "../assets/redletter.png";
import redletterdaym4a from "../assets/songs/redletterday.m4a";
import "./Musicplayer.css";


const track = {
    title: "Red Letter Day",
    artist: "Missourin Vuori",
    artwork: redletterIMG,
    src: redletterdaym4a,
};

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
