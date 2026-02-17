
import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
// import useSound from 'use-sound' 
// Para activar el sonido:
// 1. npm install use-sound
// 2. Coloca un archivo 'click.mp3' en 'src/assets/sounds/'
// 3. Descomenta las líneas abajo

export default function MagneticButton({
    children,
    className = "",
    strength = 30 // Cuánto se aleja el botón del centro (px)
}) {
    const ref = useRef(null)
    const [position, setPosition] = useState({ x: 0, y: 0 })

    // const [playClick] = useSound('/sounds/click.mp3', { volume: 0.5 }) 

    const handleMouse = (e) => {
        const { clientX, clientY } = e
        const { left, top, width, height } = ref.current.getBoundingClientRect()

        const middleX = left + width / 2
        const middleY = top + height / 2

        const distanceX = clientX - middleX
        const distanceY = clientY - middleY

        setPosition({ x: distanceX * (strength / 100), y: distanceY * (strength / 100) })
    }

    const reset = () => {
        setPosition({ x: 0, y: 0 })
    }

    const handleInteract = () => {
        // playClick()
    }

    return (
        <motion.div
            ref={ref}
            className={`relative inline-block ${className}`}
            onMouseMove={handleMouse}
            onMouseLeave={reset}
            onMouseDown={handleInteract}
            animate={{ x: position.x, y: position.y }}
            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
        >
            {children}
        </motion.div>
    )
}
