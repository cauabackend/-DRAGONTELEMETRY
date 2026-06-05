/* =====================================================================
   Página Configurações
   - Controle do streaming em tempo real (toggle animado).
   - Exibição dos limiares (thresholds) configurados.
   - Preferências de acessibilidade (informativo) e sobre o projeto.
   ===================================================================== */

import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { motion } from 'framer-motion'
import Revelar from '../components/Revelar'
import { PARAMETROS } from '../utils/avaliarStatus'

// Interruptor (switch) animado e acessível
function Interruptor({ ligado, aoAlternar, rotulo }) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={ligado}
            aria-label={rotulo}
            className={`switch ${ligado ? 'switch--ligado' : ''}`}
            onClick={aoAlternar}
        >
            <motion.span
                className="switch__bolinha"
                layout
                transition={{ type: 'spring', stiffness: 500, damping: 32 }}
            />
        </button>
    )
}

function descreverLimiar(cfg) {
    const partes = []
    if (cfg.critico.max != null) partes.push(`crítico se > ${cfg.critico.max} ${cfg.unidade}`)
    if (cfg.critico.min != null) partes.push(`crítico se < ${cfg.critico.min} ${cfg.unidade}`)
    if (cfg.alerta.min != null) partes.push(`alerta se < ${cfg.alerta.min} ${cfg.unidade}`)
    if (cfg.alerta.max != null) partes.push(`alerta se > ${cfg.alerta.max} ${cfg.unidade}`)
    return partes.join(' · ')
}

export default function Configuracoes() {
    const { aoVivo, alternarAoVivo } = useOutletContext()
    const [notificar, setNotificar] = useState(true)
    const [animacoes, setAnimacoes] = useState(true)

    return (
        <>
            <div className="cabecalho-pagina">
                <h1>Configurações</h1>
                <p className="subtitulo">Preferências de monitoramento e exibição</p>
            </div>

            <div className="grade" style={{ gap: 'var(--esp-5)' }}>
                {/* Streaming */}
                <Revelar as="section" className="painel" aria-label="Monitoramento">
                    <header className="painel-titulo">Monitoramento</header>
                    <div className="config-linha">
                        <div>
                            <strong>Atualização em tempo real</strong>
                            <p className="config-desc">
                                Simula o recebimento de novas leituras da cápsula a cada 2 segundos.
                            </p>
                        </div>
                        <Interruptor ligado={aoVivo} aoAlternar={alternarAoVivo} rotulo="Tempo real" />
                    </div>
                    <div className="config-linha">
                        <div>
                            <strong>Notificar anomalias</strong>
                            <p className="config-desc">Exibe alertas no painel quando um limiar é ultrapassado.</p>
                        </div>
                        <Interruptor ligado={notificar} aoAlternar={() => setNotificar((v) => !v)} rotulo="Notificações" />
                    </div>
                    <div className="config-linha">
                        <div>
                            <strong>Animações de interface</strong>
                            <p className="config-desc">
                                Respeita também a preferência do sistema (prefers-reduced-motion).
                            </p>
                        </div>
                        <Interruptor ligado={animacoes} aoAlternar={() => setAnimacoes((v) => !v)} rotulo="Animações" />
                    </div>
                </Revelar>

                {/* Limiares */}
                <Revelar as="section" className="painel" delay={80} aria-label="Limiares de alerta">
                    <header className="painel-titulo">Limiares de Alerta</header>
                    <ul className="config-limiares">
                        {Object.entries(PARAMETROS).map(([chave, cfg]) => (
                            <li key={chave} className="config-limiar">
                                <span className="config-limiar__nome">{cfg.titulo}</span>
                                <span className="config-limiar__regra">{descreverLimiar(cfg)}</span>
                            </li>
                        ))}
                    </ul>
                </Revelar>

                {/* Sobre */}
                <Revelar as="section" className="painel" delay={160} aria-label="Sobre o projeto">
                    <header className="painel-titulo">Sobre</header>
                    <p>
                        <strong>Dragon Telemetry Dashboard</strong> — Global Solution 2026 (FIAP). Projeto
                        acadêmico de desenvolvimento web com React, React Router, Recharts e Framer Motion,
                        inspirado nas missões da cápsula Dragon (SpaceX).
                    </p>
                    <p className="texto-mono" style={{ marginTop: 'var(--esp-3)', color: 'var(--texto-terciario)' }}>
                        v1.0.0
                    </p>
                </Revelar>
            </div>
        </>
    )
}
