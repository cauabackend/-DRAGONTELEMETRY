/* =====================================================================
   IntroIgnicao — abertura cinematográfica em múltiplos atos (~7s).
   Roteiro:
     1) BOOT      — comportas (airlock) fechadas, boot dos sistemas
     2) ABERTURA  — comportas abrem e revelam o espaço (deriva)
     3) CONTAGEM  — T-3 · 2 · 1, motores acendendo, tremor crescente
     4) IGNITION  — clarão + pico de tremor
     5) WARP      — fly-through: estrelas em velocidade + planeta passando
     6) CHEGADA   — desacelera, clarão branco e revela o dashboard
   1ª visita da sessão + botão "Pular". Respeita prefers-reduced-motion.
   ===================================================================== */

import { useState, useEffect, useRef, useMemo } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import Icone from './Icone'
import './espaco/intro.css'

// Roteiro de ~6 segundos
const FASES = [
    { id: 'boot', d: 1150 },
    { id: 'abertura', d: 800 },
    { id: 'c3', d: 560 },
    { id: 'c2', d: 560 },
    { id: 'c1', d: 560 },
    { id: 'ignition', d: 620 },
    { id: 'warp', d: 1050 },
    { id: 'chegada', d: 640 }
]

const LINHAS_BOOT = [
    'AUTENTICANDO TRIPULAÇÃO....... OK',
    'LINK DE TELEMETRIA............ OK',
    'PRESSURIZANDO CÂMARA.......... OK',
    'TODOS OS SISTEMAS............. GO'
]

export default function IntroIgnicao({ aoConcluir }) {
    const semMovimento = useReducedMotion()
    const [indice, setIndice] = useState(0)
    const [visivel, setVisivel] = useState(true)
    const timersRef = useRef([])

    const streaks = useMemo(
        () =>
            Array.from({ length: 30 }, (_, i) => ({
                angulo: (360 / 30) * i + (i % 3) * 3,
                atraso: (i % 7) * 0.07,
                duracao: 0.65 + (i % 4) * 0.12
            })),
        []
    )

    const concluir = () => {
        setVisivel(false)
        setTimeout(() => aoConcluir?.(), 650)
    }

    useEffect(() => {
        if (semMovimento) {
            const t = setTimeout(concluir, 900)
            timersRef.current.push(t)
            return () => clearTimeout(t)
        }
        let acc = 0
        FASES.forEach((fase, i) => {
            acc += fase.d
            const t = setTimeout(() => {
                if (i + 1 < FASES.length) setIndice(i + 1)
                else concluir()
            }, acc)
            timersRef.current.push(t)
        })
        return () => timersRef.current.forEach(clearTimeout)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [semMovimento])

    const fase = FASES[indice]?.id
    const portasAbertas = indice >= 1
    const espacoVisivel = indice >= 1
    const emContagem = fase === 'c3' || fase === 'c2' || fase === 'c1'
    const numero = fase === 'c3' ? '3' : fase === 'c2' ? '2' : fase === 'c1' ? '1' : null
    const warpAtivo = fase === 'warp' || fase === 'chegada'
    const ignition = fase === 'ignition'
    const chegada = fase === 'chegada'

    // Nível de tremor de câmera
    const tremor =
        fase === 'c1' ? 'leve' : ignition ? 'forte' : fase === 'warp' ? 'medio' : ''

    // Intensidade do brilho dos motores (cresce na contagem → ignição)
    const motorIntensidade = ignition ? 1 : fase === 'c1' ? 0.7 : fase === 'c2' ? 0.4 : fase === 'c3' ? 0.2 : 0

    return (
        <motion.div
            className={`intro ${tremor ? `intro--tremor-${tremor}` : ''}`}
            role="dialog"
            aria-label="Sequência de inicialização da missão"
            initial={{ opacity: 1 }}
            animate={{ opacity: visivel ? 1 : 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
            {/* ---- Espaço (revelado pelas comportas) ---- */}
            <div className={`intro__espaco ${espacoVisivel ? 'intro__espaco--ativo' : ''}`} aria-hidden="true">
                {/* Warp */}
                {warpAtivo && !semMovimento && (
                    <div className="intro__warp">
                        {streaks.map((s, i) => (
                            <span key={i} className="intro__warp-eixo" style={{ transform: `rotate(${s.angulo}deg)` }}>
                                <motion.span
                                    className="intro__warp-linha"
                                    initial={{ x: 24, width: 4, opacity: 0 }}
                                    animate={{ x: '48vmax', width: 160, opacity: [0, 1, 0] }}
                                    transition={{ duration: s.duracao, delay: s.atraso, repeat: Infinity, ease: 'easeIn' }}
                                />
                            </span>
                        ))}
                    </div>
                )}

                {/* Planeta */}
                {espacoVisivel && (
                    <motion.div
                        className="intro__planeta"
                        initial={{ scale: 0.35, x: '20%', y: '14%', opacity: 0 }}
                        animate={{
                            scale: warpAtivo ? 1.6 : 0.7,
                            x: warpAtivo ? '-14%' : '6%',
                            y: warpAtivo ? '-8%' : '2%',
                            opacity: 1
                        }}
                        transition={{ duration: 3, ease: 'easeOut' }}
                    />
                )}

                {/* Brilho dos motores (base) */}
                <motion.div
                    className="intro__motores"
                    aria-hidden="true"
                    animate={{ opacity: motorIntensidade, scaleY: 0.4 + motorIntensidade }}
                    transition={{ duration: 0.4 }}
                />

                {/* Título emergindo no warp */}
                {warpAtivo && (
                    <motion.div
                        className="intro__titulo-warp"
                        initial={{ opacity: 0, scale: 0.8, filter: 'blur(8px)' }}
                        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                        transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                    >
                        <span className="intro__logo-icone"><Icone nome="foguete" tamanho={34} /></span>
                        <span className="intro__titulo-texto">DRAGON<strong>TELEMETRY</strong></span>
                        <span className="intro__titulo-id texto-mono">DRG-2 // GLOBAL SOLUTION 2026</span>
                    </motion.div>
                )}
            </div>

            {/* ---- Comportas (airlock) ---- */}
            {['esq', 'dir'].map((lado) => (
                <motion.div
                    key={lado}
                    className={`intro__porta intro__porta--${lado}`}
                    initial={{ x: 0 }}
                    animate={{ x: portasAbertas ? (lado === 'esq' ? '-101%' : '101%') : 0 }}
                    transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                    aria-hidden="true"
                >
                    <div className="intro__porta-detalhe" />
                    <div className="intro__porta-junta" />
                </motion.div>
            ))}

            {/* ---- BOOT ---- */}
            <AnimatePresence>
                {fase === 'boot' && (
                    <motion.div
                        className="intro__boot"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        <span className="intro__boot-cab texto-mono">DRAGON TELEMETRY // GS-2026</span>
                        <ul className="intro__boot-linhas texto-mono">
                            {LINHAS_BOOT.map((linha, i) => (
                                <motion.li
                                    key={i}
                                    initial={{ opacity: 0, x: -8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.15 + i * 0.2 }}
                                >
                                    {linha}
                                </motion.li>
                            ))}
                        </ul>
                        <div className="intro__boot-barra">
                            <motion.span initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 1.3, ease: 'easeInOut' }} />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ---- CONTAGEM (número limpo + anel que esvazia) ---- */}
            <AnimatePresence mode="wait">
                {emContagem && numero && (
                    <motion.div
                        key={numero}
                        className="intro__contagem"
                        initial={{ opacity: 0, scale: 1.35 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.85 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <svg className="intro__ring" viewBox="0 0 120 120" aria-hidden="true">
                            <circle className="intro__ring-trilho" cx="60" cy="60" r="54" />
                            <motion.circle
                                className="intro__ring-arco"
                                cx="60" cy="60" r="54"
                                initial={{ pathLength: 1 }}
                                animate={{ pathLength: 0 }}
                                transition={{ duration: 0.56, ease: 'linear' }}
                            />
                        </svg>
                        <span className="intro__contagem-num">{numero}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ---- IGNITION (shockwave + flash limpo) ---- */}
            <AnimatePresence>
                {ignition && (
                    <>
                        <motion.span
                            className="intro__label"
                            initial={{ opacity: 0, letterSpacing: '0.5em' }}
                            animate={{ opacity: 1, letterSpacing: '0.32em' }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.4, ease: 'easeOut' }}
                        >
                            LIFTOFF
                        </motion.span>
                        {/* Anéis de choque */}
                        {[0, 0.12].map((atraso, i) => (
                            <motion.span
                                key={i}
                                className="intro__shockwave"
                                initial={{ opacity: 0.8, scale: 0 }}
                                animate={{ opacity: 0, scale: 1 }}
                                transition={{ duration: 0.85, delay: atraso, ease: 'easeOut' }}
                                aria-hidden="true"
                            />
                        ))}
                        {/* Flash central rápido */}
                        <motion.span
                            className="intro__flash-core"
                            initial={{ opacity: 0, scale: 0.3 }}
                            animate={{ opacity: [0, 0.95, 0], scale: 1.8 }}
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                            aria-hidden="true"
                        />
                    </>
                )}
            </AnimatePresence>

            {/* ---- CHEGADA (clarão final) ---- */}
            {chegada && (
                <motion.div
                    className="intro__flash intro__flash--branco"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.7, 0] }}
                    transition={{ duration: 0.75, ease: 'easeInOut' }}
                    aria-hidden="true"
                />
            )}

            <button type="button" className="intro__pular" onClick={concluir}>
                Pular intro →
            </button>
        </motion.div>
    )
}
