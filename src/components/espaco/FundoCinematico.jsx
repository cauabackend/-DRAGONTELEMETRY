/* =====================================================================
   FundoCinematico — camada fixa atrás de todo o conteúdo, compondo:
   nebulosa (aurora) + campo estelar (canvas) + planeta em órbita + HUD.
   Fica em position: fixed, atrás do app (z-index negativo via CSS).
   ===================================================================== */

import Nebulosa from './Nebulosa'
import CenaEspacial from './CenaEspacial'
import PlanetaOrbita from './PlanetaOrbita'
import OverlayHUD from './OverlayHUD'
import './espaco.css'

export default function FundoCinematico() {
    return (
        <div className="fundo-cinematico" aria-hidden="true">
            <div className="fundo-cinematico__base" />
            <Nebulosa />
            <CenaEspacial densidade={1} />
            <PlanetaOrbita />
            <OverlayHUD />
        </div>
    )
}
