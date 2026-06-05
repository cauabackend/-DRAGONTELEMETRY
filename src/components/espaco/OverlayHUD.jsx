/* =====================================================================
   OverlayHUD — camada de "cockpit": cantos de mira, scanlines, grade e
   vignette. Puramente decorativo (pointer-events: none) e acessível
   (aria-hidden). Dá a sensação de painel de controle de missão.
   ===================================================================== */

export default function OverlayHUD() {
    return (
        <div className="hud" aria-hidden="true">
            <div className="hud__grade" />
            <div className="hud__scanlines" />
            <div className="hud__vignette" />
        </div>
    )
}
