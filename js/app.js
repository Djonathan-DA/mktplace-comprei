/* =====================================================================
   COMPREI — app.js
   Lógica em Vanilla JS (sem build, roda via file://):
     - renderProducts()  → desenha o grid
     - filterCategory()  → filtra por categoria
     - searchProducts()  → busca em tempo real
     - openModal()/closeModal() → modal/bottom-sheet de checkout (links reais)
     - favoritos via localStorage
   Depende de PRODUCTS e CATEGORIES (definidos em data.js).
   ===================================================================== */
(function () {
  "use strict";

  /* ----------------------------- Estado ----------------------------- */
  const state = {
    category: "todos",
    query: "",
    favoritesOnly: false,
  };

  const FAV_KEY = "comprei:favoritos";

  /* --------------------------- Utilidades ---------------------------- */
  const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  const formatBRL = (n) => brl.format(n);

  // remove acentos p/ busca tolerante (range Unicode dos diacríticos combinantes)
  const normalize = (s) =>
    (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  const minPrice = (p) => Math.min(...p.offers.map((o) => o.price));
  const maxPrice = (p) => Math.max(...p.offers.map((o) => o.price));

  const categoryLabel = (key) => {
    const c = CATEGORIES.find((c) => c.key === key);
    return c ? c.label : key;
  };

  /* --------------------------- Favoritos ----------------------------- */
  function getFavs() {
    try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; }
    catch { return []; }
  }
  function setFavs(arr) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(arr)); } catch {}
    updateFavBadge();
  }
  function isFav(id) { return getFavs().includes(id); }
  function toggleFav(id) {
    const favs = getFavs();
    const i = favs.indexOf(id);
    if (i >= 0) favs.splice(i, 1); else favs.push(id);
    setFavs(favs);
    return favs.includes(id);
  }
  function updateFavBadge() {
    const badge = document.getElementById("fav-badge");
    if (!badge) return;
    const n = getFavs().length;
    if (n > 0) { badge.textContent = n; badge.hidden = false; }
    else { badge.hidden = true; }
  }

  /* ---------------- Placeholder brandado (fallback) ------------------ */
  // SVG dark + accent lima + sacola + categoria. Usado quando a foto real falha.
  function placeholderFor(p) {
    const cat = categoryLabel(p.category).toUpperCase();
    const svg = `
<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'>
  <defs>
    <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0' stop-color='#1c1c1c'/>
      <stop offset='1' stop-color='#0d0d0d'/>
    </linearGradient>
  </defs>
  <rect width='400' height='400' fill='url(#g)'/>
  <circle cx='200' cy='168' r='72' fill='#DFFF00' opacity='0.10'/>
  <path d='M158 162 h84 l-8 56 a12 12 0 0 1 -12 11 h-56 a12 12 0 0 1 -12 -11 z' fill='#DFFF00'/>
  <path d='M180 162 v-7 a20 20 0 0 1 40 0 v7' fill='none' stroke='#DFFF00' stroke-width='8' stroke-linecap='round'/>
  <rect x='168' y='173' width='64' height='5' rx='2.5' fill='#0d0d0d' opacity='0.22'/>
  <text x='200' y='292' text-anchor='middle' font-family='Poppins, Arial, sans-serif' font-size='26' font-weight='800' fill='#ffffff'>comprei</text>
  <text x='200' y='322' text-anchor='middle' font-family='Poppins, Arial, sans-serif' font-size='14' letter-spacing='2' fill='#DFFF00'>${cat}</text>
</svg>`.trim();
    return "data:image/svg+xml," + encodeURIComponent(svg).replace(/'/g, "%27");
  }

  // src da imagem do produto (foto real; cai no placeholder se falhar)
  function imgSrc(p) { return `assets/products/${p.slug}.jpg`; }

  // Liga o fallback de imagem via JS (evita o problema de aspas no onerror inline).
  // Se a foto real falhar (404 / 0px), troca pelo placeholder brandado.
  function wireImg(img, product, padClass) {
    const fallback = () => {
      img.src = placeholderFor(product);
      img.classList.remove("object-cover");
      img.classList.add("object-contain", padClass);
    };
    if (img.complete && img.naturalWidth === 0) fallback();
    else img.addEventListener("error", fallback, { once: true });
  }

  /* ----------------------------- Filtro ------------------------------ */
  function getFiltered() {
    const q = normalize(state.query.trim());
    return PRODUCTS.filter((p) => {
      if (state.favoritesOnly && !isFav(p.id)) return false;
      if (state.category !== "todos" && p.category !== state.category) return false;
      if (q && !normalize(p.name + " " + p.desc).includes(q)) return false;
      return true;
    });
  }

  /* ----------------------------- Cards ------------------------------- */
  function cardHTML(p, index) {
    const from = minPrice(p);
    const fav = isFav(p.id);
    const nOffers = p.offers.length;
    return `
      <article class="product-card card-anim rounded-2xl overflow-hidden cursor-pointer"
               style="--i:${index}" data-id="${p.id}" role="button" tabindex="0"
               aria-label="${p.name}">
        <div class="card-img relative aspect-square">
          <img src="${imgSrc(p)}" alt="${p.name}" loading="lazy" decoding="async"
               class="w-full h-full object-cover" />
          ${nOffers > 1 ? `<span class="absolute top-2 left-2 bg-primary text-background text-[10px] font-bold px-2 py-0.5 rounded-full">${nOffers} ofertas</span>` : ""}
          <button class="fav-btn absolute top-2 right-2 w-8 h-8 grid place-items-center rounded-full bg-black/50 backdrop-blur ${fav ? "is-fav" : "text-white/80"}"
                  data-fav="${p.id}" aria-label="Favoritar ${p.name}" aria-pressed="${fav}">
            <i class="ph${fav ? "-fill" : ""} ph-heart text-lg pointer-events-none"></i>
          </button>
        </div>
        <div class="p-3">
          <span class="inline-block text-[10px] font-medium text-muted bg-white/5 px-2 py-0.5 rounded-full mb-1.5">${categoryLabel(p.category)}</span>
          <h3 class="text-sm md:text-[15px] font-semibold text-white leading-snug line-clamp-2 min-h-[2.6em]">${p.name}</h3>
          <p class="text-[11px] text-muted mt-1.5">a partir de</p>
          <p class="text-primary font-bold text-lg md:text-xl leading-tight">${formatBRL(from)}</p>
        </div>
      </article>`;
  }

  function renderProducts() {
    const grid = document.getElementById("product-grid");
    const empty = document.getElementById("empty-state");
    const count = document.getElementById("result-count");
    const title = document.getElementById("section-title");

    const list = getFiltered();

    title.textContent = state.favoritesOnly
      ? "Meus favoritos"
      : state.category === "todos"
      ? "Todos os produtos"
      : categoryLabel(state.category);

    count.textContent = `${list.length} ${list.length === 1 ? "produto" : "produtos"}`;

    if (list.length === 0) {
      grid.innerHTML = "";
      empty.hidden = false;
      const msg = empty.querySelector("p");
      if (msg) msg.textContent = state.favoritesOnly
        ? "Você ainda não favoritou nenhum produto."
        : "Nenhum produto encontrado.";
    } else {
      empty.hidden = true;
      grid.innerHTML = list.map((p, i) => cardHTML(p, i)).join("");
      // liga o fallback de imagem de cada card
      list.forEach((p) => {
        const card = grid.querySelector(`[data-id="${p.id}"]`);
        const img = card && card.querySelector("img");
        if (img) wireImg(img, p, "p-3");
      });
    }
  }

  /* --------------------------- Categorias ---------------------------- */
  function renderPills() {
    const wrap = document.getElementById("category-pills");
    wrap.innerHTML = CATEGORIES.map((c) => `
      <button class="pill ${c.key === state.category ? "active" : "text-muted"} text-sm font-medium px-4 py-1.5 rounded-full"
              data-cat="${c.key}">${c.label}</button>`).join("");
  }

  function filterCategory(key) {
    state.category = key;
    state.favoritesOnly = false;
    setActiveNav("inicio");
    renderPills();
    renderProducts();
  }

  /* ----------------------------- Busca ------------------------------- */
  function searchProducts(value) {
    state.query = value;
    renderProducts();
  }

  /* ------------------------------ Modal ------------------------------ */
  const modalRoot = document.getElementById("modal-root");
  const modalCard = modalRoot.querySelector(".modal-card");
  const modalBackdrop = modalRoot.querySelector(".modal-backdrop");
  let lastFocus = null;

  function offerRowHTML(o, best) {
    return `
      <div class="offer-row ${best ? "best" : ""} rounded-xl p-3 flex items-center gap-3">
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-primary font-bold text-lg leading-none">${formatBRL(o.price)}</span>
            ${best ? `<span class="text-[10px] font-bold text-background bg-primary px-2 py-0.5 rounded-full">MELHOR PREÇO</span>` : ""}
          </div>
          <p class="text-xs text-muted mt-1 truncate">${o.label}</p>
        </div>
        <a href="${o.url}" target="_blank" rel="noopener noreferrer"
           class="btn-pulse shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm">
          <i class="ph-bold ph-bag-simple"></i> Comprar Agora
        </a>
      </div>`;
  }

  function openModal(id) {
    const p = PRODUCTS.find((x) => x.id === Number(id));
    if (!p) return;

    const offers = [...p.offers].sort((a, b) => a.price - b.price);
    const best = offers[0].price;

    modalCard.innerHTML = `
      <button data-close aria-label="Fechar"
              class="absolute top-3 right-3 z-10 w-9 h-9 grid place-items-center rounded-full bg-black/50 text-white hover:bg-black/70 transition">
        <i class="ph-bold ph-x text-lg pointer-events-none"></i>
      </button>

      <div class="relative shrink-0">
        <div class="card-img aspect-[16/10] w-full">
          <img src="${imgSrc(p)}" alt="${p.name}" decoding="async"
               class="w-full h-full object-cover" />
        </div>
        <div class="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-surface to-transparent"></div>
      </div>

      <div class="px-5 pt-3 pb-2 shrink-0">
        <span class="inline-block text-[10px] font-medium text-muted bg-white/5 px-2 py-0.5 rounded-full mb-1.5">${categoryLabel(p.category)}</span>
        <h2 id="modal-title" class="text-xl font-bold text-white leading-tight">${p.name}</h2>
        <p class="text-sm text-muted mt-1">${p.desc}</p>
        <div class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-muted">
          <span class="flex items-center gap-1.5"><i class="ph-fill ph-shield-check text-primary text-sm"></i> Compra segura</span>
          <span class="flex items-center gap-1.5"><i class="ph ph-truck text-primary text-sm"></i> Entrega em 24h</span>
          <span class="flex items-center gap-1.5"><i class="ph ph-money text-primary text-sm"></i> Pague na entrega</span>
        </div>
      </div>

      <div class="px-5 pb-5 pt-2 overflow-y-auto thin-scroll">
        <p class="text-xs font-semibold text-white/90 mb-2">
          ${offers.length} ${offers.length === 1 ? "oferta disponível" : "ofertas disponíveis"}
        </p>
        <div class="space-y-2.5">
          ${offers.map((o) => offerRowHTML(o, o.price === best)).join("")}
        </div>
        <p class="text-[11px] text-muted/80 text-center mt-4 flex items-center justify-center gap-1.5">
          <i class="ph ph-lock-simple"></i> Pagamento processado com segurança na entrega (Logzz).
        </p>
      </div>`;

    // fallback da imagem do modal
    const mImg = modalCard.querySelector("img");
    if (mImg) wireImg(mImg, p, "p-6");

    lastFocus = document.activeElement;
    modalRoot.hidden = false;
    modalRoot.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    // força reflow p/ ativar transição
    requestAnimationFrame(() => {
      modalBackdrop.classList.add("show");
      modalCard.classList.add("show");
    });
    const closeBtn = modalCard.querySelector("[data-close]");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    modalBackdrop.classList.remove("show");
    modalCard.classList.remove("show");
    document.body.style.overflow = "";
    modalRoot.setAttribute("aria-hidden", "true");
    setTimeout(() => {
      modalRoot.hidden = true;
      modalCard.innerHTML = "";
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }, 280);
  }

  /* --------------------------- Bottom nav ---------------------------- */
  function setActiveNav(which) {
    document.querySelectorAll(".nav-btn").forEach((b) => {
      const on = b.dataset.nav === which;
      b.classList.toggle("text-primary", on);
      b.classList.toggle("text-muted", !on);
      const icon = b.querySelector("i");
      if (icon) {
        const base = icon.className.replace(/ph-fill|ph(?!-)/, "").trim();
        // mantém o ícone preenchido só quando ativo (apenas para "início")
      }
    });
  }

  /* --------------------------- Eventos ------------------------------- */
  function bindEvents() {
    // clique/teclado no grid → abre modal ou favorita
    const grid = document.getElementById("product-grid");
    grid.addEventListener("click", (e) => {
      const favBtn = e.target.closest("[data-fav]");
      if (favBtn) {
        e.stopPropagation();
        const id = Number(favBtn.dataset.fav);
        const nowFav = toggleFav(id);
        favBtn.classList.toggle("is-fav", nowFav);
        favBtn.classList.toggle("text-white/80", !nowFav);
        favBtn.setAttribute("aria-pressed", String(nowFav));
        const icon = favBtn.querySelector("i");
        if (icon) icon.className = `ph${nowFav ? "-fill" : ""} ph-heart text-lg pointer-events-none`;
        if (state.favoritesOnly && !nowFav) renderProducts(); // some da lista de favoritos
        return;
      }
      const card = e.target.closest("[data-id]");
      if (card) openModal(card.dataset.id);
    });
    grid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest("[data-id]");
        if (card) { e.preventDefault(); openModal(card.dataset.id); }
      }
    });

    // pills de categoria
    document.getElementById("category-pills").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (btn) filterCategory(btn.dataset.cat);
    });

    // busca
    const search = document.getElementById("search-input");
    search.addEventListener("input", (e) => searchProducts(e.target.value));

    // limpar busca (estado vazio)
    document.getElementById("clear-search").addEventListener("click", () => {
      search.value = "";
      searchProducts("");
      search.focus();
    });

    // fechar modal (X, backdrop, ESC)
    modalRoot.addEventListener("click", (e) => {
      if (e.target.closest("[data-close]")) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modalRoot.hidden) closeModal();
    });

    // bottom nav
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nav = btn.dataset.nav;
        if (nav === "inicio") {
          state.favoritesOnly = false;
          setActiveNav("inicio");
          renderProducts();
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (nav === "categorias") {
          state.favoritesOnly = false;
          setActiveNav("categorias");
          renderProducts();
          document.querySelector("#category-pills").scrollIntoView({ behavior: "smooth", block: "center" });
        } else if (nav === "favoritos") {
          state.favoritesOnly = true;
          state.category = "todos";
          setActiveNav("favoritos");
          renderPills();
          renderProducts();
          window.scrollTo({ top: document.querySelector("#grid").offsetTop - 120, behavior: "smooth" });
        }
      });
    });
  }

  /* ------------------------------ Init ------------------------------- */
  function init() {
    document.getElementById("year").textContent = "2026";
    renderPills();
    renderProducts();
    updateFavBadge();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // expõe p/ debug/console
  window.openModal = openModal;
  window.closeModal = closeModal;
})();
