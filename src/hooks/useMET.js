/* =====================================================================
   useMET — "Mission Elapsed Time": cronômetro T+ desde a abertura do app.
   Retorna a string formatada "T+HH:MM:SS", atualizada a cada segundo.
   ===================================================================== */

import { useState, useEffect, useRef } from 'react'

function formatar(segundosTotais) {
    const h = Math.floor(segundosTotais / 3600)
    const m = Math.floor((segundosTotais % 3600) / 60)
    const s = Math.floor(segundosTotais % 60)
    const pad = (n) => String(n).padStart(2, '0')
    return `T+${pad(h)}:${pad(m)}:${pad(s)}`
}

export function useMET() {
    const inicioRef = useRef(Date.now())
    const [texto, setTexto] = useState('T+00:00:00')

    useEffect(() => {
        const tick = () => {
            const decorrido = (Date.now() - inicioRef.current) / 1000
            setTexto(formatar(decorrido))
        }
        tick()
        const id = setInterval(tick, 1000)
        return () => clearInterval(id)
    }, [])

    return texto
}
