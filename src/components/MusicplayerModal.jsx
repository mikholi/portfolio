import { useRef, useState, useEffect } from "react";
import { FaPlay, FaPause, FaStepBackward, FaStepForward } from "react-icons/fa";
import redletterIMG from "../assets/redletter.png";
import aquamarine_img from "../assets/aquamarine_img.webp"
import creationscrown_img from "../assets/creationscrown_img.webp"
import maksamakkara_img from "../assets/maksamakkara_img.webp"
import punajuuri_img from "../assets/punajuurisalaatti_img.webp"
import aquamarine from "../assets/songs/aquamarine.mp3"
import maksamakkara from "../assets/songs/maksamakkara.mp3"
import salaatinkaiho from "../assets/songs/salaatinkaiho.m4a"
import redletterdaym4a from "../assets/songs/redletterday.m4a";
import creationscrown from "../assets/songs/creationscrown.m4a";
import knightanddragon_img from "../assets/knightdragon_img.webp";
import knightanddragon from "../assets/songs/knightanddragon.mp3";
import pixelatedlegends_img from "../assets/pixelatedlegends_img.webp";
import pixelatedlegends from "../assets/songs/pixelatedlegends.mp3";
import vanhamies_img from "../assets/vanhamies_img.webp";
import vanhamies from "../assets/songs/vanhamies.mp3";
import humanitylost from "../assets/songs/humanitylost.mp3";
import humanitylost_img from "../assets/humanitylost_img.webp"
import whilewewereyoung_img from "../assets/whilewewereyoung_img.webp"
import whilewewereyoung from "../assets/songs/whilewewereyoung.mp3"
import asoulsetfree_img from "../assets/asoulsetfree_img.webp"
import asoulsetfree from "../assets/songs/asoulsetfree.mp3"
import "./MusicPlayerModal.css";
import { aquamarinelyrics, creationscrownlyrics, humanitylostlyrics, knightanddragonlyrics, maksamakkaralyrics, pixelatedlegenslyrics, redLetterDay, salaatinkaiholyrics, vanhamieslyrics, whilewewereyounglyrics, asoulsetfreelyrics, } from "../data/lyrics";


const track = [
    {id: 1, title: "Red Letter Day", artist: "Missourin Vuori", artwork: redletterIMG, src: redletterdaym4a, lyrics: redLetterDay},
    {id: 2, title: "Salaatin Kaiho", artist: "Missourin Vuori", artwork: punajuuri_img, src: salaatinkaiho, lyrics: salaatinkaiholyrics },
    {id: 3, title: "Maksamakkara", artist: "Missourin Vuori", artwork: maksamakkara_img, src: maksamakkara, lyrics: maksamakkaralyrics },
    {id: 4, title: "Aquamarine", artist: "Missourin Vuori", artwork: aquamarine_img, src: aquamarine, lyrics: aquamarinelyrics},
    {id: 5, title: "Creation's Crown", artist: "Missourin Vuori",artwork: creationscrown_img, src: creationscrown, lyrics: creationscrownlyrics },
    {id: 6, title: "Knight and Dragon", artist: "Missourin Vuori", artwork: knightanddragon_img, src: knightanddragon, lyrics: knightanddragonlyrics},
    {id: 7, title: "Pixelated Legends", artist: "Missourin Vuori", artwork: pixelatedlegends_img, src: pixelatedlegends, lyrics: pixelatedlegenslyrics},
    {id: 8, title: "Vanha Mies", artist: "Missourin Vuori", artwork: vanhamies_img, src: vanhamies, lyrics: vanhamieslyrics},
    {id: 9, title: "Humanity Lost", artist: "Missourin Vuori", artwork: humanitylost_img, src: humanitylost, lyrics: humanitylostlyrics},
    {id: 10, title: "While We Were Young", artist: "Missourin Vuori", artwork: whilewewereyoung_img, src: whilewewereyoung,lyrics: whilewewereyounglyrics},
    {id: 11, title: "Author of Your Own", artist: "Missourin Vuori", artwork: asoulsetfree_img, src: asoulsetfree, lyrics: asoulsetfreelyrics},
]



export default function MusicplayerModal({ onClose}) {
    const audioRef = useRef(null);
    const [playing, setPlaying] = useState(false);
    const [current, setCurrent] = useState(0);
    const [tab, setTab] = useState("playlist")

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

    const selectTrack = (index) => {
        if (index === current) {
            toggle();
            return;
        }
        setCurrent(index)
        setPlaying(true)    
    }

    useEffect(() => {
        if (playing) audioRef.current.play();
    }, [current, playing]);



return (
    <div className="modalOverlay" onClick={onClose}>

        <div className="musicPlayer" onClick={(e) => e.stopPropagation()}>
            <button className="closeBtn" onClick={onClose}>X</button>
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
        <div className="sidePanel">
            <div className="tabs">
                <button className={tab === "playlist" ? "active" : ""} onClick={() => setTab("playlist")}>Soittolista</button>
                <button className={tab === "lyrics" ? "active" : ""} onClick={() => setTab("lyrics")}>Lyriikat</button>
            </div>
            {tab === "playlist" ? (
                <ul className="playlist">
                    {track.map((t, index) => (
                        <li key={t.id} className={index === current ? "active" : ""} onClick={() => selectTrack(index)} >
                            <img className="playlist-artwork" src={t.artwork} alt="" />
                            <div>
                            <p className="playlist-title">{t.title}</p>
                            <p className="playlist-artist">{t.artist}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="lyrics">{song.lyrics}</div>
            )}
            </div>
            
        </div>
  </div>
)


}
