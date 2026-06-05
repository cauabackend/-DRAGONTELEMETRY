/* =====================================================================
   App — composição raiz: fundo cinematográfico, intro, navegação
   (com 2 modos selecionáveis) e rotas animadas com code-split.
   - useTelemetria é a fonte única, compartilhada via Outlet context.
   - As páginas são carregadas sob demanda (React.lazy) para um bundle
     inicial menor (performance).
   - O modo de navegação ('topbar' | 'dock') fica salvo no localStorage.
   ===================================================================== */

import { useState, lazy, Suspense } from 'react'
import { Routes, Route, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Navegacao from './components/Navegacao'
import TransicaoPagina from './components/TransicaoPagina'
import FundoCinematico from './components/espaco/FundoCinematico'
import IntroIgnicao from './components/IntroIgnicao'
import { Spinner } from './components/Carregando'
import { useTelemetria } from './hooks/useTelemetria'
import './styles/paginas.css'

// Páginas carregadas sob demanda (code-split)
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Historico = lazy(() => import('./pages/Historico'))
const Relatorios = lazy(() => import('./pages/Relatorios'))
const Configuracoes = lazy(() => import('./pages/Configuracoes'))

const CHAVE_INTRO = 'dragon_intro_vista'

function Layout({ telemetria }) {
    return <Outlet context={telemetria} />
}

// Wipe diagonal de tela inteira a cada troca de rota (transição forte)
function TransicaoWipe() {
    const localizacao = useLocation()
    const semMovimento = useReducedMotion()
    if (semMovimento) return null
    return (
        <AnimatePresence initial={false}>
            <motion.div
                key={localizacao.pathname}
                className="transicao-wipe"
                aria-hidden="true"
                initial={{ x: '-135%', skewX: -14 }}
                animate={{ x: '135%', skewX: -14 }}
                transition={{ duration: 0.7, ease: [0.7, 0, 0.3, 1] }}
            />
        </AnimatePresence>
    )
}

function NaoEncontrada() {
    return (
        <div className="painel" style={{ textAlign: 'center' }}>
            <h1>404</h1>
            <p>Rota não encontrada. Verifique o endereço.</p>
        </div>
    )
}

export default function App() {
    const telemetria = useTelemetria({ intervaloMs: 2000, janela: 24 })
    const localizacao = useLocation()

    // Intro 1x por sessão
    const [mostrarIntro, setMostrarIntro] = useState(() => {
        try {
            return sessionStorage.getItem(CHAVE_INTRO) !== '1'
        } catch {
            return true
        }
    })
    const encerrarIntro = () => {
        try {
            sessionStorage.setItem(CHAVE_INTRO, '1')
        } catch { /* ignora */ }
        setMostrarIntro(false)
    }
    const reproduzirIntro = () => setMostrarIntro(true)

    return (
        <div className="app app--topbar">
            {/* Camadas de fundo */}
            <FundoCinematico />

            {/* Abertura */}
            <AnimatePresence>
                {mostrarIntro && <IntroIgnicao key="intro" aoConcluir={encerrarIntro} />}
            </AnimatePresence>

            {/* Navegação */}
            <Navegacao
                aoVivo={telemetria.aoVivo}
                alternarAoVivo={telemetria.alternarAoVivo}
                atual={telemetria.atual}
                aoReplayIntro={reproduzirIntro}
            />

            {/* Wipe de transição entre rotas */}
            <TransicaoWipe />

            <Suspense fallback={<main className="conteudo-principal"><div className="container"><Spinner /></div></main>}>
                <AnimatePresence mode="wait" initial={false}>
                    <Routes location={localizacao} key={localizacao.pathname}>
                        <Route element={<Layout telemetria={telemetria} />}>
                            <Route path="/" element={<TransicaoPagina variante="fade"><Dashboard /></TransicaoPagina>} />
                            <Route path="/historico" element={<TransicaoPagina variante="slide-esquerda"><Historico /></TransicaoPagina>} />
                            <Route path="/relatorios" element={<TransicaoPagina variante="fade"><Relatorios /></TransicaoPagina>} />
                            <Route path="/configuracoes" element={<TransicaoPagina variante="slide-direita"><Configuracoes /></TransicaoPagina>} />
                            <Route path="*" element={<TransicaoPagina variante="fade"><NaoEncontrada /></TransicaoPagina>} />
                        </Route>
                    </Routes>
                </AnimatePresence>
            </Suspense>
        </div>
    )
}
