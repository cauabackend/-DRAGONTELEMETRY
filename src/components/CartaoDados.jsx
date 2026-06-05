/* =====================================================================
   CartaoDados (TelemetryCard)
   - Exibe um parâmetro: título, valor animado, unidade e status.
   - Transição suave na troca de valor; "bounce" (spring) ao virar crítico.
   - Hover com leve scale; feedback de tap.
   - Acessível: role/aria-live para anunciar mudanças relevantes.

   Props: parametro, titulo, valor, unidade, status, icone, indice
   ===================================================================== */

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Icone from './Icone'
import { STATUS } from '../utils/avaliarStatus'
import { interacaoCartao } from '../animacoes/variantes'
import './styles/CartaoDados.css'

const META_STATUS = {
    [STATUS.OK]: { classe: 'ok', rotulo: 'OK', icone: 'ok' },
    [STATUS.ALERTA]: { classe: 'alerta', rotulo: 'Alerta', icone: 'alerta' },
    [STATUS.CRITICO]: { classe: 'critico', rotulo: 'Crítico', icone: 'alerta' }
}

// Valor numérico que faz tween entre o anterior e o atual
function ValorAnimado({ valor, casas }) {
    const semMovimento = useReducedMotion()
    const [exibido, setExibido] = useState(valor)
    const rafRef = useRef(null)

    useEffect(() => {
        if (semMovimento) {
            setExibido(valor)
            return
        }
        const inicio = exibido
        const delta = valor - inicio
        if (delta === 0) return

        const duracao = 450
        let t0 = null

        const passo = (ts) => {
            if (t0 === null) t0 = ts
            const progresso = Math.min((ts - t0) / duracao, 1)
            // easeOutCubic
            const eased = 1 - Math.pow(1 - progresso, 3)
            setExibido(inicio + delta * eased)
            if (progresso < 1) rafRef.current = requestAnimationFrame(passo)
        }

        rafRef.current = requestAnimationFrame(passo)
        return () => cancelAnimationFrame(rafRef.current)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [valor, semMovimento])

    const fator = Math.pow(10, casas)
    const texto = (Math.round(exibido * fator) / fator).toLocaleString('pt-BR', {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    })
    return <>{texto}</>
}

export default function CartaoDados({
    parametro,
    titulo,
    valor,
    unidade,
    status = STATUS.OK,
    icone = 'temperatura',
    casas = 1
}) {
    const semMovimento = useReducedMotion()
    const meta = META_STATUS[status] || META_STATUS[STATUS.OK]
    const ehCritico = status === STATUS.CRITICO

    // Dispara o "bounce" toda vez que entra (ou permanece mudando) em crítico
    const animacaoBounce = ehCritico && !semMovimento
        ? { scale: [1, 1.05, 0.98, 1.02, 1] }
        : { scale: 1 }

    return (
        <motion.article
            className={`cartao cartao--${meta.classe}`}
            whileHover={semMovimento ? undefined : interacaoCartao.hover}
            whileTap={semMovimento ? undefined : interacaoCartao.tap}
            animate={animacaoBounce}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
            role="group"
            aria-label={`${titulo}: ${valor} ${unidade}, status ${meta.rotulo}`}
        >
            <header className="cartao__topo">
                <span className="cartao__icone" aria-hidden="true">
                    <Icone nome={icone} tamanho={22} />
                </span>
                <h3 className="cartao__titulo">{titulo}</h3>
                <span className={`badge badge--${meta.classe}`} aria-live="polite">
                    <Icone nome={meta.icone} tamanho={13} />
                    {meta.rotulo}
                </span>
            </header>

            <div className="cartao__valor texto-mono">
                <ValorAnimado valor={valor} casas={casas} />
                <span className="cartao__unidade">{unidade}</span>
            </div>

            {/* Barra/indicador de estado (decorativa) */}
            <div className="cartao__barra" aria-hidden="true">
                <motion.span
                    className="cartao__barra-preenchida"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                />
            </div>
        </motion.article>
    )
}
