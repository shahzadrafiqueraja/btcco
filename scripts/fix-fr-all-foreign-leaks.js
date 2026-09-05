const fs = require('fs');
const path = require('path');

const FR_TOOLS_DIR = path.join(__dirname, '..', 'src', 'app', 'fr', 'outils');
const dirs = fs.readdirSync(FR_TOOLS_DIR, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);

console.log(`Fixing foreign leaks in French tools across all ${dirs.length} folders...`);

dirs.forEach(slug => {
  const clientPath = path.join(FR_TOOLS_DIR, slug, 'client.tsx');
  if (fs.existsSync(clientPath)) {
    let content = fs.readFileSync(clientPath, 'utf-8');

    // Spanish advertisement leak
    content = content.replace(/>Publicidad</g, '>Publicité<');
    content = content.replace(/Publicidad\b/g, 'Publicité');

    // Spanish / German financial terms
    content = content.replace(/GANANCIA NETA TOTAL/g, 'GAIN NET TOTAL');
    content = content.replace(/PÉRDIDA NETA TOTAL/g, 'PERTE NETTE TOTALE');
    content = content.replace(/>Pérdida</g, '>Perte<');
    content = content.replace(/Pérdida máxima/gi, 'Perte maximale');
    content = content.replace(/Pérdida Máxima/gi, 'Perte maximale');
    content = content.replace(/Ganancia Total/g, 'Gain total');
    content = content.replace(/Ganancia Diaria/g, 'Gain quotidien');
    content = content.replace(/Ganancia Mensuel/g, 'Gain mensuel');
    content = content.replace(/Ganancia Potencial/g, 'Gain potentiel');
    content = content.replace(/\+25% de ganancia/g, '+25% de gain');
    content = content.replace(/\+50% de ganancia/g, '+50% de gain');
    content = content.replace(/de ganancia/g, 'de gain');
    content = content.replace(/Taille de position Recomendado/g, 'Taille de position recommandée');
    content = content.replace(/bajo la entrada/g, "sous le prix d'entrée");
    content = content.replace(/sobre la entrada/g, "au-dessus du prix d'entrée");
    content = content.replace(/Kontoguthaben \(\$ USD\)/g, 'Solde du compte ($ USD)');
    content = content.replace(/>Liquidiert</g, '>Liquidé<');
    content = content.replace(/>Abstand</g, '>Distance<');
    content = content.replace(/Liq\.-Kurs/g, 'Prix Liq.');
    content = content.replace(/Dein Prix d'entrée \(achat\)/g, "Votre prix d'entrée");
    content = content.replace(/Prix de liquidation nach Levierstufen/g, 'Prix de liquidation par niveau de levier');
    content = content.replace(/Liquidation Price \(\{direction\}\)/g, "Prix de liquidation ({direction === 'long' ? 'Long' : 'Short'})");
    content = content.replace(/\{liqDistance\.toFixed\(2\)\}% away from entry/g, "{liqDistance.toFixed(2)}% du prix d'entrée");
    content = content.replace(/HIGH RISK/g, 'RISQUE ÉLEVÉ');
    content = content.replace(/Trade Setup/g, 'Configuration du Trade');
    content = content.replace(/Trade Parameters/g, 'Paramètres du Trade');
    content = content.replace(/Risk per trade:/g, 'Risque par trade :');
    content = content.replace(/HIGH/g, 'ÉLEVÉ');
    content = content.replace(/MODERATE/g, 'MODÉRÉ');
    content = content.replace(/SAFE/g, 'SÉCURISÉ');
    content = content.replace(/Stop Distance/g, 'Distance au Stop');
    content = content.replace(/Target Distance/g, "Distance à l'Objectif");
    content = content.replace(/Risk:Reward Ratio/g, 'Ratio Risque / Rendement');
    content = content.replace(/⚠️ Risk:Reward below 1:2\. Most traders only take trades with at least 1:2 R:R\./g, "⚠️ Ratio Risque / Rendement inférieur à 1:2. La plupart des traders avisés n'entrent qu'avec un ratio minimal de 1:2.");
    content = content.replace(/✓ Good Risk:Reward ratio\. You risk \$1 to potentially make \$\{riskReward\.toFixed\(2\)\}\./g, "✓ Bon ratio Risque / Rendement. Vous risquez 1 $ pour un gain potentiel de ${riskReward.toFixed(2)} $.");
    content = content.replace(/Taille de position según Niveles de Riesgo \(\$\{account\.toLocaleString\(\)\} account\)/g, "Taille de position selon les niveaux de risque (Compte de ${account.toLocaleString()} $)");
    content = content.replace(/Risk %/g, 'Risque (%)');
    content = content.replace(/\(\{risk\}% of account\)/g, '({risk}% du capital)');
    content = content.replace(/Crypto Calculadora de Taille de position/g, 'Calculateur de Taille de Position Crypto');
    content = content.replace(/Calculer the exact position size for any crypto trade based on your account balance and risk tolerance\. This is a TradingView Pro feature — free here\./g, "Calculez la taille de position exacte pour tout trade crypto selon votre capital et votre tolérance au risque. Fonctionnalité TradingView Pro — 100% gratuite ici.");
    content = content.replace(/\{isProfitable \? `✅ Estás un \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% en ganancia` : `📉 Need \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% more to break even`\}/g, "{isProfitable ? `✅ Vous êtes à +${fmt(Math.abs(breakEvenDist), 1)}% de profit` : `📉 Encore ${fmt(Math.abs(breakEvenDist), 1)}% pour atteindre le seuil de rentabilité`}");

    fs.writeFileSync(clientPath, content, 'utf-8');
  }
});

console.log('Finished updating French client tools.');
