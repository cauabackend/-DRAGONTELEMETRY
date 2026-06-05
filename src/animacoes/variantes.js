/* =====================================================================
   VARIANTES FRAMER MOTION — centralizadas para reuso (DRY).
   Durações seguem a skill Motion & Framer:
   hover ~0.15s · tap ~0.1s · entrada de itens 0.3-0.5s · página 0.5s.
   Anima apenas opacity/transform => performático (GPU).
   ===================================================================== */

// Transição de página (usada com AnimatePresence). A direção muda por rota.
export const transicaoPagina = {
    inicial: { opacity: 0, y: 16 },
    animar: { opacity: 1, y: 0 },
    sair: { opacity: 0, y: -12 },
    transicao: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
}

// Variações de entrada por sentido (slide) — usadas conforme a rota
export const slideEsquerda = {
    inicial: { opacity: 0, x: 40 },
    animar: { opacity: 1, x: 0 },
    sair: { opacity: 0, x: -40 }
}

export const slideDireita = {
    inicial: { opacity: 0, x: -40 },
    animar: { opacity: 1, x: 0 },
    sair: { opacity: 0, x: 40 }
}

// Container que escalona (stagger) a entrada dos filhos
export const containerStagger = {
    inicial: {},
    animar: {
        transition: {
            staggerChildren: 0.08,
            delayChildren: 0.05
        }
    }
}

// Item filho que sobe e aparece
export const itemSobe = {
    inicial: { opacity: 0, y: 24 },
    animar: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
    }
}

// Alerta deslizando da lateral (entra) e desaparecendo (sai)
export const alertaSlide = {
    inicial: { opacity: 0, x: 60, scale: 0.96 },
    animar: {
        opacity: 1,
        x: 0,
        scale: 1,
        transition: { type: 'spring', stiffness: 320, damping: 26 }
    },
    sair: {
        opacity: 0,
        x: 80,
        transition: { duration: 0.25, ease: 'easeIn' }
    }
}

// Micro-interações de hover/tap reutilizáveis em cartões e botões
export const interacaoCartao = {
    hover: { scale: 1.025, transition: { duration: 0.15, ease: 'easeOut' } },
    tap: { scale: 0.98, transition: { duration: 0.1 } }
}

// "Bounce" para o cartão quando entra em estado crítico
export const pulsoCritico = {
    animar: {
        scale: [1, 1.06, 0.98, 1.02, 1],
        transition: { duration: 0.6, ease: 'easeInOut' }
    }
}
