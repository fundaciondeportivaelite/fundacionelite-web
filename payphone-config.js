// CONFIGURACION DE PAGOS Y CONTACTO - FUNDACION DEPORTIVA ELITE
// Edita estos datos una sola vez para activar PayPhone Business, WhatsApp y Transferencia Bancaria.
window.ELITE_CONFIG = {
  organizacion: "Fundación Deportiva Élite",
  ruc: "1793226045001",
  ciudad: "Quito, Ecuador",
  whatsappNumero: "593999999999", // Reemplazar con el WhatsApp oficial de ventas (sin +, con 593)
  correoOficial: "fundaciondeportivaelite@gmail.com",
  banco: {
    entidad: "Cuenta Oficial Fundación Deportiva Élite (Configurar Banco)",
    tipo: "Cuenta Corriente / Ahorros",
    numero: "Pendiente de colocar número oficial",
    titular: "FUNDACIÓN DEPORTIVA ÉLITE",
    ruc: "1793226045001"
  },
  // PAYPHONE BUSINESS ECUADOR (Costo fijo $0.00/mes - Comisión 5% + IVA solo cuando vendes)
  // 1. Crea tu cuenta en https://payphone.app/soluciones/boton-de-pago con el RUC 1793226045001
  // 2. En PayPhone Developer copia tu Token y Store ID y pégalos abajo.
  // 3. Cambia activo: false a activo: true.
  payphone: {
    activo: false,
    token: "",
    storeId: "",
    enlacePagoRapido: "https://payphone.app/soluciones/boton-de-pago"
  }
};
