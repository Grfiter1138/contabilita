// Versione web/iPhone: parte vuota (nessun dato personale nel sito).
// I dati arrivano dal Mac con Impostazioni → "Unisci da file".
// u:-1 = configurazione provvisoria: all'unione vince sempre quella del Mac.
window.SEED = (function(){
  const y = String(new Date().getFullYear());
  const c = (id, name, color, kind) => ({id, name, kind: kind || 'spesa', budgetYear: 0, pertinenza: true, color});
  return {version: 2, blank: true, settings: {}, months: {}, expenses: [], deleted: {},
    years: {[y]: {u: -1, startBalance: 0, defaultRate: 0.85, realSalaryMonthly: 0, fixedTemplate: [],
      categories: [c('auto','Auto','#2a78d6'), c('abbigliamento','Abbigliamento','#9b59b6'), c('altro','Altro','#7f8c8d'),
        c('casa','Casa','#d9822b'), c('sport','Sport','#27ae60'), c('weekend','Week end','#e0567a'),
        c('alessandro','Figli','#16a2b8'), c('entrate','Entrate extra','#2e9e5b','entrata')]}}};
})();
