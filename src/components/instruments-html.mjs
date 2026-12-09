import { renderScene } from '../assets/scenes.mjs';

export function renderInstrument(instrumentId, lang, iconFn) {
  switch (instrumentId) {
    case 'inst1-portfolio':
      return renderStaticInstrument(
        'inst1-portfolio',
        iconFn('train-station-small'),
        t(lang, 'Aufgabe vor Ort und Beitrag zum Bahnsystem', 'Mission sur site et contribution au rail', 'Compito sul posto e contributo al sistema'),
        'scene-1-hub-cross-section',
        t(lang, 'Querschnitt eines Bahnknotens mit Bahnhof, betrieblichen Gebäuden, vermieteten Flächen und Arealen im Wandel', 'Coupe d’un nœud ferroviaire CFF', 'Sezione di un nodo ferroviario FFS'),
        lang
      );
    case 'inst2-process':
      return renderStaticInstrument(
        'inst2-process',
        iconFn('split-small'),
        t(lang, 'Eigentum und Planungsrecht: Eisenbahnrecht vs. Raumplanung', 'Propriété et droit applicable : droit ferroviaire vs aménagement', 'Proprietà e diritto applicabile: diritto ferroviario vs pianificazione'),
        'scene-4-workshop-transformation',
        t(lang, 'Gegenüberstellung von aktivem Betrieb (Eisenbahnrecht / BAV) und frei werdendem Areal (Raumplanung / Gemeinde und Kanton)', 'Comparaison entre exploitation active (droit ferroviaire / OFT) et aire libérée (aménagement / commune et canton)', 'Confronto tra esercizio attivo (diritto ferroviario / UFT) e area liberata (pianificazione / Comune e Cantone)'),
        lang
      );
    case 'inst2-housing':
      return renderStaticInstrument(
        'inst2-housing',
        iconFn('building-tree-small'),
        t(lang, 'Nutzungsmix am Gleis und drei Wohnmodelle', 'Mixité près des voies et trois modèles de logement', 'Mix lungo i binari e tre modelli abitativi'),
        'scene-3-housing-mix',
        t(lang, 'Wohn- und Nutzungsmix am Gleisrand mit Büro-Schallschutz, belebtem Erdgeschoss, ruhiger Wohnorientierung und drei Wohnmodellen', 'Mixité habitat et activités près des voies et trois modèles de logement', 'Mix abitativo e funzionale lungo i binari e tre modelli abitativi'),
        lang
      );
    case 'inst2-instruments':
      return renderStaticInstrument(
        'inst2-instruments',
        iconFn('leasehold-layers-small'),
        t(lang, 'Eigentumsschnitt «Boden vs. Gebäude»', 'Coupe « Sol vs bâtiment »', 'Sezione « Suolo vs edificio »'),
        'scene-7-leasehold-architecture',
        t(lang, 'Schematischer Vergleich von Halten, Baurecht sowie den Ausnahmen Partnerschaft und Verkauf', 'Comparaison schématique de la détention, du droit de superficie et des exceptions', 'Confronto schematico tra mantenimento, diritto di superficie ed eccezioni'),
        lang
      );
    case 'inst3-finance':
      return renderStaticInstrument(
        'inst3-finance',
        iconFn('finance-lanes-small'),
        t(lang, 'Erfolgsrechnung (ER) und Investitionsrechnung (IR)', 'Compte de résultat (CR) et compte d’investissements (CI)', 'Conto economico (CE) e conto investimenti (CI)'),
        'scene-8-finance-circuit',
        t(lang, 'Schematischer Finanzkreislauf von Mieterträgen über Aufwand zum Divisionsergebnis, getrennt von BIF-Mitteln', 'Circuit financier schématique séparé du FIF', 'Circuito finanziario schematico separato dal FIF'),
        lang
      );
    case 'timeline-history':
      return renderTimelineHistory(lang, iconFn);
    default:
      return '';
  }
}

function t(lang, de, fr, it) {
  return lang === 'fr' ? fr : lang === 'it' ? it : de;
}

function renderStaticInstrument(id, iconHtml, title, sceneId, caption, lang) {
  return `
    <div class="instrument-stage" data-instrument="${id}">
      <div class="instrument-header-row">
        <h2 class="instrument-title">${iconHtml} ${title}</h2>
      </div>
      <figure class="scene-stage">
        ${renderScene(sceneId, caption, lang)}
        <figcaption class="scene-caption">ⓘ ${caption}</figcaption>
      </figure>
    </div>
  `;
}

function renderTimelineHistory(lang, iconFn) {
  const caption = t(
    lang,
    'Entwicklungslinien seit 1998/1999 auf den drei Spuren Organisation, Finanzen und Strategie',
    'Évolution depuis 1998/1999 sur les trois axes organisation, finances et stratégie',
    'Evoluzione dal 1998/1999 sui tre assi organizzazione, finanze e strategia'
  );
  return `
    <div class="instrument-stage" data-instrument="timeline-history">
      <div class="instrument-header-row">
        <h2 class="instrument-title">${iconFn('source-verified-small')} ${t(lang, 'Entwicklung seit 1998/1999 auf drei Spuren', 'Évolution depuis 1998/1999 sur trois axes', 'Evoluzione dal 1998/1999 su tre assi')}</h2>
      </div>
      <div class="pre1998-anchor">
        <strong>${t(lang, 'Vor 1998/1999 (Ausgangspunkt):', 'Avant 1998/1999 (point de départ) :', 'Prima del 1998/1999 (punto di partenza):')}</strong>
        <span>${t(lang, 'Historisch gewachsener Bodenbestand aus den Anforderungen des Eisenbahnsystems', 'Patrimoine foncier historique issu des exigences du système ferroviaire', 'Patrimonio fondiario storico nato dalle esigenze del sistema ferroviario')}</span>
        <a href="../#herkunft">${t(lang, '→ Vorgeschichte: Herkunft des Bodens', '→ Voir : origine du foncier', '→ Vedi: origine del patrimonio fondiario')}</a>
      </div>
      <figure class="scene-stage">
        ${renderScene('scene-10-evolution-arc', caption, lang)}
        <figcaption class="scene-caption">ⓘ ${caption}</figcaption>
      </figure>
    </div>
  `;
}
