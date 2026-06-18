import { useEffect, useRef } from "react";
import './Stars.css'


const Stars = () => {
    const containerRef = useRef(null)


    useEffect(() => {
        const container = containerRef.current
        for (let i = 0; i <100; i++) {
            const star = document.createElement('div')
            star.className = 'star'
            star.style.left = `${Math.random() * 100}%`
            star.style.top = `${Math.random () * 100}%`
            star.style.animationDelay = `${Math.random() * 3}s`
            star.style.animationDuration = `${1.5 + Math.random() * 2}s`
            container.appendChild(star)
        }

        return () => container.replaceChildren()
    }, [])


    return <div className="stars-container" ref={containerRef} style={{ position: 'absolute' }} />

}

export default Stars