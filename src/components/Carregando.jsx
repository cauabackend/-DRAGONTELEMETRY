/* =====================================================================
   Carregando — estados de carregamento (spinner e skeletons).
   Reserva espaço para evitar layout shift (UI/UX Pro Max).
   ===================================================================== */

// Spinner centralizado com rótulo acessível
export function Spinner({ rotulo = 'Carregando dados de telemetria…' }) {
    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 'var(--esp-4)',
                padding: 'var(--esp-7) 0'
            }}
            role="status"
            aria-live="polite"
        >
            <div className="spinner" />
            <span style={{ color: 'var(--texto-terciario)', fontSize: 'var(--texto-sm)' }}>
                {rotulo}
            </span>
        </div>
    )
}

// Skeleton de um cartão de dados
export function SkeletonCartao() {
    return (
        <div className="painel" aria-hidden="true" style={{ minHeight: 168 }}>
            <div className="skeleton" style={{ width: '40%', height: 16, marginBottom: 'var(--esp-4)' }} />
            <div className="skeleton" style={{ width: '70%', height: 40, marginBottom: 'var(--esp-3)' }} />
            <div className="skeleton" style={{ width: '50%', height: 14 }} />
        </div>
    )
}

// Grade de skeletons para os cartões
export function SkeletonCartoes({ quantidade = 3 }) {
    return (
        <div className="grade grade-cartoes" aria-hidden="true">
            {Array.from({ length: quantidade }).map((_, i) => (
                <SkeletonCartao key={i} />
            ))}
        </div>
    )
}

// Skeleton de bloco genérico (gráfico, painel)
export function SkeletonBloco({ altura = 320 }) {
    return <div className="skeleton" aria-hidden="true" style={{ width: '100%', height: altura }} />
}
