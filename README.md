# 🚀 Dragon Telemetry Dashboard

Painel de **controle de missão** com **telemetria em tempo real** da cápsula **Dragon (SpaceX)** — desenvolvido para a **Global Solution 2026 — FIAP** (1º ano, Desenvolvimento Web).

Uma SPA **React 18** com estética de *mission control* futurista: cockpit com instrumentos ao vivo, fundo cósmico animado, abertura cinematográfica e dados de telemetria atualizando em tempo real.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?logo=framer&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-2-22B5BF)
![React Router](https://img.shields.io/badge/React_Router-6-CA4245?logo=reactrouter&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 🔗 Links

| | |
|---|---|
| 🌐 **Aplicação (deploy)** | _https://SEU-PROJETO.vercel.app_ ← _atualizar após o deploy_ |
| 💻 **Repositório GitHub** | _https://github.com/SEU-USUARIO/dragon-telemetry-dashboard_ ← _atualizar_ |

---

## 👥 Equipe

| Nome | RM |
|------|----|
| Cauã Pereira da Silva | RM568143 |
| Felipe Estevo Santos | RM567780 |
| Igor Grave Teixeira | RM567663 |
| Renan dos Reis Santos | RM568540 |

---

## 🖼️ Screenshots

| Dashboard |
|-----------|
| ![Dashboard — cockpit, instrumentos, cartões, gráfico e alertas](docs/dashboard.png) |

| Histórico | Relatórios |
|-----------|------------|
| ![Histórico de leituras com filtros](docs/historico.png) | ![Relatórios com estatísticas e gráfico de anomalias](docs/relatorios.png) |

---

## ✨ Funcionalidades

### Cockpit & navegação
- 🛰️ **Top bar de controle de missão** — código da missão `DRG-2 // GS-2026`, **relógio MET** (`T+HH:MM:SS`), selo de status global e um **ticker de telemetria rolando** (TEMP/PRES/VEL/ALT/O₂/SINAL/BAT/FASE) que pisca em vermelho no estado crítico.
- 🎛️ **Cluster de instrumentos** no Dashboard — **radar** com varredura, **medidor radial** de velocidade, leituras numéricas, **LEDs de sistema** (Guidance/Power/Comms/Thrust) e **indicador de fase da missão**.
- 🧭 **Navegação** com abas angulares e indicador ativo deslizante (`layoutId`), botões **LIVE/HOLD** (pausa o tempo real) e **↻ replay** da intro.

### Dados em tempo real
- 📊 **3 cartões** (Temperatura, Pressão, Velocidade) com **valor animado**, status (OK / Alerta / Crítico) e **bounce** ao entrar em crítico.
- 📈 **Gráfico ao vivo** (Recharts) — 3 séries com **áreas em gradiente**, eixo duplo, ponto ativo com glow, tooltip e legenda customizados.
- 🔔 **Painel de alertas** — anomalias deslizam da lateral, ordenadas por severidade/recência, com descarte individual e "limpar tudo".
- 🛰️ **Simulação de streaming** — novas leituras a cada 2 s com **reversão à média** (picos disparam alertas e depois se recuperam, evitando "spam" de um único tipo).

### Páginas
- 🗂️ **Histórico** — tabela de 60 leituras com **filtro por status** (Todas/Críticas/Alertas/Normais).
- 📑 **Relatórios** — estatísticas (mín/méd/máx) por parâmetro + **gráfico de barras** de anomalias.
- ⚙️ **Configurações** — interruptores animados, limiares e preferências.

### Experiência & qualidade
- 🌌 **Fundo cósmico** — campo de estrelas em canvas com **parallax no mouse**, meteoros, nebulosa e planeta em órbita.
- 🎬 **Abertura cinematográfica (~6 s)** — boot dos sistemas → comportas de airlock → contagem 3·2·1 → ignição (LIFTOFF) → warp → revelação do dashboard. Roda 1× por sessão (com botão de replay).
- 💥 **Transições de página** com **wipe diagonal** de tela inteira + **scroll-reveal** nos painéis.
- ♿ **Acessibilidade WCAG AA** — contraste ≥ 4.5:1, foco visível, ARIA/`aria-live`, navegação por teclado e suporte total a `prefers-reduced-motion`.
- 📱 **Responsivo** (mobile-first) e **scrollbar customizada** com a estética do cockpit.

---

## 🧰 Tecnologias

| Camada | Tecnologia |
|--------|-----------|
| Biblioteca UI | **React 18** (componentes funcionais + hooks) |
| Build/Dev | **Vite 5** (`npm start` = alias de `vite`) |
| Roteamento | **React Router DOM v6** |
| Animações | **Framer Motion 11** + canvas/CSS |
| Gráficos | **Recharts 2** |
| Estilo | **CSS** com design tokens (variáveis) |

---

## ⚡ Performance

- **Code-split por rota** (`React.lazy` + `Suspense`) — bundle inicial reduzido (Recharts isolado, carregado só onde há gráfico).
- **Canvas estelar** com cap de ~30 fps, `devicePixelRatio` limitado e pausa quando a aba perde foco.
- **Sem `backdrop-filter`** nos painéis (substituído por fundo semi-opaco + textura de grade) — evita re-desfoque por frame.
- Animações restritas a `transform`/`opacity` (aceleração por GPU).

---

## 🚀 Como executar

> Pré-requisito: **Node.js 18+** instalado.

```bash
# 1. Instalar as dependências
npm install

# 2. Rodar em desenvolvimento (abre em http://localhost:5180)
npm start

# 3. Gerar o build de produção (pasta dist/)
npm run build

# 4. Pré-visualizar o build localmente
npm run preview

# 5. (opcional) Verificar o lint
npm run lint
```

> ℹ️ `npm start` é um alias de `vite` (definido no `package.json`), mantendo o comando pedido no enunciado.

---

## ☁️ Deploy

### Vercel (recomendado)

1. Faça o push do projeto para um repositório no GitHub.
2. Em [vercel.com](https://vercel.com) → **Add New → Project** e importe o repositório.
3. A Vercel detecta o Vite automaticamente — **Build Command:** `npm run build` · **Output Directory:** `dist`.
4. Clique em **Deploy**. O arquivo [`vercel.json`](vercel.json) já traz o _rewrite_ de SPA para o React Router funcionar em qualquer rota (inclusive após refresh).

### Netlify (alternativa)
- Build: `npm run build` · Publish: `dist` · criar `public/_redirects` com `/*  /index.html  200`.

### GitHub Pages (alternativa)
- Requer `base` no `vite.config.js` (`/<nome-do-repo>/`) e uso de `HashRouter`.

---

## 📁 Estrutura do projeto

```
web-gs2/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
├── docs/                         # screenshots do README
└── src/
    ├── main.jsx                  # entrada + BrowserRouter
    ├── App.jsx                   # rotas (lazy) + intro + wipe de transição
    ├── animacoes/
    │   └── variantes.js          # variantes Framer Motion (DRY)
    ├── components/
    │   ├── CartaoDados.jsx        # cartão de parâmetro (valor animado)
    │   ├── GraficoLinha.jsx       # gráfico de áreas (Recharts)
    │   ├── PainelAlertas.jsx      # alertas com slide-in/out
    │   ├── Navegacao.jsx          # top bar + ticker + MET
    │   ├── TransicaoPagina.jsx    # wrapper de transição de rota
    │   ├── Revelar.jsx            # scroll-reveal (IntersectionObserver)
    │   ├── IntroIgnicao.jsx       # abertura cinematográfica
    │   ├── Carregando.jsx         # spinner + skeletons
    │   ├── Icone.jsx              # ícones SVG
    │   ├── cockpit/               # radar, medidor radial, cluster
    │   ├── espaco/                # fundo: starfield, nebulosa, planeta, HUD
    │   └── styles/                # CSS por componente
    ├── pages/                     # Dashboard, Historico, Relatorios, Configuracoes
    ├── hooks/
    │   ├── useTelemetria.js       # estado + simulação real-time
    │   └── useMET.js              # relógio Mission Elapsed Time
    ├── utils/
    │   └── avaliarStatus.js       # limiares e regras de status
    ├── data/
    │   └── telemetria.json        # 60 leituras (4 críticas)
    └── styles/                    # tema (tokens), global, animações, páginas
```

---

## 🎨 Design System

- **Cores semânticas** (tokens em `tema.css`): espaço `#0a1128`, fundo `#0f1419`, sucesso `#00ff88`, alerta `#ffaa00`, crítico `#ff3333`, acento `#00d4ff`. Contraste validado para **WCAG AA**.
- **Tipografia distintiva**: **Chakra Petch** (títulos/HUD), **Saira** (interface) e **IBM Plex Mono** (valores numéricos).
- **Espaçamento** em grade de **8px**; breakpoints 375 / 768 / 1024 / 1440.
- **Ícones SVG** consistentes (sem emojis em UI estrutural), foco visível e regiões `aria-live`.

---

## 📊 Dados e regras

A base [`src/data/telemetria.json`](src/data/telemetria.json) contém **60 leituras** (4 críticas). Limiares aplicados pela camada de regras ([`avaliarStatus.js`](src/utils/avaliarStatus.js)):

| Condição | Status |
|----------|--------|
| Temperatura > 80 °C | 🔴 Crítico |
| Pressão < 90 ou > 105 kPa | ⚠️ Alerta |
| Velocidade < 7500 ou > 8000 km/h | ⚠️ Alerta |

---

## 📄 Licença

Projeto acadêmico — FIAP Global Solution 2026. Distribuído sob licença MIT.
