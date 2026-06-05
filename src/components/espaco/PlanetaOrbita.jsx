/* =====================================================================
   PlanetaOrbita — planeta com brilho atmosférico e um satélite em órbita.
   Posicionado no canto inferior; reforça o tema sem atrapalhar a leitura.
   Framer Motion anima a órbita (rotação contínua); respeita reduced-motion.
   ===================================================================== */

import { motion, useReducedMotion } from 'framer-motion'

export default function PlanetaOrbita() {
    const semMovimento = useReducedMotion()

    return (
        <div className="planeta-cena" aria-hidden="true">
            {/* Órbita + satélite */}
            <motion.div
                className="planeta-orbita"
                animate={semMovimento ? undefined : { rotate: 360 }}
                transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
            >
                <span className="planeta-satelite" />
            </motion.div>

            {/* Corpo do planeta */}
            <div className="planeta-corpo">
                <span className="planeta-atmosfera" />
                <span className="planeta-terminador" />
            </div>
        </div>
    )
}
