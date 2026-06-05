/* =====================================================================
   Navegacao — chrome de navegação com DOIS modos selecionáveis ao vivo:
     • 'topbar' — barra superior slim e angular (marca + abas + ações)
     • 'dock'   — dock flutuante inferior estilo HUD de jogo
   Em ambos há uma faixa superior fixa com marca compacta, relógio MET e
   um ticker de telemetria ROLANDO. Um seletor permite alternar os modos.

   Props: modo, aoAlternarModo, aoVivo, alternarAoVivo, atual, aoReplayIntro
   ===================================================================== */

import { NavLink } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Icone from './Icone'
import { useMET } from '../hooks/useMET'
import { avaliarStatus, detectarAnomalias, STATUS } from '../utils/avaliarStatus'
import './styles/Navegacao.css'

const ROTAS = [
    { para: '/', rotulo: 'Dashboard', cod: 'DSH', icone: 'grafico', fim: true },
    { para: '/historico', rotulo: 'Histórico', cod: 'HST', icone: 'relatorio' },
    { para: '/relatorios', rotulo: 'Relatórios', cod: 'RPT', icone: 'grafico' },
    { para: '/configuracoes', rotulo: 'Config', cod: 'CFG', icone: 'config' }
]

function classeEstado(s) {
    return s === STATUS.CRITICO ? 'critico' : s === STATUS.ALERTA ? 'alerta' : 'ok'
}
function statusGeral(atual) {
    if (!atual) return STATUS.OK
    const a = detectarAnomalias(atual)
    if (a.some((x) => x.status === STATUS.CRITICO)) return STATUS.CRITICO
    if (a.length > 0) return STATUS.ALERTA
    return STATUS.OK
}
function faseMissao(v) {
    if (v == null) return 'STANDBY'
    if (v < 7650) return 'ASCENSÃO'
    if (v < 7950) return 'ÓRBITA'
    return 'TRANSF.'
}

/* Ticker rolante (marquee infinito, sem emenda) */
function TickerRolante({ atual, semMovimento }) {
    const t = atual?.temperature
    const p = atual?.pressure
    const v = atual?.velocity
    const alt = v ? Math.round((v - 7000) * 0.42 + 210) : null
    const itens = [
        { r: 'TEMP', val: t != null ? `${t.toFixed(1)}°C` : '--', e: t != null ? classeEstado(avaliarStatus('temperatura', t)) : 'ok' },
        { r: 'PRES', val: p != null ? `${p.toFixed(1)} kPa` : '--', e: p != null ? classeEstado(avaliarStatus('pressao', p)) : 'ok' },
        { r: 'VEL', val: v != null ? `${v.toLocaleString('pt-BR')} km/h` : '--', e: v != null ? classeEstado(avaliarStatus('velocidade', v)) : 'ok' },
        { r: 'ALT', val: alt != null ? `${alt} km` : '--', e: 'ok' },
        { r: 'O₂', val: '98.4 %', e: 'ok' },
        { r: 'SINAL', val: '−92 dBm', e: 'ok' },
        { r: 'BAT', val: '87 %', e: 'ok' },
        { r: 'FASE', val: faseMissao(v), e: 'ok' }
    ]
    const seq = [...itens, ...itens]
    return (
        <div className="faixa__ticker">
            <div className={`faixa__trilho ${semMovimento ? 'faixa__trilho--estatico' : ''}`}>
                {seq.map((it, i) => (
                    <span key={i} className={`faixa__item faixa__item--${it.e}`}>
                        <span className="faixa__item-rotulo">{it.r}</span>
                        <span className="faixa__item-valor texto-mono">{it.val}</span>
                        <span className="faixa__item-sep">/</span>
                    </span>
                ))}
            </div>
        </div>
    )
}

/* Abas (compartilhadas pelos dois modos) */
function Abas({ idGrupo, semMovimento, comCodigo }) {
    return ROTAS.map((r) => (
        <NavLink
            key={r.para}
            to={r.para}
            end={r.fim}
            className={({ isActive }) => `aba ${isActive ? 'aba--ativa' : ''}`}
        >
            {({ isActive }) => (
                <>
                    {isActive && !semMovimento && (
                        <motion.span
                            className="aba__fundo"
                            layoutId={`aba-${idGrupo}`}
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        />
                    )}
                    <Icone nome={r.icone} tamanho={18} />
                    <span className="aba__rotulo">{r.rotulo}</span>
                    {comCodigo && <span className="aba__cod texto-mono">{r.cod}</span>}
                </>
            )}
        </NavLink>
    ))
}

export default function Navegacao({ aoVivo, alternarAoVivo, atual, aoReplayIntro }) {
    const semMovimento = useReducedMotion()
    const met = useMET()
    const status = statusGeral(atual)

    return (
        <>
            {/* ---- Faixa superior (marca, MET, status, ticker) ---- */}
            <div className="faixa">
                <NavLink to="/" className="faixa__marca" aria-label="Dragon Telemetry — início">
                    <span className="faixa__logo" aria-hidden="true"><Icone nome="foguete" tamanho={16} /></span>
                    <span className="faixa__marca-id texto-mono">DRG-2 // GS-2026</span>
                </NavLink>
                <span className="faixa__met texto-mono" title="Mission Elapsed Time">{met}</span>
                <span className={`faixa__estado faixa__estado--${classeEstado(status)}`}>
                    {status === STATUS.CRITICO ? '⚠ CRÍTICO' : status === STATUS.ALERTA ? '⚠ ALERTA' : '● NOMINAL'}
                </span>
                <TickerRolante atual={atual} semMovimento={semMovimento} />
            </div>

            {/* ---- Barra de navegação (top bar) ---- */}
            <header className="topnav">
                {!semMovimento && <span className="topnav__scan" aria-hidden="true" />}
                <NavLink to="/" className="topnav__marca" aria-label="Início">
                    <span className="topnav__logo" aria-hidden="true">
                        <Icone nome="foguete" tamanho={20} />
                        <span className="topnav__logo-anel" />
                    </span>
                    <span className="topnav__marca-nome">
                        DRAGON<strong>TELEMETRY</strong>
                    </span>
                </NavLink>
                <nav className="topnav__abas" aria-label="Navegação principal">
                    <Abas idGrupo="top" semMovimento={semMovimento} comCodigo />
                </nav>
                <div className="nav-acoes">
                    <button
                        className={`nav-btn ${aoVivo ? 'nav-btn--live' : ''}`}
                        onClick={alternarAoVivo}
                        type="button"
                        aria-pressed={aoVivo}
                        title={aoVivo ? 'Pausar tempo real' : 'Retomar tempo real'}
                    >
                        {aoVivo ? <span className="ponto-aovivo" aria-hidden="true" /> : <Icone nome="play" tamanho={13} />}
                        <span>{aoVivo ? 'LIVE' : 'HOLD'}</span>
                    </button>
                    <button className="nav-btn nav-btn--icone" onClick={aoReplayIntro} type="button" title="Reproduzir abertura" aria-label="Reproduzir intro">
                        <Icone nome="foguete" tamanho={16} />
                    </button>
                </div>
            </header>
        </>
    )
}
