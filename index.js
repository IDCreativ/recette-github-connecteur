// Calcule un montant TTC à partir d'un montant HT et d'un taux de TVA.
function ttc(ht, taux = 0.21) {
  return Math.round(ht * (1 + taux) * 100) / 100;
}

// Formate un montant en euros, avec deux décimales.
function formatEuros(montant) {
  return `${montant.toFixed(2)} €`;
}

module.exports = { ttc, formatEuros };
