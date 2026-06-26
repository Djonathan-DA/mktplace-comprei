# Comprei — Marketplace

> **Comprou, resolveu.**

Marketplace estático que agrega ofertas de produtos da plataforma **Logzz**
(pagamento na entrega · entrega em até 24h). Construído com **HTML5 + Tailwind (CDN) +
CSS puro + Vanilla JS**, sem build step — basta abrir o `index.html`.

## Stack
- HTML5 + Tailwind CSS via CDN (config da marca inline)
- CSS customizado (`css/styles.css`) — fundo animado, modal, animações
- Vanilla JS ES6+ (`js/app.js`) — grid, filtros, busca, favoritos, modal
- Banco mockado em `js/data.js` (25 produtos · 126 ofertas)
- Fonte Poppins (Google Fonts) · Ícones Phosphor

## Como rodar
Abra `index.html` no navegador, ou sirva localmente:
```bash
python3 -m http.server 8080
# acesse http://localhost:8080
```

## Estrutura
```
index.html              layout principal
css/styles.css          estilos e animações da marca
js/data.js              banco de produtos + links Logzz
js/app.js               lógica (render, filtros, busca, favoritos, modal)
assets/                 logo, ícone e fotos dos produtos
manifest.webmanifest    PWA (instalável / app-like)
vercel.json             headers de cache p/ deploy estático
```

## Identidade visual
- **Primary** `#DFFF00` (lima neon) · **Background** `#0D0D0D` · **Surface** `#1A1A1A`
- Texto `#FFFFFF` / secundário `#A1A1AA`
- Dark mode premium · mobile-first

## Editar produtos / imagens
- Produtos e ofertas: `js/data.js`.
- Para trocar a foto de um produto, coloque o arquivo em `assets/products/<slug>.jpg`
  (o `slug` é o campo de cada produto). Se a foto faltar, um placeholder brandado é usado.

## Deploy
Site 100% estático — deploy direto na Vercel (sem build command).
