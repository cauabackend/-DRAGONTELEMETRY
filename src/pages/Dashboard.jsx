/* =====================================================================
   Página Dashboard
   - Grade profissional: cluster de instrumentos + 3 cartões + gráfico +
     painel de alertas.
   - Entrada com scroll-reveal (componente Revelar) — robusta e leve.
   - Skeletons enquanto carrega; tratamento de erro.
   ===================================================================== */

import { useOutletContext } from 'react-router-dom'
import CartaoDados from '../components/CartaoDados'
import GraficoLinha from '../components/GraficoLinha'
import PainelAlertas from '../components/PainelAlertas'
import ClusterInstrumentos from '../components/cockpit/ClusterInstrumentos'
import Revelar from '../components/Revelar'
import { SkeletonCartoes, SkeletonBloco } from '../components/Carregando'
import { avaliarStatus, PARAMETROS, formatarHora } from '../utils/avaliarStatus'

export default function Dashboard() {
    const { atual, historico, anomalias, carregando, erro, aoVivo, descartarAlerta, limparAlertas } =
        useOutletContext()

    if (erro) {
        return (
            <div className="painel" role="alert" style={{ borderColor: 'var(--cor-critico)' }}>
                <h2>Falha ao carregar telemetria</h2>
                <p>{erro}</p>
            </div>
        )
    }

    return (
        <>
            <div className="cabecalho-pagina">
                <h1>Painel de Telemetria</h1>
                <p className="subtitulo">
                    Monitoramento em tempo real da cápsula Dragon ·{' '}
                    {atual ? `última leitura ${formatarHora(atual.timestamp)}` : 'carregando…'}{' '}
                    {aoVivo && <span className="badge badge--ok">● ao vivo</span>}
                </p>
            </div>

            {carregando || !atual ? (
                <>
                    <SkeletonCartoes quantidade={3} />
                    <div style={{ marginTop: 'var(--esp-5)' }}>
                        <SkeletonBloco altura={360} />
                    </div>
                </>
            ) : (
                <>
                    {/* Cluster de instrumentos (radar, gauge, LEDs, fase) */}
                    <Revelar style={{ marginBottom: 'var(--esp-5)' }}>
                        <ClusterInstrumentos atual={atual} aoVivo={aoVivo} />
                    </Revelar>

                    {/* Cartões */}
                    <div className="grade grade-cartoes">
                        {Object.entries(PARAMETROS).map(([chave, cfg], i) => {
                            const valor = atual[cfg.chave]
                            return (
                                <Revelar key={chave} delay={i * 90}>
                                    <CartaoDados
                                        parametro={chave}
                                        titulo={cfg.titulo}
                                        valor={valor}
                                        unidade={cfg.unidade}
                                        icone={cfg.icone}
                                        status={avaliarStatus(chave, valor)}
                                        casas={chave === 'velocidade' ? 0 : 1}
                                    />
                                </Revelar>
                            )
                        })}
                    </div>

                    {/* Gráfico + Alertas */}
                    <div className="grade grade-dashboard" style={{ marginTop: 'var(--esp-5)' }}>
                        <Revelar delay={120}>
                            <GraficoLinha dados={historico} />
                        </Revelar>
                        <Revelar delay={200}>
                            <PainelAlertas
                                anomalias={anomalias}
                                aoDescartar={descartarAlerta}
                                aoLimpar={limparAlertas}
                            />
                        </Revelar>
                    </div>
                </>
            )}
        </>
    )
}
