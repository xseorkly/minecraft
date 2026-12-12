// Réglages de l'envoi au professeur.
// URL_ENVOI : l'adresse de l'application web Google Apps Script (elle finit par /exec).
// CLE : le même mot que la constante CLE du script Google (évite les envois au hasard).
// Tant que URL_ENVOI est vide, l'élève peut seulement télécharger son PDF.
window.CONFIG = {
  URL_ENVOI: "",
  CLE: "defis-minecraft"
};
