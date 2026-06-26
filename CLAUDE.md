# CLAUDE.md — Marketplace **Comprei**

> Este arquivo é carregado automaticamente em todo chat. Ele segura o contexto do projeto
> para que qualquer conversa continue do mesmo ponto, sem perder o fio da meada.

## 1. O que é o projeto
**Comprei** é um **marketplace agregador estático** de ofertas da plataforma **Logzz**
(produtos físicos · pagamento na entrega · entrega em 24h). O dono é **afiliado** da Logzz e,
com um sócio, roda **tráfego pago para o marketplace** (em vez de uma página por produto).

- **Tagline:** "Comprou, resolveu."
- **Modelo:** NÃO há carrinho. Cada card abre um **modal** com todas as ofertas daquele produto;
  cada oferta tem um botão **"Comprar Agora"** que leva ao checkout real da Logzz
  (`https://entrega.logzz.com.br/pay/...`). A conversão acontece lá — nós só agregamos e direcionamos.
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

Fonte **Poppins**. Estética: **Dark Mode Premium**, mobile-first, fundo animado "respirante".
A logo (`assets/logo-header.png`) usa `mix-blend-mode: lighten` para o fundo preto sumir no header.
**Nunca** alterar as cores da marca, distorcer a logo ou aplicar sobre baixo contraste.

## 4. Estrutura de arquivos
```
index.html              layout (header, hero, filtros, #product-grid, #modal-root, bottom-nav)
css/styles.css          fundo respirante, modal/bottom-sheet, animações, pills, cards
js/data.js              const PRODUCTS[] (25 produtos / 126 ofertas) + CATEGORIES[]
js/app.js               render, filtros, busca, favoritos (localStorage), modal, fallback de imagem
assets/logo-*.png       logo (full e header recortado) · icon.png (favicon/PWA)
assets/products/<slug>.jpg   fotos dos produtos (slug = campo `slug` do produto em data.js)
manifest.webmanifest    PWA
vercel.json             headers de cache (deploy estático, sem build)
```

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

## 6. Deploy
- Deploy é **estático** via Vercel CLI: `npx vercel@latest deploy --prod --yes` (conta `djonathanlima1032-9179`).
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
