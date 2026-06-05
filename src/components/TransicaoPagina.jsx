/* =====================================================================
   TransicaoPagina — transição cinematográfica entre rotas.
   - Entrada/saída com fade + leve deslocamento (direção por rota).
   - Uma "linha de scan" de HUD varre a tela na entrada (transform/opacity,
     barato e fluido).
   Usado com AnimatePresence em App.jsx.
   ===================================================================== */

import { motion } from 'framer-motion'
import { transicaoPagina, slideEsquerda, slideDireita } from '../animacoes/variantes'

const VARIANTES = {
    fade: transicaoPagina,
    'slide-esquerda': { ...transicaoPagina, ...slideEsquerda },
    'slide-direita': { ...transicaoPagina, ...slideDireita }
}

export default function TransicaoPagina({ variante = 'fade', children }) {
    const v = VARIANTES[variante] || VARIANTES.fade

    return (
        <motion.main
            className="conteudo-principal"
            initial={v.inicial}
            animate={v.animar}
            exit={v.sair}
            transition={transicaoPagina.transicao}
        >
            <div className="container">{children}</div>
        </motion.main>
    )
}
