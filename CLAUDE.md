# CLAUDE.md — Marketplace **Comprei**

> Este arquivo é carregado automaticamente em todo chat. Ele segura o contexto do projeto
> para que qualquer conversa continue do mesmo ponto, sem perder o fio da meada.

## 1. O que é o projeto
**Comprei** é um **marketplace agregador estático** de ofertas da plataforma **Logzz**
(produtos físicos · pagamento na entrega · entrega em 24h). O dono é **afiliado** da Logzz e,
com um sócio, roda **tráfego pago para o marketplace** (em vez de uma página por produto).

- **Tagline:** "Comprou, resolveu."
- **Modelo:** o checkout real acontece na **Logzz** — cada oferta tem um link próprio
  (`https://entrega.logzz.com.br/pay/...`) e **não existe pagamento unificado** (1 produto por checkout).
  Cada card abre um **modal** com as ofertas (botão **"Comprar"** por oferta). Há também uma **Sacola**
  (carrinho, ícone no header + aba no menu mobile) que coleta ofertas e, ao "Comprar", abre o checkout
  da Logzz **item por item** (não soma pagamentos). A conversão acontece lá — nós agregamos e direcionamos.
- **No ar:** https://mktplace-comprei.vercel.app
- **Repositório:** github.com/Djonathan-DA/mktplace-comprei (remote `origin`, branch `main`)
- **Idioma de trabalho:** sempre **Português (Brasil)**, com acentuação correta.

## 2. Stack e regras invioláveis
- **HTML5 + Tailwind (via CDN) + CSS puro + Vanilla JS (ES6+).** NADA de Next/React/Vue.
- **SEM build step.** Tem que rodar abrindo `index.html` e fazer **deploy estático** direto.
  Nunca introduzir `npm run build`, bundlers ou dependências de runtime.
- Tailwind é configurado **inline** no `<head>` (`tailwind.config`). Fonte **Poppins** (Google Fonts).
  Ícones **Phosphor** (CDN).
- Rodar local: `python3 -m http.server 8123` e abrir `http://127.0.0.1:8123`.

## 3. Design System (fiel ao manual da marca)
| Token | Valor | Uso |
|---|---|---|
| `primary` | `#DFFF00` | lima neon — CTAs, badges, preço, ícones ativos, logo |
| `background` | `#0D0D0D` | fundo do body |
| `surface` | `#1A1A1A` | header, cards, modal |
| texto | `#FFFFFF` / `#A1A1AA` | títulos / secundário (zinc-400) |

Fonte **Poppins**. Estética: **Dark Mode Premium** (padrão), mobile-first, fundo animado "respirante".
**Nunca** alterar as cores da marca, distorcer a logo ou aplicar sobre baixo contraste.

**Tema claro/escuro:** o usuário escolhe (botão **sol/lua** no header); persiste em `localStorage`
(`comprei:tema`) e respeita `prefers-color-scheme` na 1ª visita (script anti-flash no `<head>` seta
`data-theme` antes do paint). As cores de tema são **variáveis CSS em canais RGB**
(`--background/--surface/--text/--muted/--line`) mapeadas nos tokens Tailwind via
`rgb(var(--x) / <alpha-value>)`. A **lima `#DFFF00` é fixa** nos preenchimentos/CTAs (vira oliva escura
só como **texto** no tema claro, para ter contraste no branco). A logo tem 2 versões trocadas por CSS:
`assets/logo-header.png` (escura, branco+lima, `mix-blend lighten`) e `assets/logo-header-light.png`
(clara, texto escuro+lima, fundo transparente).

## 4. Estrutura de arquivos
```
index.html              layout (header c/ busca+tema+sacola, banner, filtros, #product-grid, #modal-root, #cart-root, bottom-nav)
css/styles.css          tema claro/escuro (vars RGB), banner por tema/dispositivo, fundo respirante, modal/sacola, pills, cards
js/data.js              const PRODUCTS[] (25 produtos / 126 ofertas) + CATEGORIES[] (expõe em window.*)
js/app.js               render, filtros, busca, favoritos, SACOLA (carrinho), modal, tema, escape XSS + safeUrl, --header-h dinâmico
assets/logo-header.png · logo-header-light.png   logo escura (tema dark) e clara (tema light), trocadas por CSS
assets/icon.png · favicon.png   ícone da loja c/ quinas transparentes (favicon/PWA/Apple)
assets/banner-{desktop,mobile}-{dark,light}.jpg  banner do hero — 4 variantes (tema × dispositivo) via CSS background
assets/products/<slug>.jpg   fotos dos produtos (slug = campo `slug` do produto em data.js)
manifest.webmanifest    PWA
vercel.json             cache + headers de SEGURANÇA (CSP, HSTS, X-Frame-Options, COOP, Permissions-Policy)
```
**Chaves de `localStorage`:** `comprei:favoritos` · `comprei:sacola` · `comprei:tema`.

### Modelo de dados (`js/data.js`)
```js
{ id, slug, name, category: 'feminino'|'masculino'|'utilitario', desc,
  offers: [{ label, price /*número*/, url /*link Logzz real*/ }] }
```
- Card mostra **"a partir de"** = menor preço. Modal ordena ofertas **ascendente** e marca a mais barata como **"Melhor preço"**.
- Formatação de preço é feita em runtime (`Intl.NumberFormat` em `app.js`) — em `data.js` o preço é **número**.

## 5. Imagens (estado atual)
21 fotos reais extraídas das páginas Logzz (via `og:image` + `curl` + `sips`). **4 produtos não têm
foto cadastrada na Logzz** → usam **placeholder SVG brandado** gerado em `app.js`:
`depilador-5em1`, `clareador-manchas`, `vigor-black`, `gel-volumetrao`.
Para trocar/adicionar foto: coloque o arquivo em `assets/products/<slug>.jpg` (o fallback some sozinho).

**Banner do hero:** 4 variantes em `assets/banner-{desktop,mobile}-{dark,light}.jpg` — escolhidas por
**tema** (`html[data-theme]`) × **dispositivo** (media `768px`) via `background-image` no `.banner-hero`
(só a variante em uso é baixada). Desktop **2:1** (1774×887), mobile **retrato** (864×1821). Para trocar,
substitua o arquivo mantendo a proporção (o `aspect-ratio` está fixo no CSS).
**Ícone/logo:** `icon.png`/`favicon.png` têm fundo transparente (geradas com **Pillow**, não `sips`, que
não faz transparência). Ferramentas de imagem disponíveis na máquina: `sips` e **Pillow** (sem ImageMagick).

## 6. Deploy
- Deploy é **estático** via Vercel CLI: `npx vercel@latest deploy --prod --yes` (conta `djonathanlima1032-9179`).
- **Cache (importante):** `css/js` usam `Cache-Control: max-age=0, must-revalidate` (revalidam sempre → não
  ficam presos a versão antiga no celular) e os links têm `?v=N` (cache-busting). `assets/**` são `immutable`
  (1 ano) — por isso troque ícone/banner versionando a URL (`?v=N`) ou o nome do arquivo. Sintoma de cache
  velho: 2 logos / cores quebradas / banner sumido no mobile → suba o `?v=`.
- ⚠️ O cache do npm (`~/.npm`) tem arquivos root-owned (EACCES). Rodar `npx` com cache alternativo:
  `export npm_config_cache=$CLAUDE_JOB_DIR/tmp/npmcache` (ou qualquer dir gravável).
- `git push origin main` pode ser **bloqueado** pelo classificador (push em branch padrão). Se precisar,
  peça ao usuário rodar `!git push -u origin main` no chat.

## 7. Convenções
- Commits **granulares**, mensagens em PT-BR (`feat:`, `fix:`, `chore:`).
- Commitar/dar push **somente quando o usuário pedir** (commits do trabalho corrente são esperados; push em `main` exige ok dele).
- Antes de finalizar uma mudança em JS: `node --check js/app.js` e `node --check js/data.js`.
- Validar `data.js` (sem URLs duplicadas/ inválidas, preços numéricos) quando mexer em produtos/ofertas.
- Arquivos temporários em `$CLAUDE_JOB_DIR/tmp`, nunca em `/tmp`.

---

## 8. A EQUIPE (subagents) e a hierarquia
Os agentes ficam em `.claude/agents/`. **Quem manda e integra é o Maestro (a sessão principal de chat
com você)** — os subagents são especialistas que o Maestro aciona sob demanda. Cada subagent roda em
**contexto isolado** (não polui o chat principal → **economia de tokens**) e tem **ferramentas mínimas**
(least privilege → segurança + velocidade).

| Papel | Agente | Função | Edita arquivos? |
|---|---|---|---|
| 🧠 Manda/Integra | **Maestro** (sessão principal) | Recebe seu pedido, decompõe, despacha, junta os resultados e fala com você | — |
| 🗺️ Supervisiona/Planeja | `arquiteto` | Quebra pedidos multi-parte em tarefas **sem sobreposição**, define dono e ordem | ❌ (read-only) |
| 🗃️ Executa dados | `curador-dados` | `js/data.js`, ofertas, links Logzz, extração de imagens | ✅ data.js + assets/products |
| 🎨 Executa front | `dev-frontend` | `index.html`, `css/styles.css`, `js/app.js`, UI/UX, responsivo | ✅ html/css/js (lógica/UI) |
| 🛡️ Guarda a marca | `guardiao-marca` | Confere cores/fonte/logo/contraste vs. design system | ❌ (review-only) |
| 🔍 Revisa/Testa | `revisor-qa` | `git diff`, `node --check`, valida data.js, testa via curl/local | ❌ (review-only) |
| 🚀 Publica | `deploy-ops` | Deploy Vercel + operações git | ❌ código (só vercel.json/git) |

### Mapa de propriedade de arquivos (anti-atropelo)
Cada arquivo tem **um único dono de escrita**. O Maestro nunca manda dois agentes escreverem no mesmo arquivo ao mesmo tempo.
- `js/data.js`, `assets/products/**` → **curador-dados**
- `index.html`, `css/styles.css`, `js/app.js`, `manifest.webmanifest` → **dev-frontend**
- `vercel.json`, git, deploy → **deploy-ops**
- `arquiteto`, `guardiao-marca`, `revisor-qa` → **somente leem** (nunca editam).

### Protocolo de orquestração (como o Maestro conduz)
1. **Pedido simples / 1 arquivo** → o Maestro resolve direto ou aciona **1** executor. Não monta time à toa (isso gasta tokens).
2. **Pedido com várias partes** → aciona o `arquiteto` para devolver um **plano de divisão** (tarefas, donos, ordem, dependências).
3. **Execução** → despacha cada tarefa ao seu dono. Tarefas com **donos diferentes e arquivos diferentes** podem ir **em paralelo**; tarefas no mesmo arquivo vão **em sequência**.
4. **Revisão** → `revisor-qa` (correção/testes) e, se mexeu em visual/marca, `guardiao-marca`. Ambos **read-only**.
5. **Publicação** → só depois do aval da revisão, o `deploy-ops` faz deploy.
6. **Comunicação** → os subagents **não conversam sozinhos entre si**; quem coordena e repassa resultados é o Maestro. O "alinhamento" vem de: este mapa de propriedade + o plano do `arquiteto` + resumos objetivos que cada agente devolve.

> Para trabalhos pesados e paralelos com verificação automática, o usuário pode pedir explicitamente
> **"use um workflow"** (orquestração multi-agente determinística). Sem esse pedido, o padrão é a delegação acima.

### Como economizamos seus tokens
- Subagents em contexto isolado (o chat principal não incha).
- Ferramentas mínimas por agente + modelos proporcionais à tarefa (mecânico = mais leve).
- Respostas objetivas; o executor devolve só o essencial (o que fez + arquivos tocados + como verificar).
- Não montar time para tarefa trivial.
