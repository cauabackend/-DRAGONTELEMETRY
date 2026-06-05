/* =====================================================================
   HOOK useTelemetria — fonte única de dados da aplicação.
   - Carrega o histórico base do JSON local (com estado de carregamento).
   - Simula streaming em tempo real: a cada `intervaloMs` gera uma nova
     leitura aplicando um leve "drift" sobre a última, mantendo uma
     janela deslizante de tamanho `janela`.
   - Acumula as anomalias detectadas para o painel de alertas.

   Desacopla a lógica de dados da UI (princípio de responsabilidade única).
   ===================================================================== */

import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import dadosBase from '../data/telemetria.json'
import { detectarAnomalias } from '../utils/avaliarStatus'

// Mantém valor dentro de uma faixa
function limitar(valor, min, max) {
    return Math.min(max, Math.max(min, valor))
}

function arred(n, casas = 1) {
    const f = Math.pow(10, casas)
    return Math.round(n * f) / f
}

// Baselines nominais para os quais os valores tendem a retornar
const BASE = { temperatura: 26, pressao: 101, velocidade: 7800 }

/**
 * Gera a próxima leitura a partir da anterior usando REVERSÃO À MÉDIA:
 * cada valor é puxado de volta ao baseline (+ ruído), com excursões
 * ocasionais que disparam alertas/críticos — e que depois se recuperam
 * naturalmente (evita o painel inundar com um único tipo de alerta).
 */
function proximaLeitura(anterior) {
    const ruido = (amp) => (Math.random() - 0.5) * amp
    const reverter = (atual, base, fator) => atual + (base - atual) * fator

    // Temperatura: volta ao normal; pico crítico ocasional (~5%)
    let temp = reverter(anterior.temperature, BASE.temperatura, 0.07) + ruido(2.4)
    if (Math.random() < 0.05) temp += 56 + Math.random() * 22

    // Pressão: volta ao normal; excursão ocasional (~5%) para fora da faixa
    let pres = reverter(anterior.pressure, BASE.pressao, 0.09) + ruido(1.6)
    if (Math.random() < 0.05) pres += (Math.random() < 0.5 ? -1 : 1) * (6 + Math.random() * 2.5)

    // Velocidade: volta ao normal; excursão ocasional (~5%)
    let vel = reverter(anterior.velocity, BASE.velocidade, 0.06) + ruido(40)
    if (Math.random() < 0.05) vel += (Math.random() < 0.5 ? -1 : 1) * (280 + Math.random() * 70)

    return {
        id: anterior.id + 1,
        timestamp: new Date().toISOString(),
        temperature: arred(limitar(temp, 18, 96)),
        pressure: arred(limitar(pres, 86, 109)),
        velocity: Math.round(limitar(vel, 7350, 8120))
    }
}

export function useTelemetria({ intervaloMs = 2000, janela = 24 } = {}) {
    const [historico, setHistorico] = useState([])
    const [carregando, setCarregando] = useState(true)
    const [aoVivo, setAoVivo] = useState(true)
    const [erro, setErro] = useState(null)
    const [anomalias, setAnomalias] = useState([])

    const intervaloRef = useRef(null)
    const ultimaRef = useRef(null) // última leitura (evita setState aninhado no updater)

    // Mantém a referência da última leitura sincronizada
    useEffect(() => {
        ultimaRef.current = historico.length ? historico[historico.length - 1] : null
    }, [historico])

    // Carga inicial do histórico (simula latência de fetch para exibir skeletons)
    useEffect(() => {
        let ativo = true
        setCarregando(true)
        const t = setTimeout(() => {
            try {
                if (!Array.isArray(dadosBase) || dadosBase.length === 0) {
                    throw new Error('Base de telemetria vazia ou inválida.')
                }
                if (!ativo) return
                const inicial = dadosBase.slice(-janela)
                setHistorico(inicial)

                // Anomalias presentes no histórico base
                const anoIniciais = inicial.flatMap(detectarAnomalias)
                setAnomalias(anoIniciais.slice(-12).reverse())
                setErro(null)
            } catch (e) {
                setErro(e.message || 'Falha ao carregar telemetria.')
            } finally {
                if (ativo) setCarregando(false)
            }
        }, 650)

        return () => {
            ativo = false
            clearTimeout(t)
        }
    }, [janela])

    // Loop de simulação em tempo real
    useEffect(() => {
        if (carregando || !aoVivo || erro) return

        intervaloRef.current = setInterval(() => {
            const anterior = ultimaRef.current
            if (!anterior) return
            const nova = proximaLeitura(anterior)
            ultimaRef.current = nova

            // Atualiza histórico (updater puro, sem efeitos colaterais)
            setHistorico((prev) => [...prev, nova].slice(-janela))

            // Acumula anomalias da nova leitura (fora do updater do histórico)
            const novasAnomalias = detectarAnomalias(nova)
            if (novasAnomalias.length > 0) {
                setAnomalias((ant) => [...novasAnomalias.reverse(), ...ant].slice(0, 12))
            }
        }, intervaloMs)

        return () => clearInterval(intervaloRef.current)
    }, [carregando, aoVivo, erro, intervaloMs, janela])

    const alternarAoVivo = useCallback(() => setAoVivo((v) => !v), [])

    const descartarAlerta = useCallback((id) => {
        setAnomalias((ant) => ant.filter((a) => a.id !== id))
    }, [])

    const limparAlertas = useCallback(() => setAnomalias([]), [])

    // Leitura mais recente (valores atuais dos cartões)
    const atual = useMemo(
        () => (historico.length ? historico[historico.length - 1] : null),
        [historico]
    )

    return {
        historico,
        atual,
        anomalias,
        carregando,
        aoVivo,
        erro,
        alternarAoVivo,
        descartarAlerta,
        limparAlertas
    }
}
