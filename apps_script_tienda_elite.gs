// CONECTOR 24/7 TIENDA OFICIAL -> GOOGLE SHEETS ($0.00)
// Fundacion Deportiva Elite | RUC 1793226045001 | Quito, Ecuador
// Pegar en: Extensiones -> Apps Script -> Guardar -> Implementar -> Nueva implementacion -> Aplicacion web
// Ejecutar como: Yo | Quien tiene acceso: Cualquier persona

function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("Pedidos_Tienda") || ss.getSheets()[0];
    var data = JSON.parse(e.postData.contents || "{}");

    var fechaEc = Utilities.formatDate(new Date(), "America/Guayaquil", "yyyy-MM-dd HH:mm:ss");
    sheet.appendRow([
      fechaEc,
      data.orden || "",
      data.cliente || "Cliente Élite",
      data.ruc || "Consumidor Final",
      data.correo || "",
      data.detalle || "",
      Number(data.total || 0),
      data.metodo || "transferencia",
      data.lopdp || "SI",
      "Pendiente HITL",
      "",
      "Pendiente",
      "Ingresado automáticamente desde fundacionelite.org"
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
