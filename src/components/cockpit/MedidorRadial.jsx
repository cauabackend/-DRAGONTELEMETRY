/* =====================================================================
   MedidorRadial — gauge circular (270°) estilo velocímetro de nave.
   Anel de valor preenche proporcionalmente; transição suave ao mudar.
   Props: valor, min, max, unidade, rotulo, estado ('ok'|'alerta'|'critico')
   ===================================================================== */

const R = 42
const CIRC = 2 * Math.PI * R
const FRACAO_ARCO = 0.75 // 270° (lacuna na base)

const COR = {
    ok: '#00d4ff',
    alerta: '#ffaa00',
    critico: '#ff3333'
}

export default function MedidorRadial({
    valor = 0,
    min = 0,
    max = 100,
    unidade = '',
    rotulo = '',
    estado = 'ok',
    casas = 0
}) {
    const fracao = Math.max(0, Math.min(1, (valor - min) / (max - min || 1)))
    const comprimentoTrilho = CIRC * FRACAO_ARCO
    const comprimentoValor = comprimentoTrilho * fracao
    const cor = COR[estado] || COR.ok

    return (
        <div className="medidor" role="img" aria-label={`${rotulo}: ${valor} ${unidade}`}>
            <svg viewBox="0 0 100 100" className="medidor__svg">
                {/* Trilho de fundo (270°, lacuna embaixo) */}
                <circle
                    cx="50"
                    cy="50"
                    r={R}
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={`${comprimentoTrilho} ${CIRC}`}
                    transform="rotate(135 50 50)"
                />
                {/* Arco de valor */}
                <circle
                    cx="50"
                    cy="50"
                    r={R}
                    fill="none"
                    stroke={cor}
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={`${comprimentoValor} ${CIRC}`}
                    transform="rotate(135 50 50)"
                    className="medidor__arco"
                    style={{ filter: `drop-shadow(0 0 6px ${cor})` }}
                />
            </svg>
            <div className="medidor__centro">
                <span className="medidor__valor texto-mono" style={{ color: cor }}>
                    {Number(valor).toLocaleString('pt-BR', {
                        minimumFractionDigits: casas,
                        maximumFractionDigits: casas
                    })}
                </span>
                <span className="medidor__unidade">{unidade}</span>
                <span className="medidor__rotulo">{rotulo}</span>
            </div>
        </div>
    )
}
