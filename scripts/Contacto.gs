function doPost(e) {
  const { nombre = '', nivel, clase, objetivo = '' } = e.parameter;
  if (!nombre.trim() || nombre.length > 120 || objetivo.length > 2000 ||
      !['Estoy empezando', 'Inicial', 'Intermedio', 'Avanzado'].includes(nivel) ||
      !['Individual', 'Grupal', 'Quiero asesoría'].includes(clase)) {
    return ContentService.createTextOutput('invalid');
  }

  const libro = SpreadsheetApp.openById('1hwdwin3OtOzgBzP9T5kp26ZTmsfI94UtZ8ZmZht6I64');
  const hoja = libro.getSheetByName('Envíos');
  const texto = valor => /^[=+@'-]/.test(valor.trim()) ? "'" + valor.trim() : valor.trim();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (libro.getSpreadsheetTimeZone() !== 'America/Bogota') libro.setSpreadsheetTimeZone('America/Bogota');
    hoja.appendRow([new Date(), texto(nombre), nivel, clase, texto(objetivo)]);
    hoja.getRange(hoja.getLastRow(), 1).setNumberFormat('dd/mm/yyyy hh:mm:ss');
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('ok');
}
