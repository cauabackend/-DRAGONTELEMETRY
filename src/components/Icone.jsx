/* =====================================================================
   Icone — biblioteca de ícones SVG inline (família consistente).
   UI/UX Pro Max: usar SVG, não emojis, em elementos estruturais.
   Os ícones herdam a cor via `currentColor` e são marcados como
   decorativos (aria-hidden) quando acompanham texto.
   ===================================================================== */

const caminhos = {
    temperatura: (
        <path d="M14 14.76V5a2 2 0 1 0-4 0v9.76a4 4 0 1 0 4 0z" />
    ),
    pressao: (
        <>
            <circle cx="12" cy="13" r="8" />
            <path d="M12 13l4-4" />
            <path d="M12 3v2M5 6l1 1M19 6l-1 1" />
        </>
    ),
    velocidade: (
        <>
            <path d="M12 14l4-4" />
            <path d="M3.3 17a9 9 0 1 1 17.4 0" />
            <circle cx="12" cy="14" r="1.5" />
        </>
    ),
    foguete: (
        <>
            <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
            <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
            <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        </>
    ),
    grafico: (
        <>
            <path d="M3 3v18h18" />
            <path d="M7 14l3-4 4 3 5-6" />
        </>
    ),
    alerta: (
        <>
            <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <path d="M12 9v4M12 17h.01" />
        </>
    ),
    ok: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M8.5 12.5l2.5 2.5 4.5-5" />
        </>
    ),
    relatorio: (
        <>
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6M8 13h8M8 17h8M8 9h2" />
        </>
    ),
    config: (
        <>
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </>
    ),
    menu: (
        <>
            <path d="M3 6h18M3 12h18M3 18h18" />
        </>
    ),
    fechar: (
        <path d="M18 6 6 18M6 6l12 12" />
    ),
    pausar: (
        <>
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
        </>
    ),
    play: (
        <path d="M5 3l14 9-14 9V3z" />
    )
}

export default function Icone({ nome, tamanho = 20, className = '', titulo }) {
    const conteudo = caminhos[nome] || null
    return (
        <svg
            className={className}
            width={tamanho}
            height={tamanho}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            role={titulo ? 'img' : undefined}
            aria-hidden={titulo ? undefined : true}
            aria-label={titulo}
        >
            {titulo && <title>{titulo}</title>}
            {conteudo}
        </svg>
    )
}
