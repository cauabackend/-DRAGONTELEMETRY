/* =====================================================================
   Nebulosa — blobs de aurora cósmica que derivam lentamente ao fundo.
   CSS puro (transform/opacity => GPU). Cria a atmosfera de espaço profundo.
   ===================================================================== */

export default function Nebulosa() {
    return (
        <div className="nebulosa" aria-hidden="true">
            <span className="nebulosa__blob nebulosa__blob--1" />
            <span className="nebulosa__blob nebulosa__blob--2" />
            <span className="nebulosa__blob nebulosa__blob--3" />
        </div>
    )
}
