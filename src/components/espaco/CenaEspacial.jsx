/* =====================================================================
   CenaEspacial — campo de estrelas cinematográfico em <canvas>.
   - 3 camadas de profundidade (parallax): estrelas distantes/médias/próximas.
   - Twinkle (cintilação) suave por estrela.
   - Parallax reativo ao mouse (camadas deslocam conforme a profundidade).
   - Meteoros (estrelas cadentes) surgindo em intervalos aleatórios.
   - UM ÚNICO loop requestAnimationFrame desenha tudo (performance).

   Guarda-corpos (DevOps/QA):
   - devicePixelRatio limitado a 2; contagem de estrelas escala pela área.
   - Pausa quando a aba perde foco (document.hidden).
   - prefers-reduced-motion => desenha campo estático uma vez (sem loop).
   ===================================================================== */

import { useRef, useEffect } from 'react'
import { useReducedMotion } from 'framer-motion'

// Paleta de tons estelares (leve variação de cor para riqueza)
const CORES_ESTRELA = ['#ffffff', '#cfe8ff', '#bcd2ff', '#fff3d6', '#d6c8ff']

export default function CenaEspacial({ densidade = 1 }) {
    const canvasRef = useRef(null)
    const semMovimento = useReducedMotion()

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')

        let largura = 0
        let altura = 0
        let dpr = Math.min(window.devicePixelRatio || 1, 1.5)
        let estrelas = []
        let meteoros = []
        let animId = null
        let proximoMeteoro = 0
        let tempo = 0

        // Alvo e posição suavizada do parallax (mouse)
        const mouse = { x: 0, y: 0, alvoX: 0, alvoY: 0 }

        function criarEstrelas() {
            const area = largura * altura
            // Densidade calibrada para 60fps (otimização equilibrada)
            const qtd = Math.min(380, Math.floor((area / 14000) * densidade))
            estrelas = Array.from({ length: qtd }, () => {
                const z = Math.random() // profundidade 0 (longe) .. 1 (perto)
                return {
                    x: Math.random() * largura,
                    y: Math.random() * altura,
                    z,
                    raio: z * 1.6 + 0.3,
                    cor: CORES_ESTRELA[(Math.random() * CORES_ESTRELA.length) | 0],
                    alfaBase: 0.35 + z * 0.5,
                    velTwinkle: 0.5 + Math.random() * 1.5,
                    fase: Math.random() * Math.PI * 2
                }
            })
        }

        function redimensionar() {
            largura = canvas.clientWidth
            altura = canvas.clientHeight
            dpr = Math.min(window.devicePixelRatio || 1, 1.5)
            canvas.width = Math.floor(largura * dpr)
            canvas.height = Math.floor(altura * dpr)
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
            criarEstrelas()
        }

        function lancarMeteoro() {
            // Surge fora da tela (topo/direita) e cruza na diagonal
            const ladoDireito = Math.random() > 0.4
            const x = ladoDireito ? largura + 40 : Math.random() * largura
            const y = ladoDireito ? Math.random() * altura * 0.5 : -40
            const velocidade = 7 + Math.random() * 6
            const angulo = (Math.PI * 3) / 4 // diagonal para baixo-esquerda
            meteoros.push({
                x,
                y,
                vx: -Math.cos(angulo - 0.4) * velocidade,
                vy: Math.sin(angulo - 0.4) * velocidade,
                comprimento: 120 + Math.random() * 160,
                vida: 1
            })
        }

        function desenhar(dt) {
            ctx.clearRect(0, 0, largura, altura)

            // Suaviza o parallax em direção ao alvo do mouse
            mouse.x += (mouse.alvoX - mouse.x) * 0.06
            mouse.y += (mouse.alvoY - mouse.y) * 0.06

            // ---- Estrelas ----
            for (const e of estrelas) {
                const desX = mouse.x * e.z * 26
                const desY = mouse.y * e.z * 26
                const cintilar = 0.55 + 0.45 * Math.sin(tempo * e.velTwinkle + e.fase)
                ctx.globalAlpha = e.alfaBase * cintilar
                ctx.beginPath()
                ctx.arc(e.x + desX, e.y + desY, e.raio, 0, Math.PI * 2)
                ctx.fillStyle = e.cor
                ctx.fill()
            }
            ctx.globalAlpha = 1

            // ---- Meteoros ----
            for (let i = meteoros.length - 1; i >= 0; i--) {
                const m = meteoros[i]
                m.x += m.vx
                m.y += m.vy
                m.vida -= 0.004

                const caudaX = m.x - m.vx * (m.comprimento / 8)
                const caudaY = m.y - m.vy * (m.comprimento / 8)
                const grad = ctx.createLinearGradient(m.x, m.y, caudaX, caudaY)
                grad.addColorStop(0, `rgba(255,255,255,${Math.max(0, m.vida)})`)
                grad.addColorStop(0.3, `rgba(0,212,255,${Math.max(0, m.vida * 0.7)})`)
                grad.addColorStop(1, 'rgba(0,212,255,0)')
                ctx.strokeStyle = grad
                ctx.lineWidth = 2
                ctx.lineCap = 'round'
                ctx.beginPath()
                ctx.moveTo(m.x, m.y)
                ctx.lineTo(caudaX, caudaY)
                ctx.stroke()

                // Cabeça brilhante
                ctx.globalAlpha = Math.max(0, m.vida)
                ctx.beginPath()
                ctx.arc(m.x, m.y, 1.8, 0, Math.PI * 2)
                ctx.fillStyle = '#ffffff'
                ctx.shadowBlur = 12
                ctx.shadowColor = '#00d4ff'
                ctx.fill()
                ctx.shadowBlur = 0
                ctx.globalAlpha = 1

                if (m.vida <= 0 || m.x < -200 || m.y > altura + 200) {
                    meteoros.splice(i, 1)
                }
            }

            // Agenda novo meteoro
            proximoMeteoro -= dt
            if (proximoMeteoro <= 0) {
                lancarMeteoro()
                proximoMeteoro = 2.5 + Math.random() * 4.5 // segundos
            }
        }

        // Cap de ~30fps (metade do trabalho do background, sem perda visível)
        const INTERVALO_FRAME = 1000 / 30
        let ultimoDraw = performance.now()
        function loop(agora) {
            animId = requestAnimationFrame(loop)
            const delta = agora - ultimoDraw
            if (delta < INTERVALO_FRAME) return
            ultimoDraw = agora
            const dt = Math.min(delta / 1000, 0.05)
            tempo += dt
            desenhar(dt)
        }

        function aoMover(ev) {
            // Normaliza para -1..1 em torno do centro
            mouse.alvoX = (ev.clientX / window.innerWidth - 0.5) * 2
            mouse.alvoY = (ev.clientY / window.innerHeight - 0.5) * 2
        }

        function aoVisibilidade() {
            if (document.hidden) {
                cancelAnimationFrame(animId)
                animId = null
            } else if (!animId && !semMovimento) {
                ultimoDraw = performance.now()
                animId = requestAnimationFrame(loop)
            }
        }

        // Inicialização
        redimensionar()
        window.addEventListener('resize', redimensionar)
        document.addEventListener('visibilitychange', aoVisibilidade)

        if (semMovimento) {
            // Acessibilidade: campo estático, sem loop nem meteoros
            desenhar(0)
        } else {
            window.addEventListener('pointermove', aoMover)
            animId = requestAnimationFrame(loop)
        }

        return () => {
            cancelAnimationFrame(animId)
            window.removeEventListener('resize', redimensionar)
            window.removeEventListener('pointermove', aoMover)
            document.removeEventListener('visibilitychange', aoVisibilidade)
        }
    }, [densidade, semMovimento])

    return <canvas ref={canvasRef} className="cena-espacial" aria-hidden="true" />
}
