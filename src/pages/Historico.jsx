/* =====================================================================
   Página Histórico
   - Tabela com todas as leituras base + filtro por status.
   - Linhas renderizadas como HTML puro (performático: sem animação por
     linha). A troca de filtro faz um fade leve via CSS no <tbody>.
   - Cada célula recebe cor conforme o status do parâmetro.
   ===================================================================== */

import { useState, useMemo } from 'react'
import dadosBase from '../data/telemetria.json'
import Revelar from '../components/Revelar'
import { avaliarStatus, STATUS, detectarAnomalias, formatarHora } from '../utils/avaliarStatus'

const FILTROS = [
    { id: 'todos', rotulo: 'Todas' },
    { id: STATUS.CRITICO, rotulo: 'Críticas' },
    { id: STATUS.ALERTA, rotulo: 'Alertas' },
    { id: STATUS.OK, rotulo: 'Normais' }
]

function classeCelula(parametro, valor) {
    const s = avaliarStatus(parametro, valor)
    if (s === STATUS.CRITICO) return 'celula--critico'
    if (s === STATUS.ALERTA) return 'celula--alerta'
    return ''
}

function piorStatus(leitura) {
    const anomalias = detectarAnomalias(leitura)
    if (anomalias.some((a) => a.status === STATUS.CRITICO)) return STATUS.CRITICO
    if (anomalias.length > 0) return STATUS.ALERTA
    return STATUS.OK
}

const ROTULO_STATUS = {
    [STATUS.CRITICO]: { classe: 'critico', texto: 'Crítico' },
    [STATUS.ALERTA]: { classe: 'alerta', texto: 'Alerta' },
    [STATUS.OK]: { classe: 'ok', texto: 'OK' }
}

export default function Historico() {
    const [filtro, setFiltro] = useState('todos')

    const linhas = useMemo(() => {
        const comStatus = dadosBase.map((l) => ({ ...l, status: piorStatus(l) }))
        if (filtro === 'todos') return comStatus
        return comStatus.filter((l) => l.status === filtro)
    }, [filtro])

    return (
        <>
            <div className="cabecalho-pagina">
                <h1>Histórico de Leituras</h1>
                <p className="subtitulo">
                    {dadosBase.length} registros de telemetria · {linhas.length} exibidos
                </p>
            </div>

            {/* Filtros */}
            <div className="filtros" role="group" aria-label="Filtrar por status">
                {FILTROS.map((f) => (
                    <button
                        key={f.id}
                        type="button"
                        className={`filtro-chip ${filtro === f.id ? 'filtro-chip--ativo' : ''}`}
                        onClick={() => setFiltro(f.id)}
                        aria-pressed={filtro === f.id}
                    >
                        {f.rotulo}
                    </button>
                ))}
            </div>

            <Revelar className="painel tabela-wrapper">
                <table className="tabela">
                    <thead>
                        <tr>
                            <th scope="col">#</th>
                            <th scope="col">Horário</th>
                            <th scope="col">Temperatura</th>
                            <th scope="col">Pressão</th>
                            <th scope="col">Velocidade</th>
                            <th scope="col">Status</th>
                        </tr>
                    </thead>
                    {/* key={filtro} re-monta o tbody => replay do fade no CSS */}
                    <tbody key={filtro} className="tabela__corpo">
                        {linhas.map((l) => {
                            const st = ROTULO_STATUS[l.status]
                            return (
                                <tr key={l.id}>
                                    <td className="texto-mono">{l.id}</td>
                                    <td className="texto-mono">{formatarHora(l.timestamp)}</td>
                                    <td className={`texto-mono ${classeCelula('temperatura', l.temperature)}`}>
                                        {l.temperature.toFixed(1)} °C
                                    </td>
                                    <td className={`texto-mono ${classeCelula('pressao', l.pressure)}`}>
                                        {l.pressure.toFixed(1)} kPa
                                    </td>
                                    <td className={`texto-mono ${classeCelula('velocidade', l.velocity)}`}>
                                        {l.velocity.toLocaleString('pt-BR')} km/h
                                    </td>
                                    <td>
                                        <span className={`badge badge--${st.classe}`}>{st.texto}</span>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>

                {linhas.length === 0 && (
                    <p style={{ textAlign: 'center', padding: 'var(--esp-6)', color: 'var(--texto-terciario)' }}>
                        Nenhuma leitura para este filtro.
                    </p>
                )}
            </Revelar>
        </>
    )
}
