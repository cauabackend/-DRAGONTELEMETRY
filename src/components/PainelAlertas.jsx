/* =====================================================================
   PainelAlertas (AlertsPanel)
   - Lista anomalias detectadas (crítico e alerta).
   - Framer Motion: alertas deslizam da lateral ao entrar e fazem fade
     ao serem descartados (AnimatePresence + layout).
   - Vermelho = CRÍTICO, amarelo = ALERTA.
   - Ordenado por severidade e, dentro dela, do mais recente.

   Props: anomalias, aoDescartar, aoLimpar
   ===================================================================== */

import { motion, AnimatePresence } from 'framer-motion'
import Icone from './Icone'
import { STATUS, PESO_STATUS, formatarHora } from '../utils/avaliarStatus'
import { alertaSlide } from '../animacoes/variantes'
import './styles/PainelAlertas.css'

export default function PainelAlertas({ anomalias = [], aoDescartar, aoLimpar }) {
    // Ordena por severidade (peso) e depois por timestamp mais recente
    const ordenadas = [...anomalias].sort((a, b) => {
        const dif = PESO_STATUS[b.status] - PESO_STATUS[a.status]
        if (dif !== 0) return dif
        return new Date(b.timestamp) - new Date(a.timestamp)
    })

    const total = ordenadas.length
    const criticos = ordenadas.filter((a) => a.status === STATUS.CRITICO).length

    return (
        <section className="painel painel-alertas" aria-label="Painel de alertas e anomalias">
            <header className="painel-alertas__cabecalho">
                <div className="painel-titulo" style={{ marginBottom: 0 }}>
                    <Icone nome="alerta" tamanho={20} />
                    Alertas
                    {total > 0 && (
                        <span className="painel-alertas__contador" aria-label={`${total} alertas ativos`}>
                            {total}
                        </span>
                    )}
                </div>
                {total > 0 && (
                    <button className="painel-alertas__limpar" onClick={aoLimpar} type="button">
                        Limpar tudo
                    </button>
                )}
            </header>

            {/* Região "ao vivo" para leitores de tela */}
            <p className="sr-only" aria-live="polite">
                {total === 0
                    ? 'Nenhum alerta ativo.'
                    : `${total} alertas ativos, sendo ${criticos} críticos.`}
            </p>

            <ul className="painel-alertas__lista">
                <AnimatePresence mode="popLayout" initial={false}>
                    {total === 0 ? (
                        <motion.li
                            key="vazio"
                            className="painel-alertas__vazio"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <Icone nome="ok" tamanho={28} />
                            <span>Todos os sistemas nominais</span>
                        </motion.li>
                    ) : (
                        ordenadas.map((a) => (
                            <motion.li
                                key={a.id}
                                layout
                                className={`alerta alerta--${a.status === STATUS.CRITICO ? 'critico' : 'alerta'}`}
                                variants={alertaSlide}
                                initial="inicial"
                                animate="animar"
                                exit="sair"
                            >
                                <span className="alerta__icone" aria-hidden="true">
                                    <Icone nome="alerta" tamanho={18} />
                                </span>
                                <div className="alerta__corpo">
                                    <div className="alerta__topo">
                                        <strong className="alerta__titulo">{a.titulo}</strong>
                                        <span className="alerta__hora texto-mono">
                                            {formatarHora(a.timestamp)}
                                        </span>
                                    </div>
                                    <p className="alerta__msg">{a.mensagem}</p>
                                </div>
                                <button
                                    className="alerta__fechar"
                                    onClick={() => aoDescartar(a.id)}
                                    type="button"
                                    aria-label={`Descartar alerta de ${a.titulo}`}
                                >
                                    <Icone nome="fechar" tamanho={16} />
                                </button>
                            </motion.li>
                        ))
                    )}
                </AnimatePresence>
            </ul>
        </section>
    )
}
