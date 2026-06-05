/* =====================================================================
   Revelar — revela o conteúdo ao entrar na viewport (scroll-reveal),
   com transição CSS (opacity/transform). Robusto:
   - IntersectionObserver dispara a entrada;
   - fallback por timeout garante que NADA fique invisível mesmo que o
     observer não dispare (evita o bug de conteúdo "preso" oculto);
   - respeita prefers-reduced-motion (aparece direto).

   Props: delay (ms), className, as (tag), ...resto
   ===================================================================== */

import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import './styles/Revelar.css'

export default function Revelar({ children, delay = 0, className = '', as: Tag = 'div', ...resto }) {
    const semMovimento = useReducedMotion()
    const ref = useRef(null)
    const [visivel, setVisivel] = useState(false)

    useEffect(() => {
        if (semMovimento) {
            setVisivel(true)
            return
        }
        const el = ref.current
        if (!el) return

        const io = new IntersectionObserver(
            ([entrada]) => {
                if (entrada.isIntersecting) {
                    setVisivel(true)
                    io.disconnect()
                }
            },
            { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
        )
        io.observe(el)

        // Rede de segurança: nunca deixa o conteúdo oculto
        const fallback = setTimeout(() => setVisivel(true), 700)

        return () => {
            io.disconnect()
            clearTimeout(fallback)
        }
    }, [semMovimento])

    return (
        <Tag
            ref={ref}
            className={`revelar ${visivel ? 'revelar--visivel' : ''} ${className}`}
            style={{ transitionDelay: visivel ? `${delay}ms` : '0ms' }}
            {...resto}
        >
            {children}
        </Tag>
    )
}
