// MOTOR DE CARRITO Y CATALOGO OFICIAL v14 (SOLO INTANGIBLES REALES Y MERCHANDISING) - FUNDACION DEPORTIVA ELITE
// Regla operativa y tributaria: se muestran unicamente productos intangibles reales y merchandising oficial
// que la Fundacion puede entregar con respaldo verificable. Todos quedan en estado "Proximamente (SRI)"
// hasta completar la actualizacion de las 3 actividades CIIU complementarias ante el SRI esta semana.
// Kit SPDP-0052-R: en suspenso (HITL). Pestana Comida: excluida hasta contar con convenios escritos.

window.ELITE_PRODUCTS = [
  {
    id: "kit-spdp-0055",
    nombre: "Kit Exprés SPDP-0055-R (Datos de Salud Ecuador)",
    categoria: "cumplimiento",
    etiqueta: "Intangible · Próximamente (CIIU M70200401)",
    precio: 49.00,
    disponible: false,
    imagen: "prod-normativo.jpg?v=14",
    resumen: "Guía práctica, matriz de riesgos y plantillas listas para cumplir la Res. SPDP-SPD-2026-0055-R en centros médicos y deportivos. Habilitación inmediata tras actualizar el RUC.",
    impacto: "Financiará becas deportivas comunitarias en Quito."
  },
  {
    id: "auditoria-url-lofc",
    nombre: "Auditoría Ética Defensiva por URL (LOFC + LOPDP)",
    categoria: "cumplimiento",
    etiqueta: "Intangible · Próximamente (CIIU M70200401)",
    precio: 79.00,
    disponible: false,
    imagen: "prod-auditoria-url.jpg?v=14",
    resumen: "Diagnóstico externo no intrusivo de cabeceras de seguridad, certificado SSL y brechas LOFC/LOPDP con informe ejecutivo en PDF. Disponible tras actualizar el RUC.",
    impacto: "Sostendrá equipamiento de escuelas formativas."
  },
  {
    id: "guia-tributaria-sri-2027",
    nombre: "Guía Práctica Incentivo Tributario Deportivo 150% (SRI / UNIT)",
    categoria: "cumplimiento",
    etiqueta: "Intangible · Próximamente (CIIU M70200401)",
    precio: 29.00,
    disponible: false,
    imagen: "prod-guia-sri.jpg?v=14",
    resumen: "Manual ejecutivo y plantilla de cálculo para empresas que aplican la deducción adicional del 150% en Impuesto a la Renta en Ecuador. Disponible tras actualizar el RUC.",
    impacto: "Impulsará la gestión de alianzas del Proyecto Integral FÉ."
  },
  {
    id: "devocional-fe-deporte",
    nombre: "Biblia y Devocional Deportivo Ilustrado (Fé y Deporte)",
    categoria: "fe",
    etiqueta: "Intangible / Editorial · Próximamente (CIIU G47910001)",
    precio: 12.00,
    disponible: false,
    imagen: "prod-devocional.jpg?v=14",
    resumen: "Lecturas diarias de esperanza, disciplina y valores cristianos aplicadas al deporte para familias, entrenadores y atletas. Disponible tras actualizar el RUC.",
    impacto: "Financiará entregas gratuitas de Biblias en barrios de Quito."
  },
  {
    id: "camiseta-dryfit-blanca",
    nombre: "Camiseta Oficial Dry-Fit Élite (Blanco / Azul Marino)",
    categoria: "deporte",
    etiqueta: "Merchandising · Próximamente (CIIU G47910001)",
    precio: 25.00,
    disponible: false,
    imagen: "prod-camiseta.jpg?v=14",
    resumen: "Tela técnica respirable en blanco puro y azul marino institucional con logotipo oficial de Fundación Deportiva Élite. Disponible tras actualizar el RUC.",
    impacto: "Aporte directo al Proyecto Integral FÉ."
  },
  {
    id: "termo-acero-750",
    nombre: "Termo Térmico Acero Inoxidable Élite 750 ml",
    categoria: "deporte",
    etiqueta: "Merchandising · Próximamente (CIIU G47910001)",
    precio: 22.00,
    disponible: false,
    imagen: "prod-termo.jpg?v=14",
    resumen: "Acero inoxidable grado alimenticio doble pared en acabado blanco mate y azul marino, libre de BPA. Disponible tras actualizar el RUC.",
    impacto: "Apoyará hidratación en torneos barriales."
  },
  {
    id: "gorra-oficial-elite",
    nombre: "Gorra Deportiva Oficial Élite (Azul Marino)",
    categoria: "deporte",
    etiqueta: "Merchandising · Próximamente (CIIU G47910001)",
    precio: 18.00,
    disponible: false,
    imagen: "prod-gorra.jpg?v=14",
    resumen: "Gorra deportiva estructurada de secado rápido en azul marino sobrio con bordado blanco oficial. Disponible tras actualizar el RUC.",
    impacto: "Sostendrá indumentaria para atletas juveniles."
  }
];

const CART_KEY = "fde_carrito_v14";

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); }
  catch (e) { return []; }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartUI();
}

function addToCart(productId) {
  const prod = window.ELITE_PRODUCTS.find(p => p.id === productId);
  if (!prod || !prod.disponible) return;
  const cart = getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) existing.qty += 1;
  else cart.push({ id: prod.id, nombre: prod.nombre, precio: prod.precio, imagen: prod.imagen, qty: 1 });
  saveCart(cart);
  openCartDrawer();
}

function changeQty(productId, delta) {
  let cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== productId);
  saveCart(cart);
}

function clearCart() { saveCart([]); }

function getOrderCode() {
  const d = new Date();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `FDE-TDA-${d.getFullYear()}-${rand}`;
}

function updateCartUI() {
  const cart = getCart();
  const count = cart.reduce((acc, i) => acc + i.qty, 0);
  const total = cart.reduce((acc, i) => acc + i.precio * i.qty, 0);

  document.querySelectorAll("[data-cart-count]").forEach(el => {
    el.textContent = count;
    el.classList.toggle("hidden", count === 0);
  });

  const listEl = document.getElementById("cart-items-list");
  const totalEl = document.getElementById("cart-total-value");
  const emptyEl = document.getElementById("cart-empty-state");
  const checkoutArea = document.getElementById("cart-checkout-area");
  if (!listEl) return;

  if (cart.length === 0) {
    listEl.innerHTML = "";
    if (emptyEl) emptyEl.classList.remove("hidden");
    if (checkoutArea) checkoutArea.classList.add("hidden");
  } else {
    if (emptyEl) emptyEl.classList.add("hidden");
    if (checkoutArea) checkoutArea.classList.remove("hidden");
    listEl.innerHTML = cart.map(item => `
      <div class="flex items-center gap-3 p-3 rounded-xl bg-[#F4F6FA] border border-[#D6DFEC]">
        <img src="${item.imagen}" alt="${item.nombre}" class="w-16 h-16 rounded-lg object-cover border border-[#D6DFEC]">
        <div class="flex-1 min-w-0">
          <div class="text-sm font-semibold text-[#0B1B34] truncate">${item.nombre}</div>
          <div class="text-xs text-[#163056] font-bold">$${item.precio.toFixed(2)} USD</div>
        </div>
        <div class="flex items-center gap-1.5">
          <button onclick="changeQty('${item.id}', -1)" class="w-7 h-7 rounded-lg bg-white border border-[#D6DFEC] hover:bg-[#EDF1F7] text-[#0B1B34] font-bold">-</button>
          <span class="w-6 text-center text-sm font-bold text-[#0B1B34]">${item.qty}</span>
          <button onclick="changeQty('${item.id}', 1)" class="w-7 h-7 rounded-lg bg-[#163056] hover:bg-[#0B1B34] text-white font-bold">+</button>
        </div>
      </div>
    `).join("");
  }

  if (totalEl) totalEl.textContent = `$${total.toFixed(2)} USD`;
}

function openCartDrawer() {
  document.getElementById("cart-drawer")?.classList.remove("translate-x-full");
  document.getElementById("cart-backdrop")?.classList.remove("hidden");
  updateCartUI();
}

function closeCartDrawer() {
  document.getElementById("cart-drawer")?.classList.add("translate-x-full");
  document.getElementById("cart-backdrop")?.classList.add("hidden");
}


function sendOrderToGoogleSheets(orderPayload) {
  const url = (window.ELITE_CONFIG && window.ELITE_CONFIG.googleSheetsWebhookUrl || "").trim();
  if (!url) return;
  try {
    fetch(url, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(orderPayload)
    }).catch(() => {});
  } catch (e) {}
}

function submitCheckout(method) {
  const cart = getCart();
  if (cart.length === 0) return;

  const consent = document.getElementById("lopdp-consent");
  if (consent && !consent.checked) {
    alert("Por favor marca la casilla de consentimiento LOPDP para emitir tu factura electrónica SRI.");
    return;
  }

  const nombre = (document.getElementById("buyer-name")?.value || "").trim() || "Cliente Élite";
  const ruc = (document.getElementById("buyer-ruc")?.value || "").trim() || "Consumidor Final";
  const correo = (document.getElementById("buyer-email")?.value || "").trim() || "Sin correo";
  const total = cart.reduce((acc, i) => acc + i.precio * i.qty, 0);
  const orden = getOrderCode();
  const detalle = cart.map(i => `- ${i.qty}x ${i.nombre} ($${(i.precio * i.qty).toFixed(2)})`).join("\n");
  const statusBox = document.getElementById("checkout-status");
  const cfg = window.ELITE_CONFIG || {};
  sendOrderToGoogleSheets({
    orden,
    cliente: nombre,
    ruc,
    correo,
    detalle: detalle.replace(/\n/g, " | "),
    total: Number(total.toFixed(2)),
    metodo: method,
    lopdp: "SI"
  });

  if (method === "payphone") {
    if (cfg.payphone && cfg.payphone.activo && cfg.payphone.token && cfg.payphone.storeId) {
      statusBox.innerHTML = `<div class="p-3.5 rounded-xl bg-[#EDF1F7] border border-[#D6DFEC] text-[#0B1B34] text-xs">Conectando con PayPhone Ecuador para la orden <strong>${orden}</strong> por <strong>$${total.toFixed(2)} USD</strong>...</div>`;
      statusBox.classList.remove("hidden");
      return;
    }
    statusBox.innerHTML = `<div class="p-3.5 rounded-xl bg-[#F4F6FA] border border-[#D6DFEC] text-[#0B1B34] text-xs leading-relaxed">
      <strong>Orden ${orden} lista para PayPhone ($${total.toFixed(2)} USD):</strong><br>
      Una vez activada la cuenta institucional de PayPhone Business, ingresa <code>token</code> y <code>storeId</code> en <code>payphone-config.js</code> y cambia <code>activo: true</code>.
    </div>`;
    statusBox.classList.remove("hidden");
    return;
  }

  if (method === "transferencia") {
    statusBox.innerHTML = `<div class="p-3.5 rounded-xl bg-[#EDF1F7] border border-[#D6DFEC] text-[#0B1B34] text-xs leading-relaxed">
      <strong>Transferencia Bancaria Directa (0% comisión) · Orden ${orden}</strong><br>
      Titular: <strong>${cfg.banco?.titular || "FUNDACIÓN DEPORTIVA ÉLITE"}</strong> · RUC: <strong>${cfg.ruc || "1793226045001"}</strong><br>
      Monto exacto: <strong>$${total.toFixed(2)} USD</strong><br>
      Envía el comprobante con tu código <strong>${orden}</strong> a <strong>${cfg.correoOficial || "fundaciondeportivaelite@gmail.com"}</strong> para emitir tu factura electrónica SRI.
    </div>`;
    statusBox.classList.remove("hidden");
    return;
  }

  const msg = encodeURIComponent(
    `Hola Fundación Deportiva Élite, deseo confirmar mi pedido ${orden}:\n${detalle}\nTotal: $${total.toFixed(2)} USD\nNombre/Razón Social: ${nombre}\nCédula/RUC: ${ruc}\nCorreo para factura SRI: ${correo}\nAutorizo el tratamiento de datos bajo LOPDP. Fé y Deporte.`
  );
  const wa = (cfg.whatsappNumero || "593999999999").replace(/[^0-9]/g, "");
  window.open(`https://wa.me/${wa}?text=${msg}`, "_blank", "noopener");
}

document.addEventListener("DOMContentLoaded", updateCartUI);
