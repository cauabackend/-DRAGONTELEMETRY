/* =====================================================================
   Página Relatórios
   - Estatísticas agregadas (mín/méd/máx) por parâmetro.
   - Contagem de anomalias e gráfico de barras por parâmetro.
   - Cards com stagger; gráfico animado (Recharts).
   ===================================================================== */

import { useMemo } from 'react'
import { motion } from 'framer-motion'
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Cell
} from 'recharts'
import dadosBase from '../data/telemetria.json'
import Revelar from '../components/Revelar'
import { PARAMETROS, avaliarStatus, STATUS, detectarAnomalias } from '../utils/avaliarStatus'

function estatisticas(valores) {
    const min = Math.min(...valores)
    const max = Math.max(...valores)
    const med = valores.reduce((a, b) => a + b, 0) / valores.length
    return { min, max, med }
}

export default function Relatorios() {
    const resumo = useMemo(() => {
        return Object.entries(PARAMETROS).map(([chave, cfg]) => {
            const valores = dadosBase.map((d) => d[cfg.chave])
            const { min, max, med } = estatisticas(valores)
            const anomalias = valores.filter((v) => avaliarStatus(chave, v) !== STATUS.OK).length
            const casas = chave === 'velocidade' ? 0 : 1
            return { chave, cfg, min, max, med, anomalias, casas }
        })
    }, [])

    const totalAnomalias = useMemo(
        () => dadosBase.reduce((acc, l) => acc + detectarAnomalias(l).length, 0),
        []
    )

    const dadosBarra = resumo.map((r) => ({
        nome: r.cfg.titulo,
        anomalias: r.anomalias,
        cor:
            r.chave === 'temperatura'
                ? '#ff3333'
                : r.chave === 'pressao'
                  ? '#00d4ff'
                  : '#ffaa00'
    }))

    return (
        <>
            <div className="cabecalho-pagina">
                <h1>Relatórios</h1>
                <p className="subtitulo">
                    Análise consolidada de {dadosBase.length} leituras · {totalAnomalias} anomalias detectadas
                </p>
            </div>

            {/* Cards de estatística por parâmetro */}
            <div className="grade grade-cartoes">
                {resumo.map((r, i) => (
                    <Revelar className="painel relatorio-card" key={r.chave} delay={i * 80}>
                        <h3 className="relatorio-card__titulo">{r.cfg.titulo}</h3>
                        <div className="relatorio-card__grade">
                            <div>
                                <span className="relatorio-card__rotulo">Mínimo</span>
                                <strong className="texto-mono">
                                    {r.min.toFixed(r.casas)} {r.cfg.unidade}
                                </strong>
                            </div>
                            <div>
                                <span className="relatorio-card__rotulo">Média</span>
                                <strong className="texto-mono">
                                    {r.med.toFixed(r.casas)} {r.cfg.unidade}
                                </strong>
                            </div>
                            <div>
                                <span className="relatorio-card__rotulo">Máximo</span>
                                <strong className="texto-mono">
                                    {r.max.toFixed(r.casas)} {r.cfg.unidade}
                                </strong>
                            </div>
                        </div>
                        <div className="relatorio-card__rodape">
                            <span
                                className={`badge badge--${r.anomalias > 0 ? 'alerta' : 'ok'}`}
                            >
                                {r.anomalias} anomalia(s)
                            </span>
                        </div>
                    </Revelar>
                ))}
            </div>

            {/* Gráfico de barras de anomalias */}
            <motion.section
                className="painel"
                style={{ marginTop: 'var(--esp-5)' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                aria-label="Anomalias por parâmetro"
            >
                <header className="painel-titulo">Anomalias por Parâmetro</header>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={dadosBarra} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                        <defs>
                            {dadosBarra.map((d, i) => (
                                <linearGradient key={i} id={`grad-bar-${i}`} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor={d.cor} stopOpacity={0.95} />
                                    <stop offset="100%" stopColor={d.cor} stopOpacity={0.35} />
                                </linearGradient>
                            ))}
                        </defs>
                        <CartesianGrid stroke="#2a3441" strokeDasharray="3 6" vertical={false} />
                        <XAxis dataKey="nome" stroke="#8a95a5" tick={{ fontSize: 12, fill: '#8a95a5' }} tickLine={false} />
                        <YAxis stroke="#8a95a5" tick={{ fontSize: 12, fill: '#8a95a5' }} tickLine={false} allowDecimals={false} />
                        <Tooltip
                            cursor={{ fill: 'rgba(0,212,255,0.06)' }}
                            contentStyle={{
                                background: '#1e2630',
                                border: '1px solid #2a3441',
                                borderRadius: 12,
                                color: '#f1f5f9'
                            }}
                        />
                        <Bar dataKey="anomalias" radius={[6, 6, 0, 0]} animationDuration={800} maxBarSize={90}>
                            {dadosBarra.map((d, i) => (
                                <Cell key={i} fill={`url(#grad-bar-${i})`} stroke={d.cor} strokeOpacity={0.6} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </motion.section>
        </>
    )
}
