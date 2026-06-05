/* =====================================================================
   RadarScope — radar de missão com varredura e blips.
   Visual puro (CSS): anéis concêntricos, linha de varredura girando
   (conic-gradient) e blips que aparecem/desaparecem. Decorativo.
   Pausa a varredura quando `ativo` é falso (HOLD).
   ===================================================================== */

import './cockpit.css'

export default function RadarScope({ ativo = true }) {
    return (
        <div className={`radar ${ativo ? '' : 'radar--pausado'}`} aria-hidden="true">
            <span className="radar__anel radar__anel--1" />
            <span className="radar__anel radar__anel--2" />
            <span className="radar__cruz radar__cruz--h" />
            <span className="radar__cruz radar__cruz--v" />
            <span className="radar__varredura" />
            <span className="radar__blip radar__blip--1" />
            <span className="radar__blip radar__blip--2" />
            <span className="radar__blip radar__blip--3" />
            <span className="radar__centro" />
        </div>
    )
}
