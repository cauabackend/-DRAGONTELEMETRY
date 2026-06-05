/* =====================================================================
   ClusterInstrumentos — faixa horizontal de instrumentos para o dashboard.
   Reúne radar, medidor radial de velocidade, LEDs de sistema e indicador
   de fase. Usado no topo da página Dashboard (protagonismo dos instrumentos
   quando a navegação não é mais uma sidebar).
   Props: atual (leitura corrente), aoVivo
   ===================================================================== */

import RadarScope from './RadarScope'
import MedidorRadial from './MedidorRadial'
import { avaliarStatus, detectarAnomalias, STATUS } from '../../utils/avaliarStatus'
import './clusterInstrumentos.css'

function classeEstado(status) {
    return status === STATUS.CRITICO ? 'critico' : status === STATUS.ALERTA ? 'alerta' : 'ok'
}

function statusGeral(atual) {
    if (!atual) return STATUS.OK
    const anomalias = detectarAnomalias(atual)
    if (anomalias.some((a) => a.status === STATUS.CRITICO)) return STATUS.CRITICO
    if (anomalias.length > 0) return STATUS.ALERTA
    return STATUS.OK
}

function faseMissao(v) {
    if (v == null) return 'STANDBY'
    if (v < 7650) return 'ASCENSÃO'
    if (v < 7950) return 'EM ÓRBITA'
    return 'TRANSFERÊNCIA'
}

export default function ClusterInstrumentos({ atual, aoVivo }) {
    const v = atual?.velocity
    const t = atual?.temperature
    const p = atual?.pressure
    const alt = v ? Math.round((v - 7000) * 0.42 + 210) : null
    const status = statusGeral(atual)
    const vEstado = v != null ? classeEstado(avaliarStatus('velocidade', v)) : 'ok'

    const leds = [
        { cod: 'GUIDANCE', estado: classeEstado(status) },
        { cod: 'POWER', estado: 'ok' },
        { cod: 'COMMS', estado: aoVivo ? 'ok' : 'alerta' },
        { cod: 'THRUST', estado: aoVivo ? 'ok' : 'alerta' }
    ]

    const leituras = [
        { r: 'ALTITUDE', val: alt != null ? `${alt}` : '--', u: 'km' },
        { r: 'TEMP', val: t != null ? t.toFixed(1) : '--', u: '°C', e: t != null ? classeEstado(avaliarStatus('temperatura', t)) : 'ok' },
        { r: 'PRESSÃO', val: p != null ? p.toFixed(1) : '--', u: 'kPa', e: p != null ? classeEstado(avaliarStatus('pressao', p)) : 'ok' },
        { r: 'O₂', val: '98.4', u: '%' }
    ]

    return (
        <section className="cluster painel" aria-label="Instrumentos da missão">
            <div className="cluster__scopes">
                <RadarScope ativo={aoVivo} />
                <MedidorRadial valor={v ?? 7800} min={7000} max={8200} unidade="km/h" rotulo="VEL" estado={vEstado} casas={0} />
            </div>

            <div className="cluster__leituras">
                {leituras.map((l) => (
                    <div key={l.r} className={`cluster__leitura cluster__leitura--${l.e || 'ok'}`}>
                        <span className="cluster__leitura-rotulo">{l.r}</span>
                        <span className="cluster__leitura-valor texto-mono">
                            {l.val}
                            <span className="cluster__leitura-unidade">{l.u}</span>
                        </span>
                    </div>
                ))}
            </div>

            <div className="cluster__direita">
                <div className={`cluster__fase cluster__fase--${classeEstado(status)}`}>
                    <span className="cluster__fase-rotulo">FASE DA MISSÃO</span>
                    <span className="cluster__fase-valor">{faseMissao(v)}</span>
                </div>
                <div className="cluster__leds">
                    {leds.map((l) => (
                        <span key={l.cod} className={`cluster__led cluster__led--${l.estado}`}>
                            <span className="cluster__led-ponto" />
                            {l.cod}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    )
}
