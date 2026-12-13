// CONFIGURACION DE COBROS Y BASE DE DATOS - FUNDACION DEPORTIVA ELITE (v14)
// Para conectar la tienda con tu Google Sheet 24/7 ($0.00):
// Pega abajo la URL "https://script.google.com/macros/s/.../exec" que te da Apps Script.

window.ELITE_CONFIG = {
  ruc: "1793226045001",
  correoOficial: "presidencia@fundacionelite.org",
  whatsappNumero: "593999999999", // Reemplazar al activar el chip oficial
  googleSheetsWebhookUrl: "https://script.google.com/macros/s/AKfycbxKWQrrqCVdiHzb6qBJl2g0IQCUNMBhrVeOp38YNaOw0KscBs1laXhPE3v3xNHtfBje/exec",
  banco: {
    titular: "FUNDACIÓN DEPORTIVA ÉLITE",
    entidad: "Cuenta Institucional Fundación Deportiva Élite",
    tipo: "Corriente / Ahorros",
    numero: "Se envía al confirmar la orden"
  },
  payphone: {
    activo: false,
    token: "",
    storeId: ""
  }
};
