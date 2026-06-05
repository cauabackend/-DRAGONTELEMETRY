/* =====================================================================
   GraficoLinha (LineChart)
   - Histórico com 3 séries: temperatura, pressão e velocidade.
   - Velocidade usa eixo Y secundário (escala muito maior).
   - Áreas com preenchimento em gradiente + linhas nítidas; ponto ativo
     com glow. Tooltip e legenda customizados, responsivo.

   Props: dados (array de leituras)
   ===================================================================== */

import { motion, useReducedMotion } from 'framer-motion'
import {
    ResponsiveContainer,
    ComposedChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend
} from 'recharts'
import Icone from './Icone'
import { formatarHora } from '../utils/avaliarStatus'
import './styles/GraficoLinha.css'

const SERIES = [
    { chave: 'temperature', nome: 'Temperatura (°C)', cor: '#ff7a59', eixo: 'esq' },
    { chave: 'pressure', nome: 'Pressão (kPa)', cor: '#00d4ff', eixo: 'esq' },
    { chave: 'velocity', nome: 'Velocidade (km/h)', cor: '#00ff88', eixo: 'dir' }
]

function TooltipCustom({ active, payload, label }) {
    if (!active || !payload || payload.length === 0) return null
    return (
        <div className="grafico__tooltip" role="tooltip">
            <p className="grafico__tooltip-hora texto-mono">{label}</p>
            {payload.map((item) => (
                <p key={item.dataKey} className="grafico__tooltip-linha">
                    <span className="grafico__tooltip-cor" style={{ background: item.color }} />
                    <span className="grafico__tooltip-nome">{item.name}</span>
                    <strong className="texto-mono">{item.value}</strong>
                </p>
            ))}
        </div>
    )
}

export default function GraficoLinha({ dados = [] }) {
    const semMovimento = useReducedMotion()
    const serie = dados.map((d) => ({ ...d, hora: formatarHora(d.timestamp) }))

    return (
        <motion.section
            className="painel grafico"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Gráfico histórico de telemetria"
        >
            <header className="painel-titulo">
                <Icone nome="grafico" tamanho={20} />
                Telemetria — Histórico em Tempo Real
            </header>

            <div className="grafico__area">
                <ResponsiveContainer width="100%" height={340}>
                    <ComposedChart data={serie} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
                        <defs>
                            {SERIES.map((s) => (
                                <linearGradient key={s.chave} id={`grad-${s.chave}`} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor={s.cor} stopOpacity={0.32} />
                                    <stop offset="100%" stopColor={s.cor} stopOpacity={0} />
                                </linearGradient>
                            ))}
                        </defs>

                        <CartesianGrid stroke="#2a3441" strokeDasharray="3 6" vertical={false} />
                        <XAxis
                            dataKey="hora"
                            stroke="#8a95a5"
                            tick={{ fontSize: 11, fill: '#8a95a5' }}
                            tickLine={false}
                            minTickGap={24}
                        />
                        <YAxis
                            yAxisId="esq"
                            stroke="#8a95a5"
                            tick={{ fontSize: 11, fill: '#8a95a5' }}
                            tickLine={false}
                            width={44}
                        />
                        <YAxis
                            yAxisId="dir"
                            orientation="right"
                            stroke="#8a95a5"
                            tick={{ fontSize: 11, fill: '#8a95a5' }}
                            tickLine={false}
                            width={52}
                            domain={['dataMin - 100', 'dataMax + 100']}
                        />
                        <Tooltip content={<TooltipCustom />} />
                        <Legend wrapperStyle={{ fontSize: 13, paddingTop: 12 }} iconType="plainline" />

                        {SERIES.map((s) => (
                            <Area
                                key={s.chave}
                                yAxisId={s.eixo}
                                type="monotone"
                                dataKey={s.chave}
                                name={s.nome}
                                stroke={s.cor}
                                strokeWidth={2.5}
                                fill={`url(#grad-${s.chave})`}
                                fillOpacity={1}
                                dot={false}
                                activeDot={{
                                    r: 5,
                                    strokeWidth: 2,
                                    stroke: '#0a0f1e',
                                    fill: s.cor,
                                    style: { filter: `drop-shadow(0 0 6px ${s.cor})` }
                                }}
                                isAnimationActive={!semMovimento}
                                animationDuration={650}
                                animationEasing="ease-out"
                            />
                        ))}
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </motion.section>
    )
}
