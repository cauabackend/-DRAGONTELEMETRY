/* =====================================================================
   REGRAS DE NEGÓCIO — limiares (thresholds) e avaliação de status.
   Centralizado aqui para ser testável e evitar duplicação na UI.

   Limiares (enunciado):
   - CRÍTICO: temperatura > 80 °C
   - ALERTA:  pressão < 90 ou > 105 kPa
   - ALERTA:  velocidade < 7500 ou > 8000 km/h
   ===================================================================== */

export const STATUS = {
    OK: 'OK',
    ALERTA: 'ALERTA',
    CRITICO: 'CRITICO'
}

// Configuração declarativa de cada parâmetro monitorado.
export const PARAMETROS = {
    temperatura: {
        chave: 'temperature',
        titulo: 'Temperatura',
        unidade: '°C',
        icone: 'temperatura',
        critico: { max: 80 },
        alerta: {}
    },
    pressao: {
        chave: 'pressure',
        titulo: 'Pressão',
        unidade: 'kPa',
        icone: 'pressao',
        critico: {},
        alerta: { min: 90, max: 105 }
    },
    velocidade: {
        chave: 'velocity',
        titulo: 'Velocidade',
        unidade: 'km/h',
        icone: 'velocidade',
        critico: {},
        alerta: { min: 7500, max: 8000 }
    }
}

/**
 * Avalia o status de um valor para um parâmetro.
 * @param {string} parametro - 'temperatura' | 'pressao' | 'velocidade'
 * @param {number} valor
 * @returns {'OK' | 'ALERTA' | 'CRITICO'}
 */
export function avaliarStatus(parametro, valor) {
    const cfg = PARAMETROS[parametro]
    if (!cfg || typeof valor !== 'number' || Number.isNaN(valor)) return STATUS.OK

    const { critico = {}, alerta = {} } = cfg

    // Crítico tem prioridade sobre alerta
    if (critico.max != null && valor > critico.max) return STATUS.CRITICO
    if (critico.min != null && valor < critico.min) return STATUS.CRITICO

    if (alerta.max != null && valor > alerta.max) return STATUS.ALERTA
    if (alerta.min != null && valor < alerta.min) return STATUS.ALERTA

    return STATUS.OK
}

/**
 * Constrói a lista de anomalias (alertas) de uma leitura, ordenáveis depois.
 * @param {{id:number, timestamp:string, temperature:number, pressure:number, velocity:number}} leitura
 * @returns {Array<{id:string, parametro:string, titulo:string, valor:number, unidade:string, status:string, timestamp:string, mensagem:string}>}
 */
export function detectarAnomalias(leitura) {
    if (!leitura) return []

    const anomalias = []
    for (const [parametro, cfg] of Object.entries(PARAMETROS)) {
        const valor = leitura[cfg.chave]
        const status = avaliarStatus(parametro, valor)
        if (status === STATUS.OK) continue

        anomalias.push({
            id: `${leitura.id}-${parametro}`,
            parametro,
            titulo: cfg.titulo,
            valor,
            unidade: cfg.unidade,
            status,
            timestamp: leitura.timestamp,
            mensagem: montarMensagem(parametro, cfg, valor, status)
        })
    }
    return anomalias
}

function montarMensagem(parametro, cfg, valor, status) {
    const v = `${valor} ${cfg.unidade}`
    if (status === STATUS.CRITICO) {
        return `${cfg.titulo} crítica: ${v} ultrapassa o limite seguro de ${cfg.critico.max} ${cfg.unidade}.`
    }
    if (cfg.alerta.min != null && valor < cfg.alerta.min) {
        return `${cfg.titulo} abaixo do esperado: ${v} (mínimo ${cfg.alerta.min} ${cfg.unidade}).`
    }
    return `${cfg.titulo} acima do esperado: ${v} (máximo ${cfg.alerta.max} ${cfg.unidade}).`
}

// Pesos para ordenação por severidade (mais grave primeiro)
export const PESO_STATUS = {
    [STATUS.CRITICO]: 2,
    [STATUS.ALERTA]: 1,
    [STATUS.OK]: 0
}

/** Formata o horário (HH:MM:SS) a partir de um ISO timestamp. */
export function formatarHora(iso) {
    try {
        return new Date(iso).toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        })
    } catch {
        return '--:--:--'
    }
}
