const WHATSAPP_NUMBER = "5493875676244"; // +54 9 387 567-6244 (Salta, Argentina)
const STORAGE_KEY = "ginebra_moda_state_v1";

const PRODUCTS = [
  {
    id: "vestido-lentejuelas-negro",
    name: "Vestido de Lentejuelas Negro",
    price: 62000,
    category: "vestidos",
    categoryLabel: "Vestidos",
    color: "Negro",
    sizes: ["S", "M", "L"],
    defaultSize: "M",
    featured: true,
    image: "images/vestido-lentejuelas-negro.jpg",
    realImage: "images/real/vestido-lentejuelas-frente.jpg",
    description:
      "Mini vestido negro con breteles finitos, escote en V suave y bordado completo en lentejuelas negras sobre tul con delicado ruedo de encaje. Ideal para brillar de noche."
  },
  {
    id: "vestido-hilo-negro",
    name: "Vestido de Hilo Negro",
    price: 84000,
    category: "vestidos",
    categoryLabel: "Vestidos",
    color: "Negro",
    sizes: ["S", "M", "L"],
    defaultSize: "M",
    featured: true,
    image: "images/vestido-hilo-negro.jpg",
    realImage: "images/real/vestido-hilo-frente.jpg",
    description:
      "Vestido tejido al crochet en hilo negro calado con maxi lentejuelas sutiles, escote en V y terminación festoneada. Un diseño artesanal único y sofisticado."
  },
  {
    id: "conjunto-chocolate",
    name: "Conjunto Blusa + Short Vuelos",
    price: 87000,
    category: "conjuntos",
    categoryLabel: "Conjuntos",
    color: "Chocolate",
    sizes: ["S", "M", "L"],
    defaultSize: "M",
    featured: true,
    image: "images/conjunto-chocolate.jpg",
    realImage: "images/real/conjunto-choco-frente.jpg",
    description:
      "Conjunto completo de 2 piezas en plumeti/broderie chocolate: Blusa con volados y lazos frontales ($42.000) + Short con vuelos y puntilla broderie ($45.000)."
  },
  {
    id: "blusa-chocolate",
    name: "Blusa Chocolate",
    price: 42000,
    category: "tops",
    categoryLabel: "Tops & Blusas",
    color: "Chocolate",
    sizes: ["S", "M", "L"],
    defaultSize: "M",
    combinableRole: "top",
    image: "images/blusa-chocolate.jpg",
    realImage: "images/real/conjunto-choco-frente.jpg",
    description:
      "Blusa sin mangas en algodón plumeti tono chocolate, con cuerpo elastizado, volados en sisas y escote en V con doble lazo frontal."
  },
  {
    id: "short-vuelos-chocolate",
    name: "Short Vuelos Chocolate",
    price: 45000,
    category: "bottoms",
    categoryLabel: "Shorts & Polleras",
    color: "Chocolate",
    sizes: ["S", "M", "L"],
    defaultSize: "M",
    combinableRole: "bottom",
    image: "images/short-vuelos-chocolate.jpg",
    realImage: "images/real/conjunto-choco-frente.jpg",
    description:
      "Short pollera con vuelos escalonados en tono chocolate y delicada terminación de broderie calado en el ruedo. Fresco y femenino."
  },
  {
    id: "short-gamuzado",
    name: "Short Gamuzado",
    price: 59000,
    category: "bottoms",
    categoryLabel: "Shorts & Polleras",
    color: "Chocolate",
    sizes: ["S", "M", "L"],
    defaultSize: "M",
    featured: true,
    combinableRole: "bottom",
    image: "images/short-gamuzado.jpg",
    realImage: "images/real/short-gamuzado-frente.jpg",
    description:
      "Short tiro alto confeccionado en gamuza suave tono chocolate, con pinzas delanteras y pasacintos. Calce sastrero relajado ideal para elevar cualquier look."
  },
  {
    id: "top-lentejuelas",
    name: "Top Lentejuelas",
    price: 52000,
    category: "tops",
    categoryLabel: "Tops & Blusas",
    color: "Marfil & Plata",
    sizes: ["S", "M", "L"],
    defaultSize: "M",
    combinableRole: "top",
    image: "images/top-lentejuelas.jpg",
    realImage: "images/real/top-lentejuelas-frente.jpg",
    description:
      "Top tejido calado de manga larga en tono marfil, completamente bordado con lentejuelas plateadas e iridiscentes. Luminoso y delicado."
  },
  {
    id: "pollera-micro-tul",
    name: "Pollera de Micro Tul",
    price: 42000,
    category: "bottoms",
    categoryLabel: "Shorts & Polleras",
    color: "Blanco",
    sizes: ["S", "M", "L"],
    defaultSize: "M",
    combinableRole: "bottom",
    image: "images/pollera-micro-tul.jpg",
    realImage: "images/real/pollera-micro-tul-frente.jpg",
    description:
      "Minifalda en micro tul blanco con delicado frunce lateral y paños translúcidos con caída liviana. Femenina, fresca y súper versátil."
  },
  {
    id: "top-lentejuelas-punta",
    name: "Top de Lentejuelas en Punta",
    price: 38000,
    category: "tops",
    categoryLabel: "Tops & Blusas",
    color: "Chocolate & Bronce",
    sizes: ["S", "M", "L"],
    defaultSize: "M",
    combinableRole: "top",
    image: "images/top-lentejuelas-punta.jpg",
    realImage: "images/real/top-lentejuelas-punta-frente.jpg",
    description:
      "Top halter escote en V con terminación asimétrica en punta, bordado con maxi lentejuelas tono chocolate y destellos bronce."
  }
];

const TOP_ITEMS = PRODUCTS.filter((p) => p.combinableRole === "top");
const BOTTOM_ITEMS = PRODUCTS.filter((p) => p.combinableRole === "bottom");

// Unified single-model preview photos for all 9 Top + Bottom combinations
const COMBO_PHOTOS = {
  "blusa-chocolate__short-vuelos-chocolate": "images/conjunto-chocolate.jpg",
  "blusa-chocolate__short-gamuzado": "images/combos/blusa-chocolate__short-gamuzado.jpg",
  "blusa-chocolate__pollera-micro-tul": "images/combos/blusa-chocolate__pollera-micro-tul.jpg",
  "top-lentejuelas__short-vuelos-chocolate": "images/combos/top-lentejuelas__short-vuelos-chocolate.jpg",
  "top-lentejuelas__short-gamuzado": "images/combos/top-lentejuelas__short-gamuzado.jpg",
  "top-lentejuelas__pollera-micro-tul": "images/combos/top-lentejuelas__pollera-micro-tul.jpg",
  "top-lentejuelas-punta__short-vuelos-chocolate": "images/combos/top-lentejuelas-punta__short-vuelos-chocolate.jpg",
  "top-lentejuelas-punta__short-gamuzado": "images/combos/top-lentejuelas-punta__short-gamuzado.jpg",
  "top-lentejuelas-punta__pollera-micro-tul": "images/combos/top-lentejuelas-punta__pollera-micro-tul.jpg"
};

function getComboUnifiedPhoto(topId, bottomId) {
  return COMBO_PHOTOS[`${topId}__${bottomId}`] || null;
}

const state = {
  activeTab: "inicio",
  filter: "all",
  search: "",
  selectedSizes: Object.fromEntries(PRODUCTS.map((p) => [p.id, p.defaultSize])),
  cart: [],
  comboTopIdx: 0,
  comboBottomIdx: 2,
  paymentMethod: "Transferencia",
  qrContext: null,
  detailProductId: null,
  detailView: "model",
  reelIndex: 0,
  reelPaused: false
};

function loadPersistedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved.selectedSizes && typeof saved.selectedSizes === "object") {
      for (const p of PRODUCTS) {
        const s = saved.selectedSizes[p.id];
        if (s && p.sizes.includes(s)) state.selectedSizes[p.id] = s;
      }
    }
    if (Array.isArray(saved.cart)) {
      state.cart = saved.cart
        .map((entry) => {
          const product = PRODUCTS.find((p) => p.id === entry.productId);
          if (!product || !entry.qty || entry.qty < 1) return null;
          const size = product.sizes.includes(entry.size) ? entry.size : product.defaultSize;
          return { product, size, qty: Math.min(99, Math.floor(entry.qty)) };
        })
        .filter(Boolean);
    }
  } catch {
    // Ignore storage read errors in private browsing
  }
}

function savePersistedState() {
  try {
    const data = {
      selectedSizes: state.selectedSizes,
      cart: state.cart.map((i) => ({ productId: i.product.id, size: i.size, qty: i.qty }))
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

const normalizeText = (str) =>
  String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const formatARS = (amount) =>
  "$" + Math.round(amount).toLocaleString("es-AR", { minimumFractionDigits: 0 });

const getAbsoluteUrl = (relPath) => new URL(relPath, window.location.href).href;

const buildWhatsAppUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

function formatPaymentLine(total) {
  if (state.paymentMethod.includes("3 cuotas")) {
    return `${state.paymentMethod} (3x ${formatARS(total / 3)})`;
  }
  return state.paymentMethod;
}

function buildQrPayload() {
  const ctx = state.qrContext;
  if (!ctx) return { title: "", summaryHtml: "", message: "", qrMessage: "", total: 0, shareImage: null, showSizes: false };

  if (ctx.type === "product") {
    const product = PRODUCTS.find((p) => p.id === ctx.productId);
    const size = state.selectedSizes[product.id];
    const photoUrl = getAbsoluteUrl(product.image);
    const msg =
      `¡Hola Ginebra! 🤍 Quiero comprar esta prenda:\n` +
      `• ${product.name} (${product.color})\n` +
      `• Talle: ${size}\n` +
      `• Precio: ${formatARS(product.price)}\n` +
      `• Medio de pago: ${formatPaymentLine(product.price)}\n` +
      `• Foto: ${photoUrl}\n\n` +
      `¿Tienen disponible? (Envío / Retiro)`;

    return {
      title: "Escaneá para comprar",
      total: product.price,
      shareImage: product.image,
      shareTitle: `${product.name} — Ginebra Moda`,
      showSizes: true,
      product,
      summaryHtml: `
        <img src="${product.image}" alt="${product.name}" />
        <div class="summary-info">
          <h4>${product.name}</h4>
          <p>${product.color} · Talle ${size}</p>
        </div>
        <span class="summary-price">${formatARS(product.price)}</span>
      `,
      message: msg,
      qrMessage: msg
    };
  }

  if (ctx.type === "combo") {
    const top = TOP_ITEMS[state.comboTopIdx];
    const bottom = BOTTOM_ITEMS[state.comboBottomIdx];
    const topSize = state.selectedSizes[top.id];
    const bottomSize = state.selectedSizes[bottom.id];
    const total = top.price + bottom.price;
    const leadImage = getComboUnifiedPhoto(top.id, bottom.id) || top.image;
    const msg =
      `¡Hola Ginebra! 🤍 Armé esta combinación en "Combiná tu Look":\n` +
      `• ${top.name} (Talle ${topSize}) — ${formatARS(top.price)}\n` +
      `• ${bottom.name} (Talle ${bottomSize}) — ${formatARS(bottom.price)}\n` +
      `• Total del Look: ${formatARS(total)}\n` +
      `• Medio de pago: ${formatPaymentLine(total)}\n` +
      `• Foto: ${getAbsoluteUrl(leadImage)}\n\n` +
      `¿Me confirman disponibilidad?`;

    return {
      title: "Comprar tu combinación por QR",
      total,
      shareImage: leadImage,
      shareTitle: `Look Ginebra: ${top.name} + ${bottom.name}`,
      showSizes: false,
      summaryHtml: `
        <img src="${leadImage}" alt="Combinación Ginebra" />
        <div class="summary-info">
          <h4>Look Combinado (2 prendas)</h4>
          <p>${top.name} (${topSize}) + ${bottom.name} (${bottomSize})</p>
        </div>
        <span class="summary-price">${formatARS(total)}</span>
      `,
      message: msg,
      qrMessage: msg
    };
  }

  if (ctx.type === "cart") {
    const total = state.cart.reduce((s, i) => s + i.product.price * i.qty, 0);
    const totalCount = state.cart.reduce((s, i) => s + i.qty, 0);
    const lines = state.cart.map(
      (i) => `• ${i.qty}x ${i.product.name} (${i.size}) — ${formatARS(i.product.price * i.qty)}`
    );
    const leadImage = state.cart[0]?.product.image || "images/vestido-lentejuelas-negro.jpg";
    const fullMsg =
      `¡Hola Ginebra! 🤍 Quiero realizar este pedido:\n` +
      `${lines.join("\n")}\n\n` +
      `• Total: ${formatARS(total)}\n` +
      `• Medio de pago: ${formatPaymentLine(total)}\n\n` +
      `¿Me confirman disponibilidad?`;

    // Keep QR scannable even with many items in the cart
    let qrMsg = fullMsg;
    if (buildWhatsAppUrl(fullMsg).length > 520) {
      const compactList = state.cart.slice(0, 6).map((i) => `${i.qty}x ${i.product.name} (${i.size})`).join(", ");
      const extra = state.cart.length > 6 ? ` y ${state.cart.length - 6} más` : "";
      qrMsg =
        `¡Hola Ginebra! 🤍 Pedido de ${totalCount} prendas: ${compactList}${extra}.\n` +
        `Total: ${formatARS(total)} · Pago: ${formatPaymentLine(total)}.`;
    }

    return {
      title: "Finalizá tu pedido por QR",
      total,
      shareImage: leadImage,
      shareTitle: "Mi pedido — Ginebra Moda",
      showSizes: false,
      summaryHtml: `
        <img src="${leadImage}" alt="Pedido Ginebra" />
        <div class="summary-info">
          <h4>Tu bolsa (${totalCount} ${totalCount === 1 ? "prenda" : "prendas"})</h4>
          <p>${state.cart.map((i) => `${i.qty}x ${i.product.name} (${i.size})`).join(" · ")}</p>
        </div>
        <span class="summary-price">${formatARS(total)}</span>
      `,
      message: fullMsg,
      qrMessage: qrMsg
    };
  }

  const generalMsg = "¡Hola Ginebra! 🤍 Quería hacer una consulta sobre las prendas y envíos a todo el país.";
  return {
    title: "Chateá con Ginebra",
    total: 0,
    shareImage: "images/conjunto-chocolate.jpg",
    shareTitle: "Ginebra Moda",
    showSizes: false,
    summaryHtml: `
      <div class="summary-info">
        <h4>Ginebra Moda · Salta Capital</h4>
        <p>Pueyrredón 993 · 9:00 a 20:00 hs · Envíos a todo el país</p>
      </div>
    `,
    message: generalMsg,
    qrMessage: generalMsg
  };
}

function renderQrCode(container, text) {
  container.innerHTML = "";
  const instruction = document.getElementById("qrInstruction");
  if (typeof window.qrcode === "function") {
    try {
      const qr = window.qrcode(0, "L");
      qr.addData(text, "Byte");
      qr.make();
      container.innerHTML = qr.createSvgTag({ cellSize: 5, margin: 0, scalable: true });
      if (instruction) {
        instruction.textContent =
          "Escaneá con tu celular para abrir WhatsApp con tu pedido y medio de pago listos.";
      }
      return;
    } catch {
      // Fall through to safe local message without leaking order data to external services
    }
  }
  const fallback = document.createElement("p");
  fallback.style.cssText = "margin:0; font-size:12px; color:var(--text-muted); padding:16px;";
  fallback.textContent = "Usá el botón «Abrir en WhatsApp» de abajo para enviar tu pedido directamente.";
  container.appendChild(fallback);
}

function refreshQrModal() {
  const payload = buildQrPayload();
  const directUrl = buildWhatsAppUrl(payload.message);
  const qrUrl = buildWhatsAppUrl(payload.qrMessage || payload.message);
  const isMobile = window.matchMedia("(max-width: 768px)").matches;

  document.getElementById("qrModalTitle").textContent = isMobile
    ? "Finalizá tu compra por WhatsApp"
    : payload.title;
  document.getElementById("qrProductSummary").innerHTML = payload.summaryHtml;

  const sizePicker = document.getElementById("qrSizePicker");
  const sizePills = document.getElementById("qrSizePills");
  if (payload.showSizes && payload.product) {
    sizePicker.hidden = false;
    const currentSize = state.selectedSizes[payload.product.id];
    sizePills.innerHTML = payload.product.sizes
      .map(
        (s) =>
          `<button type="button" class="size-chip ${s === currentSize ? "selected" : ""}" data-modal-size="${s}">${s}</button>`
      )
      .join("");
  } else {
    sizePicker.hidden = true;
  }

  const paySelector = document.getElementById("paymentSelector");
  paySelector.hidden = payload.total === 0;
  if (payload.total > 0) {
    document.getElementById("pay3CuotasBtn").textContent = `3 cuotas sin interés (${formatARS(payload.total / 3)})`;
    document.querySelectorAll(".pay-chip").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.payment === state.paymentMethod);
    });
  }

  renderQrCode(document.getElementById("qrCodeContainer"), qrUrl);
  document.getElementById("qrDirectLink").href = directUrl;

  const shareBtn = document.getElementById("sharePhotoBtn");
  shareBtn.dataset.image = payload.shareImage || "";
  shareBtn.dataset.title = payload.shareTitle || "Ginebra Moda";
  shareBtn.dataset.message = payload.message;
}

function openQrModal(context) {
  state.qrContext = context;
  refreshQrModal();
  showModal("qrModal");
}

function productCardHtml(product) {
  const currentSize = state.selectedSizes[product.id];
  const sizeButtons = product.sizes
    .map(
      (size) => `
      <button
        type="button"
        class="size-chip ${size === currentSize ? "selected" : ""}"
        data-action="select-size"
        data-id="${product.id}"
        data-size="${size}"
      >${size}</button>`
    )
    .join("");

  return `
    <article class="product-card">
      <div class="product-media" data-action="open-detail" data-id="${product.id}">
        <img src="${product.image}" alt="${product.name} — Ginebra Moda" loading="lazy" />
        <span class="product-cat-badge">${product.categoryLabel}</span>
      </div>
      <div class="product-body">
        <h3 class="product-name" data-action="open-detail" data-id="${product.id}">${product.name}</h3>
        <p class="product-color">${product.color}</p>
        <p class="product-price">${formatARS(product.price)}</p>
        <p class="product-cuotas">3 cuotas sin interés de ${formatARS(product.price / 3)}</p>
        <div class="card-sizes" aria-label="Talles disponibles">${sizeButtons}</div>
        <div class="card-actions">
          <button type="button" class="btn btn-primary btn-buy-qr" data-action="buy-qr" data-id="${product.id}">
            Comprar
          </button>
          <button
            type="button"
            class="btn-add-bag"
            data-action="add-cart"
            data-id="${product.id}"
            title="Agregar a la bolsa"
            aria-label="Agregar ${product.name} a la bolsa"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
              <path d="M3 6h18"></path>
              <line x1="12" y1="11" x2="12" y2="17"></line>
              <line x1="9" y1="14" x2="15" y2="14"></line>
            </svg>
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderAllGrids() {
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 4);
  document.getElementById("homeFeaturedGrid").innerHTML = featured.map(productCardHtml).join("");

  const tokens = normalizeText(state.search).trim().split(/\s+/).filter(Boolean);
  const filtered = PRODUCTS.filter((p) => {
    const matchCat = state.filter === "all" || p.category === state.filter;
    if (!matchCat) return false;
    if (!tokens.length) return true;
    const haystack = normalizeText(`${p.name} ${p.color} ${p.categoryLabel} ${p.description}`);
    return tokens.every((tok) => haystack.includes(tok));
  });

  const grid = document.getElementById("productGrid");
  if (!filtered.length) {
    grid.innerHTML = "";
    const emptyMsg = document.createElement("p");
    emptyMsg.style.cssText = "grid-column:1/-1; color:var(--text-muted); text-align:center; padding:32px 0;";
    emptyMsg.textContent = `No encontramos prendas con "${state.search}". Probá con otra palabra.`;
    grid.appendChild(emptyMsg);
  } else {
    grid.innerHTML = filtered.map(productCardHtml).join("");
  }
}

function renderCombiner() {
  const top = TOP_ITEMS[state.comboTopIdx];
  const bottom = BOTTOM_ITEMS[state.comboBottomIdx];
  const topSize = state.selectedSizes[top.id];
  const bottomSize = state.selectedSizes[bottom.id];
  const total = top.price + bottom.price;
  const unifiedPhoto = getComboUnifiedPhoto(top.id, bottom.id);

  const stage = document.getElementById("combinerStage");
  if (unifiedPhoto) {
    stage.innerHTML = `
      <div class="stage-unified">
        <img src="${unifiedPhoto}" alt="${top.name} + ${bottom.name} — vista previa de combinación" />
        <span class="stage-badge">✦ Vista previa de combinación</span>
      </div>
    `;
  } else {
    stage.innerHTML = `
      <div class="stage-split">
        <div class="stage-half top-half">
          <img src="${top.image}" alt="${top.name}" />
          <span class="stage-half-label">Arriba: ${top.name}</span>
        </div>
        <div class="stage-half bottom-half">
          <img src="${bottom.image}" alt="${bottom.name}" />
          <span class="stage-half-label">Abajo: ${bottom.name}</span>
        </div>
      </div>
    `;
  }

  document.getElementById("selectedTopInfo").innerHTML = `
    <div>
      <h3>${top.name}</h3>
      <span class="combo-selected-meta">${top.color} · ${formatARS(top.price)}</span>
    </div>
    <div class="size-pills">
      ${top.sizes
        .map(
          (s) =>
            `<button type="button" class="size-chip ${s === topSize ? "selected" : ""}" data-combo-size="${top.id}" data-size="${s}">${s}</button>`
        )
        .join("")}
    </div>
  `;

  document.getElementById("selectedBottomInfo").innerHTML = `
    <div>
      <h3>${bottom.name}</h3>
      <span class="combo-selected-meta">${bottom.color} · ${formatARS(bottom.price)}</span>
    </div>
    <div class="size-pills">
      ${bottom.sizes
        .map(
          (s) =>
            `<button type="button" class="size-chip ${s === bottomSize ? "selected" : ""}" data-combo-size="${bottom.id}" data-size="${s}">${s}</button>`
        )
        .join("")}
    </div>
  `;

  document.getElementById("topThumbs").innerHTML = TOP_ITEMS.map(
    (item, idx) => `
      <button type="button" class="combo-thumb ${idx === state.comboTopIdx ? "active" : ""}" data-pick-top="${idx}">
        <img src="${item.image}" alt="${item.name}" />
        <span>${item.name}</span>
      </button>
    `
  ).join("");

  document.getElementById("bottomThumbs").innerHTML = BOTTOM_ITEMS.map(
    (item, idx) => `
      <button type="button" class="combo-thumb ${idx === state.comboBottomIdx ? "active" : ""}" data-pick-bottom="${idx}">
        <img src="${item.image}" alt="${item.name}" />
        <span>${item.name}</span>
      </button>
    `
  ).join("");

  document.getElementById("comboTotalPrice").textContent = formatARS(total);
  document.getElementById("comboInstallments").textContent =
    `o 3 cuotas sin interés de ${formatARS(total / 3)}`;
}

function openDetailModal(productId, view = "model", pushUrl = true) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  state.detailProductId = productId;
  state.detailView = view === "real" && product.realImage ? "real" : "model";
  const currentSize = state.selectedSizes[product.id];
  const imgSrc = state.detailView === "real" && product.realImage ? product.realImage : product.image;

  const galleryTabs = product.realImage
    ? `
      <div class="detail-view-tabs">
        <button type="button" class="view-tab ${state.detailView === "model" ? "active" : ""}" data-detail-view="model" data-id="${product.id}">En modelo</button>
        <button type="button" class="view-tab ${state.detailView === "real" ? "active" : ""}" data-detail-view="real" data-id="${product.id}">Foto real (Frente)</button>
      </div>
    `
    : "";

  document.getElementById("detailContent").innerHTML = `
    <div class="detail-gallery">
      <img class="detail-img" src="${imgSrc}" alt="${product.name}" />
      ${galleryTabs}
    </div>
    <div class="detail-info">
      <p class="eyebrow">${product.categoryLabel} · ${product.color}</p>
      <h3 id="detailTitle">${product.name}</h3>
      <p class="detail-price">${formatARS(product.price)}</p>
      <p class="detail-cuotas">3 cuotas sin interés de ${formatARS(product.price / 3)} · Transferencia</p>
      <p class="detail-desc">${product.description}</p>
      <div class="card-sizes">
        ${product.sizes
          .map(
            (s) =>
              `<button type="button" class="size-chip ${s === currentSize ? "selected" : ""}" data-detail-size="${s}" data-id="${product.id}">${s}</button>`
          )
          .join("")}
      </div>
      <div class="detail-actions">
        <button type="button" class="btn btn-primary full-width" data-detail-buy="${product.id}">
          Comprar ahora
        </button>
        <button type="button" class="btn btn-outline full-width" data-detail-cart="${product.id}">
          Agregar a la bolsa
        </button>
      </div>
    </div>
  `;

  if (pushUrl) {
    const targetHash = `#producto/${product.id}`;
    if (window.location.hash !== targetHash) {
      history.pushState({ tab: state.activeTab, productId: product.id }, "", targetHash);
    }
  }
  showModal("detailModal");
}

function switchTab(tabName, pushUrl = true) {
  if (!["inicio", "productos", "combinar"].includes(tabName)) tabName = "inicio";
  state.activeTab = tabName;
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    const match = panel.dataset.panel === tabName;
    panel.hidden = !match;
    panel.classList.toggle("active", match);
  });
  document.querySelectorAll(".tab-link, .mbar-btn[data-tab]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  hideDrawer("mobileMenuDrawer");

  if (pushUrl) {
    const targetHash = `#${tabName}`;
    if (window.location.hash !== targetHash) {
      history.pushState({ tab: tabName }, "", targetHash);
    }
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function applyRouteFromHash() {
  const hash = window.location.hash.replace(/^#/, "");
  if (hash.startsWith("producto/")) {
    const prodId = hash.slice("producto/".length);
    const exists = PRODUCTS.some((p) => p.id === prodId);
    if (exists) {
      switchTab("productos", false);
      openDetailModal(prodId, "model", false);
      return;
    }
  }
  hideModal("detailModal");
  if (["inicio", "productos", "combinar"].includes(hash)) {
    switchTab(hash, false);
  } else {
    switchTab("inicio", false);
  }
}

function clearSearch() {
  state.search = "";
  const input = document.getElementById("productSearch");
  if (input) input.value = "";
}

function addToCart(productId, openBag = true) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const size = state.selectedSizes[product.id];
  const existing = state.cart.find((i) => i.product.id === productId && i.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ product, size, qty: 1 });
  }
  savePersistedState();
  renderCart();
  if (openBag) showDrawer("cartDrawer");
}

function updateCartQty(index, delta) {
  const item = state.cart[index];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart.splice(index, 1);
  }
  savePersistedState();
  renderCart();
}

function renderCart() {
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  const total = state.cart.reduce((s, i) => s + i.product.price * i.qty, 0);

  document.getElementById("cartBadge").textContent = String(count);
  document.getElementById("mobileCartCount").textContent = String(count);
  document.getElementById("cartTotal").textContent = formatARS(total);
  document.getElementById("cartInstallmentNote").textContent =
    total > 0 ? `Hasta 3 cuotas sin interés de ${formatARS(total / 3)} · Envíos a todo el país` : "";
  document.getElementById("checkoutCartBtn").disabled = count === 0;

  const container = document.getElementById("cartItems");
  if (!state.cart.length) {
    container.innerHTML = `
      <div class="cart-empty">
        <p>Tu bolsa está vacía.</p>
        <p style="font-size:13px;">Agregá prendas o comprá directo tocando <strong>Comprar</strong>.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <img src="${item.product.image}" alt="${item.product.name}" />
        <div class="cart-item-info">
          <h4>${item.product.name}</h4>
          <div class="cart-item-meta">Talle ${item.size} · ${formatARS(item.product.price * item.qty)}</div>
          <div class="cart-qty-row">
            <button type="button" class="cart-qty-btn" data-qty-idx="${idx}" data-qty-delta="-1" aria-label="Restar una unidad">−</button>
            <span class="cart-qty-val">${item.qty}</span>
            <button type="button" class="cart-qty-btn" data-qty-idx="${idx}" data-qty-delta="1" aria-label="Sumar una unidad">+</button>
          </div>
        </div>
        <button type="button" class="cart-item-remove" data-remove-cart="${idx}">Quitar</button>
      </div>
    `
    )
    .join("");
}

function setReelSlide(index) {
  const slides = document.querySelectorAll(".reel-slide");
  const dots = document.querySelectorAll(".reel-dot");
  state.reelIndex = (index + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle("active", i === state.reelIndex));
  dots.forEach((d, i) => d.classList.toggle("active", i === state.reelIndex));
}

function showModal(id) {
  const el = document.getElementById(id);
  el.hidden = false;
  el.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function hideModal(id) {
  const el = document.getElementById(id);
  if (!el || el.hidden) return;
  el.hidden = true;
  el.setAttribute("aria-hidden", "true");
  if (id === "detailModal" && window.location.hash.startsWith("#producto/")) {
    history.replaceState({ tab: state.activeTab }, "", `#${state.activeTab}`);
  }
  syncBodyScroll();
}

function showDrawer(id) {
  const el = document.getElementById(id);
  el.hidden = false;
  el.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function hideDrawer(id) {
  const el = document.getElementById(id);
  el.hidden = true;
  el.setAttribute("aria-hidden", "true");
  syncBodyScroll();
}

function syncBodyScroll() {
  const anyOpen = ["qrModal", "detailModal", "cartDrawer", "mobileMenuDrawer"].some(
    (id) => !document.getElementById(id).hidden
  );
  if (!anyOpen) document.body.style.overflow = "";
}

async function handleSharePhoto(btn) {
  const imgUrl = btn.dataset.image;
  const title = btn.dataset.title || "Ginebra Moda";
  const text = btn.dataset.message || "";
  if (!imgUrl) return;

  try {
    const resp = await fetch(imgUrl);
    const blob = await resp.blob();
    const file = new File([blob], `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.jpg`, {
      type: blob.type || "image/jpeg"
    });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title, text });
      return;
    }

    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    btn.textContent = "✓ Foto descargada";
    setTimeout(() => {
      btn.textContent = "📸 Compartir / Bajar foto";
    }, 2500);
  } catch (err) {
    if (err && err.name === "AbortError") {
      return; // User cancelled native share sheet; do nothing
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadPersistedState();
  renderAllGrids();
  renderCombiner();
  renderCart();
  applyRouteFromHash();

  window.addEventListener("popstate", applyRouteFromHash);

  setInterval(() => {
    if (!state.reelPaused && state.activeTab === "inicio") {
      setReelSlide(state.reelIndex + 1);
    }
  }, 5500);

  document.getElementById("reelDots").addEventListener("click", (e) => {
    const dot = e.target.closest("[data-reel]");
    if (dot) setReelSlide(Number(dot.dataset.reel));
  });

  document.getElementById("reelToggle").addEventListener("click", (e) => {
    state.reelPaused = !state.reelPaused;
    document.getElementById("reelStage").classList.toggle("paused", state.reelPaused);
    e.currentTarget.textContent = state.reelPaused ? "Reanudar" : "Pausar";
  });

  document.addEventListener("click", (e) => {
    const tabBtn = e.target.closest("[data-tab]");
    if (tabBtn) {
      switchTab(tabBtn.dataset.tab);
      return;
    }
    const jumpCat = e.target.closest("[data-jump-cat]");
    if (jumpCat) {
      clearSearch();
      state.filter = jumpCat.dataset.jumpCat;
      document.querySelectorAll("#productFilters .filter-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.filter === state.filter);
      });
      renderAllGrids();
      switchTab("productos");
    }
  });

  document.getElementById("productFilters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    clearSearch();
    state.filter = btn.dataset.filter;
    document.querySelectorAll("#productFilters .filter-btn").forEach((b) => {
      b.classList.toggle("active", b === btn);
    });
    renderAllGrids();
  });

  document.getElementById("productSearch").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderAllGrids();
  });

  ["homeFeaturedGrid", "productGrid"].forEach((gridId) => {
    document.getElementById(gridId).addEventListener("click", (e) => {
      const target = e.target.closest("[data-action]");
      if (!target) return;
      const { action, id, size } = target.dataset;
      if (action === "select-size") {
        state.selectedSizes[id] = size;
        savePersistedState();
        renderAllGrids();
        renderCombiner();
      } else if (action === "buy-qr") {
        openQrModal({ type: "product", productId: id });
      } else if (action === "add-cart") {
        addToCart(id);
      } else if (action === "open-detail") {
        openDetailModal(id, "model");
      }
    });
  });

  document.getElementById("prevTopBtn").addEventListener("click", () => {
    state.comboTopIdx = (state.comboTopIdx - 1 + TOP_ITEMS.length) % TOP_ITEMS.length;
    renderCombiner();
  });
  document.getElementById("nextTopBtn").addEventListener("click", () => {
    state.comboTopIdx = (state.comboTopIdx + 1) % TOP_ITEMS.length;
    renderCombiner();
  });
  document.getElementById("prevBottomBtn").addEventListener("click", () => {
    state.comboBottomIdx = (state.comboBottomIdx - 1 + BOTTOM_ITEMS.length) % BOTTOM_ITEMS.length;
    renderCombiner();
  });
  document.getElementById("nextBottomBtn").addEventListener("click", () => {
    state.comboBottomIdx = (state.comboBottomIdx + 1) % BOTTOM_ITEMS.length;
    renderCombiner();
  });
  document.getElementById("randomLookBtn").addEventListener("click", () => {
    state.comboTopIdx = Math.floor(Math.random() * TOP_ITEMS.length);
    state.comboBottomIdx = Math.floor(Math.random() * BOTTOM_ITEMS.length);
    renderCombiner();
  });
  document.getElementById("panel-combinar").addEventListener("click", (e) => {
    const topThumb = e.target.closest("[data-pick-top]");
    if (topThumb) {
      state.comboTopIdx = Number(topThumb.dataset.pickTop);
      renderCombiner();
      return;
    }
    const botThumb = e.target.closest("[data-pick-bottom]");
    if (botThumb) {
      state.comboBottomIdx = Number(botThumb.dataset.pickBottom);
      renderCombiner();
      return;
    }
    const sizeBtn = e.target.closest("[data-combo-size]");
    if (sizeBtn) {
      state.selectedSizes[sizeBtn.dataset.comboSize] = sizeBtn.dataset.size;
      savePersistedState();
      renderCombiner();
      renderAllGrids();
    }
  });
  document.getElementById("buyComboQrBtn").addEventListener("click", () => {
    openQrModal({ type: "combo" });
  });
  document.getElementById("addComboCartBtn").addEventListener("click", () => {
    addToCart(TOP_ITEMS[state.comboTopIdx].id, false);
    addToCart(BOTTOM_ITEMS[state.comboBottomIdx].id, true);
  });

  document.getElementById("qrSizePills").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-modal-size]");
    if (!btn || state.qrContext?.type !== "product") return;
    state.selectedSizes[state.qrContext.productId] = btn.dataset.modalSize;
    savePersistedState();
    renderAllGrids();
    renderCombiner();
    refreshQrModal();
  });

  document.getElementById("paymentOptions").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-payment]");
    if (!btn) return;
    state.paymentMethod = btn.dataset.payment;
    refreshQrModal();
  });

  document.getElementById("sharePhotoBtn").addEventListener("click", (e) => {
    handleSharePhoto(e.currentTarget);
  });

  document.getElementById("detailContent").addEventListener("click", (e) => {
    const viewBtn = e.target.closest("[data-detail-view]");
    if (viewBtn) {
      openDetailModal(viewBtn.dataset.id, viewBtn.dataset.detailView, false);
      return;
    }
    const sizeBtn = e.target.closest("[data-detail-size]");
    if (sizeBtn) {
      state.selectedSizes[sizeBtn.dataset.id] = sizeBtn.dataset.detailSize;
      savePersistedState();
      renderAllGrids();
      renderCombiner();
      openDetailModal(sizeBtn.dataset.id, state.detailView, false);
      return;
    }
    const buyBtn = e.target.closest("[data-detail-buy]");
    if (buyBtn) {
      hideModal("detailModal");
      openQrModal({ type: "product", productId: buyBtn.dataset.detailBuy });
      return;
    }
    const cartBtn = e.target.closest("[data-detail-cart]");
    if (cartBtn) {
      hideModal("detailModal");
      addToCart(cartBtn.dataset.detailCart);
    }
  });

  document.getElementById("cartTrigger").addEventListener("click", () => showDrawer("cartDrawer"));
  document.getElementById("mobileCartBtn").addEventListener("click", () => showDrawer("cartDrawer"));
  document.getElementById("cartClose").addEventListener("click", () => hideDrawer("cartDrawer"));
  document.getElementById("mobileMenuBtn").addEventListener("click", () => showDrawer("mobileMenuDrawer"));
  document.getElementById("mobileMenuClose").addEventListener("click", () => hideDrawer("mobileMenuDrawer"));

  document.getElementById("cartDrawer").addEventListener("click", (e) => {
    if (e.target.id === "cartDrawer") hideDrawer("cartDrawer");
  });
  document.getElementById("mobileMenuDrawer").addEventListener("click", (e) => {
    if (e.target.id === "mobileMenuDrawer") hideDrawer("mobileMenuDrawer");
  });
  document.getElementById("cartItems").addEventListener("click", (e) => {
    const qtyBtn = e.target.closest("[data-qty-idx]");
    if (qtyBtn) {
      updateCartQty(Number(qtyBtn.dataset.qtyIdx), Number(qtyBtn.dataset.qtyDelta));
      return;
    }
    const btn = e.target.closest("[data-remove-cart]");
    if (btn) {
      state.cart.splice(Number(btn.dataset.removeCart), 1);
      savePersistedState();
      renderCart();
    }
  });

  document.getElementById("checkoutCartBtn").addEventListener("click", () => {
    hideDrawer("cartDrawer");
    openQrModal({ type: "cart" });
  });
  document.getElementById("generalQrBtn")?.addEventListener("click", () => {
    openQrModal({ type: "general" });
  });

  document.getElementById("qrModalClose").addEventListener("click", () => hideModal("qrModal"));
  document.getElementById("detailModalClose").addEventListener("click", () => hideModal("detailModal"));
  document.getElementById("qrModal").addEventListener("click", (e) => {
    if (e.target.id === "qrModal") hideModal("qrModal");
  });
  document.getElementById("detailModal").addEventListener("click", (e) => {
    if (e.target.id === "detailModal") hideModal("detailModal");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      hideModal("qrModal");
      hideModal("detailModal");
      hideDrawer("cartDrawer");
      hideDrawer("mobileMenuDrawer");
    }
  });
});
