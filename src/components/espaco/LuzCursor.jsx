/* =====================================================================
   LuzCursor — brilho holográfico sutil que segue o cursor (profundidade).
   Atualiza variáveis CSS via pointermove com throttle por rAF (barato:
   um único elemento fixo, pointer-events none, blend screen).
   Desativado em prefers-reduced-motion e em telas de toque.
   ===================================================================== */

import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

export default function LuzCursor() {
    const ref = useRef(null)
    const semMovimento = useReducedMotion()

    useEffect(() => {
        if (semMovimento) return
        const el = ref.current
        if (!el) return

        let alvoX = window.innerWidth / 2
        let alvoY = window.innerHeight / 2
        let raf = null

        const aplicar = () => {
            el.style.setProperty('--mx', `${alvoX}px`)
            el.style.setProperty('--my', `${alvoY}px`)
            raf = null
        }
        const aoMover = (e) => {
            alvoX = e.clientX
            alvoY = e.clientY
            if (!raf) raf = requestAnimationFrame(aplicar)
        }

        window.addEventListener('pointermove', aoMover)
        return () => {
            window.removeEventListener('pointermove', aoMover)
            if (raf) cancelAnimationFrame(raf)
        }
    }, [semMovimento])

    if (semMovimento) return null
    return <div ref={ref} className="luz-cursor" aria-hidden="true" />
}
