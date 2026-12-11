// MOTOR DE CARRITO Y CATALOGO OFICIAL (BLANCO Y AZUL) - FUNDACION DEPORTIVA ELITE
window.ELITE_PRODUCTS = [
  {
    id: "kit-spdp-0055",
    nombre: "Kit Exprés SPDP-0055-R (Datos de Salud Ecuador)",
    categoria: "cumplimiento",
    etiqueta: "Digital · Entrega inmediata",
    precio: 49.00,
    imagen: "assets/prod-normativo.jpg",
    resumen: "Guía práctica, matriz de riesgos y plantillas listas para cumplir la Resolución SPDP-SPD-2026-0055-R en clínicas, clubes y gimnasios.",
    impacto: "Financia 2 becas deportivas comunitarias en Quito."
  },
  {
    id: "auditoria-url-lofc",
    nombre: "Auditoría Ética Defensiva por URL (LOFC + LOPDP)",
    categoria: "cumplimiento",
    etiqueta: "Servicio Profesional · 48 h",
    precio: 79.00,
    imagen: "assets/prod-normativo.jpg",
    resumen: "Diagnóstico externo no intrusivo de cabeceras de seguridad, SSL, aviso de privacidad y brechas bajo LOFC 2026 y LOPDP.",
    impacto: "Sostiene equipamiento de escuelas formativas."
  },
  {
    id: "guia-sri-2027",
    nombre: "Guía Tributaria SRI 2027 (Transporte y Retenciones)",
    categoria: "cumplimiento",
    etiqueta: "Digital · PDF Actualizado",
    precio: 19.00,
    imagen: "assets/prod-normativo.jpg",
    resumen: "Resumen operativo de la Res. NAC-DGERCGC26-00000028 (0% / 1% transporte comercial) y tabla práctica de retenciones vigentes.",
    impacto: "Aporta a talleres técnicos juveniles."
  },
  {
    id: "camiseta-dryfit-blanca",
    nombre: "Camiseta Oficial Dry-Fit Élite (Blanco / Azul)",
    categoria: "deporte",
    etiqueta: "Físico · Tallas S a XL",
    precio: 25.00,
    imagen: "assets/revista-catalogo-blanco.jpg",
    resumen: "Tela técnica respirable en blanco puro con costuras en azul institucional, diseñada para entrenamiento en altura en Quito.",
    impacto: "Aporte directo al Proyecto Integral FÉ."
  },
  {
    id: "termo-acero-750",
    nombre: "Termo Térmico Acero Inoxidable Élite 750 ml",
    categoria: "deporte",
    etiqueta: "Físico · Frío 24 h / Calor 12 h",
    precio: 22.00,
    imagen: "assets/revista-catalogo-blanco.jpg",
    resumen: "Acero inoxidable grado alimenticio doble pared en acabado blanco mate con tapa azul real, libre de BPA.",
    impacto: "Apoya hidratación en torneos barriales."
  },
  {
    id: "gorra-ultraligera",
    nombre: "Gorra Deportiva Ultraligera Azul Marino",
    categoria: "deporte",
    etiqueta: "Físico · Protección UV",
    precio: 16.00,
    imagen: "assets/revista-catalogo-blanco.jpg",
    resumen: "Diseño ergonómico de secado rápido ideal para caminatas, ciclismo y entrenamientos al aire libre.",
    impacto: "Impulsa rutas seguras de senderismo."
  },
  {
    id: "combo-entrenamiento",
    nombre: "Combo Entrenamiento Élite (Camiseta + Termo + Guía)",
    categoria: "deporte",
    etiqueta: "Combo Ahorro · Envío Ecuador",
    precio: 54.00,
    imagen: "assets/revista-catalogo-blanco.jpg",
    resumen: "Paquete completo con Camiseta Dry-Fit, Termo Térmico 750 ml y Guía Digital de Nutrición Deportiva en Altura.",
    impacto: "Equipa con indumentaria a un joven atleta."
  },
  {
    id: "devocional-fe-deporte",
    nombre: "Biblia y Devocional Deportivo Ilustrado (Fé y Deporte)",
    categoria: "fe",
    etiqueta: "Digital / Imprimible · Familia",
    precio: 12.00,
    imagen: "assets/prod-devocional.jpg",
    resumen: "Lecturas diarias de esperanza, disciplina y valores cristianos aplicadas al deporte para niños, jóvenes y familias.",
    impacto: "Financia entregas gratuitas de Biblias en barrios."
  }
];

const CART_KEY = "fde_carrito_v3";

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
  if (!prod) return;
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
      <div class="flex items-center gap-3 p-3 rounded-2xl bg-[#F5F8FC] border border-blue-100">
        <img src="${item.imagen}" alt="${item.nombre}" class="w-16 h-16 rounded-xl object-cover border border-blue-200">
        <div class="flex-1 min-w-0">
          <div class="text-sm font-semibold text-[#0D1F3C] truncate">${item.nombre}</div>
          <div class="text-xs text-[#2563EB] font-bold">$${item.precio.toFixed(2)} USD</div>
        </div>
        <div class="flex items-center gap-1.5">
          <button onclick="changeQty('${item.id}', -1)" class="w-7 h-7 rounded-lg bg-white border border-slate-200 hover:bg-blue-50 text-[#0D1F3C] font-bold">-</button>
          <span class="w-6 text-center text-sm font-bold text-[#0D1F3C]">${item.qty}</span>
          <button onclick="changeQty('${item.id}', 1)" class="w-7 h-7 rounded-lg bg-[#1B3B6F] hover:bg-[#0D1F3C] text-white font-bold">+</button>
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

  if (method === "payphone") {
    if (cfg.payphone && cfg.payphone.activo && cfg.payphone.token && cfg.payphone.storeId) {
      statusBox.innerHTML = `<div class="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-[#0D1F3C] text-xs">Conectando con PayPhone Ecuador para la orden <strong>${orden}</strong> por <strong>$${total.toFixed(2)} USD</strong>...</div>`;
      statusBox.classList.remove("hidden");
      return;
    }
    statusBox.innerHTML = `<div class="p-3.5 rounded-xl bg-[#F5F8FC] border border-blue-200 text-[#0D1F3C] text-xs leading-relaxed">
      <strong>Orden ${orden} lista para PayPhone ($${total.toFixed(2)} USD):</strong><br>
      Cuando actives tu cuenta en PayPhone Business, pega tu <code>token</code> y <code>storeId</code> en <code>payphone-config.js</code> y cambia <code>activo: true</code> para habilitar cobros automáticos con tarjeta y diferidos de 3 a 12 meses.
    </div>`;
    statusBox.classList.remove("hidden");
    return;
  }

  if (method === "transferencia") {
    statusBox.innerHTML = `<div class="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-[#0D1F3C] text-xs leading-relaxed">
      <strong>Transferencia Bancaria Directa (0% comisión) · Orden ${orden}</strong><br>
      Titular: <strong>${cfg.banco?.titular || "FUNDACIÓN DEPORTIVA ÉLITE"}</strong> · RUC: <strong>${cfg.ruc || "1793226045001"}</strong><br>
      Monto exacto: <strong>$${total.toFixed(2)} USD</strong><br>
      Envía el comprobante con tu código <strong>${orden}</strong> a <strong>${cfg.correoOficial}</strong> para emitir tu factura electrónica SRI y liberar tu entrega.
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
