// Réglages de l'envoi au professeur.
// URL_ENVOI : l'adresse de l'application web Google Apps Script (elle finit par /exec).
// CLE : le même mot que la constante CLE du script Google (évite les envois au hasard).
// Tant que URL_ENVOI est vide, l'élève peut seulement télécharger son PDF.
window.CONFIG = {
  URL_ENVOI: "https://script.google.com/macros/s/AKfycbxkRRFD2qOf1FX5sRZd1SW2RKwqBCCy7fhhCzNgcZJt9Jo6jeMFpjNci2mcpSElR_i8uQ/exec",
  CLE: "defis-minecraft"
};
