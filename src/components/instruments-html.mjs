import { renderScene } from '../assets/scenes.mjs';

export function renderInstrument(instrumentId, lang, iconFn, openDeepDive = true) {
  switch (instrumentId) {
    case 'inst1-portfolio':
      return renderInstrument1Portfolio(lang, iconFn, openDeepDive);
    case 'inst1-station':
      return renderInstrument1Station(lang, iconFn, openDeepDive);
    case 'inst2-process':
      return renderInstrument2Process(lang, iconFn, openDeepDive);
    case 'inst2-housing':
      return renderInstrument2Housing(lang, iconFn, openDeepDive);
    case 'inst2-instruments':
      return renderInstrument2Comp(lang, iconFn, openDeepDive);
    case 'inst3-finance':
      return renderInstrument3Finance(lang, iconFn, openDeepDive);
    case 'inst4-governance':
      return renderInstrument4Governance(lang, iconFn, openDeepDive);
    case 'timeline-history':
      return renderTimelineHistory(lang, iconFn, openDeepDive);
    default:
      return '';
  }
}

function t(lang, de, fr, it) {
  return lang === 'fr' ? fr : lang === 'it' ? it : de;
}

function focusLabel(lang) {
  return `<span class="pills-focus-label">${t(lang, 'Grafik-Fokus:', 'Focus graphique :', 'Focus grafico:')}</span>`;
}

function openAttr(openDeepDive) {
  return openDeepDive ? 'open' : '';
}

function renderInstrument1Portfolio(lang, iconFn, openDeepDive) {
  const zonesById = {
    operation: {
      id: 'operation',
      label: t(lang, 'Bahnbetrieb', 'Exploitation', 'Esercizio'),
      task: t(lang, 'Bahnbetrieb unterstützen', 'Soutenir l’exploitation ferroviaire', 'Sostenere l’esercizio ferroviario'),
      example: t(lang, 'Werkstätten, Betriebs- und Technikgebäude (Gleise: SBB Infrastruktur)', 'Ateliers, bâtiments techniques (voies : CFF Infrastructure)', 'Officine, edifici tecnici (binari: FFS Infrastruttura)'),
      category: t(lang, 'Betriebsobjekt', 'Objet d’exploitation', 'Oggetto d’esercizio'),
      outsideIn: t(lang, 'Bahnbetrieb: Hält Züge und Bahnbetrieb technisch am Laufen (Werkstätten, Unterhalts- und Technikbauten).', 'Exploitation : Assure la maintenance des trains et l’exploitation technique (ateliers et bâtiments techniques).', 'Esercizio: Mantiene operativi treni ed esercizio ferroviario (officine ed edifici tecnici).')
    },
    reserve: {
      id: 'reserve',
      label: t(lang, 'Reserve', 'Réserve', 'Riserva'),
      task: t(lang, 'Reserven sichern', 'Préserver les réserves', 'Tutelare le riserve'),
      example: t(lang, 'Grundstücke und Rechte für künftige Bahnanforderungen', 'Terrains et droits pour les besoins futurs du rail', 'Terreni e diritti per esigenze ferroviarie future'),
      category: t(lang, 'Je nach Zweck (Betriebs- oder Entwicklungsobjekt)', 'Selon le but (objet d’exploitation ou de développement)', 'Secondo lo scopo (oggetto d’esercizio o di sviluppo)'),
      outsideIn: t(lang, 'Reserve: Hält Flächen entlang der Gleise für künftige Bahnausbauten frei (Vorrang für den langfristigen Bahnbedarf).', 'Réserve : Préserve des terrains le long des voies pour de futures extensions ferroviaires.', 'Riserva: Mantiene libere superfici lungo i binari per futuri ampliamenti ferroviari.')
    },
    infra: {
      id: 'infra',
      label: t(lang, 'Gleise = Infrastruktur', 'Voies = Infrastructure', 'Binari = Infrastruttura'),
      task: t(lang, 'Reine Bahninfrastruktur', 'Infrastructure ferroviaire pure', 'Pura infrastruttura ferroviaria'),
      example: t(lang, 'Gleisanlagen, Signale und Fahrleitungen', 'Voies, signaux et lignes de contact', 'Binari, segnali e linee di contatto'),
      category: t(lang, 'Zuständigkeit von SBB Infrastruktur', 'Compétence de CFF Infrastructure', 'Competenza di FFS Infrastruttura'),
      outsideIn: t(lang, 'Gleise = SBB Infrastruktur: Schienen, Signale und Fahrleitungen gehören direkt zur Bahninfrastruktur (finanziert über den BIF).', 'Voies = CFF Infrastructure : Voies, signaux et lignes de contact relèvent de l’infrastructure ferroviaire (financée via le FIF).', 'Binari = FFS Infrastruttura: Binari, segnali e linee di contatto spettano all’infrastruttura ferroviaria (finanziata tramite FIF).')
    },
    mobility: {
      id: 'mobility',
      label: t(lang, 'Mobilität', 'Mobilité', 'Mobilità'),
      task: t(lang, 'Mobilität ermöglichen', 'Permettre la mobilité', 'Consentire la mobilità'),
      example: t(lang, 'Bahnhöfe, Zugänge, Unterführungen und Publikumsanlagen', 'Gares, accès, passages souterrains et installations publiques', 'Stazioni, accessi, sottopassaggi e impianti per il pubblico'),
      category: t(lang, 'Betriebsobjekt (Publikumsanlage)', 'Objet d’exploitation (installation publique)', 'Oggetto d’esercizio (impianto pubblico)'),
      outsideIn: t(lang, 'Mobilität: Sichert Reisenden den Zugang zum Zug und das Umsteigen (Bahnhöfe, Perrons, Unterführungen).', 'Mobilité : Assure aux voyageurs l’accès au train et les correspondances (gares, quais, passages souterrains).', 'Mobilità: Assicura ai viaggiatori l’accesso al treno e gli interscambi (stazioni, marciapiedi, sottopassaggi).')
    },
    commercial: {
      id: 'commercial',
      label: t(lang, 'Standort & Kommerz', 'Site & commerces', 'Sito & negozi'),
      task: t(lang, 'Standorte bewirtschaften', 'Gérer les sites', 'Gestire le ubicazioni'),
      example: t(lang, 'Vermietete Läden, Büros und Wohnungen an Verkehrsknoten', 'Commerces, bureaux et logements loués aux nœuds de transport', 'Negozi, uffici e abitazioni locati nei nodi di traffico'),
      category: t(lang, 'Anlageobjekt', 'Immeuble de placement', 'Immobile d’investimento'),
      outsideIn: t(lang, 'Standort & Kommerz: Versorgt Reisende, belebt den Bahnhof und erwirtschaftet Erträge für die SBB (Läden, Büros, Wohnungen).', 'Site & commerces : Ravitaille les voyageurs, anime la gare et génère des revenus pour le système CFF.', 'Sito & negozi: Rifornisce i viaggiatori, anima la stazione e genera ricavi per il sistema FFS.')
    },
    development: {
      id: 'development',
      label: t(lang, 'Entwicklung', 'Développement', 'Sviluppo'),
      task: t(lang, 'Entwicklung ermöglichen', 'Permettre le développement', 'Consentire lo sviluppo'),
      example: t(lang, 'Areale im Wandel mit möglicher neuer Nutzung', 'Aires en mutation susceptibles d’être réaffectées', 'Aree in trasformazione con possibile nuova destinazione'),
      category: t(lang, 'Entwicklungsobjekt', 'Objet de développement', 'Oggetto di sviluppo'),
      outsideIn: t(lang, 'Entwicklung: Öffnet nicht mehr betrieblich benötigte Bahnflächen nach Verfahrensprüfung für neue Quartiere.', 'Développement : Ouvre, après examen des procédures, d’anciennes surfaces ferroviaires à de nouveaux quartiers.', 'Sviluppo: Apre, previo esame delle procedure, aree ferroviarie non più operative a nuovi quartieri.')
    }
  };

  const zones = [
    zonesById.operation,
    zonesById.reserve,
    zonesById.infra,
    zonesById.mobility,
    zonesById.commercial,
    zonesById.development
  ];

  const rows = [
    zonesById.mobility,
    zonesById.operation,
    zonesById.commercial,
    zonesById.development,
    zonesById.reserve
  ];

  const defaultReadout = t(
    lang,
    'Jede Zone am Bahnknoten erfüllt eine eigene Aufgabe für den Bahnbetrieb, die Reisenden oder das Gesamtportfolio (alle fünf Aufgaben sind unten in der Tabelle vollständig beschrieben).',
    'Chaque zone du nœud ferroviaire remplit une mission distincte pour l’exploitation, les voyageurs ou le portefeuille (les cinq missions sont détaillées dans le tableau ci-dessous).',
    'Ogni zona del nodo ferroviario svolge un compito distinto per l’esercizio, i viaggiatori o il portafoglio (tutti e cinque i compiti sono descritti nella tabella sottostante).'
  );

  return `
    <div class="instrument-stage" data-instrument="inst1-portfolio">
      <div class="instrument-header-row">
        <h2 class="instrument-title">${iconFn('train-station-small')} ${t(lang, 'Aufgabe vor Ort und Beitrag zum Bahnsystem', 'Mission sur site et contribution au rail', 'Compito sul posto e contributo al sistema')}</h2>
        <div class="interactive-pills" role="group" aria-label="${t(lang, 'Zonen im Querschnitt', 'Zones dans la coupe', 'Zone nella sezione')}">
          ${focusLabel(lang)}
          ${zones.map((z) => `
            <button type="button" class="sbb-pill-btn" data-zone-btn="${z.id}" data-zone-summary="${z.outsideIn}" aria-pressed="false">${z.label}</button>
          `).join('')}
        </div>
      </div>

      <div class="scene-stage">
        ${renderScene('scene-1-hub-cross-section', t(lang, 'Querschnitt eines Bahnknotens mit Bahnhof, betrieblichen Gebäuden, vermieteten Flächen und Arealen im Wandel', 'Coupe d’un nœud ferroviaire CFF', 'Sezione di un nodo ferroviario FFS'), lang)}
        <div class="live-inspector" data-zone-readout data-default-summary="${defaultReadout}">${defaultReadout}</div>
      </div>

      <details class="deep-dive-drawer" data-deep-dive ${openAttr(openDeepDive)}>
        <summary>${t(lang, 'Vollständige Übersicht: 5 Aufgaben & interne Kategorien', 'Vue complète : 5 missions & catégories internes', 'Panoramica completa: 5 compiti & categorie interne')}</summary>
        <div class="deep-dive-body">
          <div class="sbb-table-wrap">
            <table class="sbb-table">
              <thead>
                <tr>
                  <th>${t(lang, 'Aufgabe', 'Mission', 'Compito')}</th>
                  <th>${t(lang, 'Beispiele vor Ort', 'Exemples sur place', 'Esempi sul posto')}</th>
                  <th>${t(lang, 'Interne Einordnung (u. a.)', 'Classement interne (notamment)', 'Classificazione interna (tra l’altro)')}</th>
                  <th>${t(lang, 'Beitrag zum Bahnsystem', 'Contribution au système ferroviaire', 'Contributo al sistema ferroviario')}</th>
                </tr>
              </thead>
              <tbody>
                ${rows.map(r => `
                  <tr>
                    <td><strong>${r.task}</strong></td>
                    <td>${r.example}</td>
                    <td>${r.category}</td>
                    <td>${r.outsideIn.replace(/^[^:]+:\s*/, '')}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          <p class="table-footnote">${t(lang, 'Aufgabe und Objektkategorie beschreiben unterschiedliche Ebenen und sind nicht vollständig deckungsgleich.', 'La mission et la catégorie d’objet décrivent des niveaux distincts qui ne se recouvrent pas entièrement.', 'Compito e categoria d’oggetto descrivono livelli diversi e non coincidono completamente.')}</p>
          <p class="table-footnote"><strong>${zonesById.infra.label}:</strong> ${zonesById.infra.outsideIn.replace(/^[^:]+:\s*/, '')}</p>
        </div>
      </details>
    </div>
  `;
}

function renderInstrument1Station(lang, iconFn, openDeepDive) {
  const layers = [
    {
      id: 'mobility-frame',
      label: t(lang, '1. Mobilitätsrahmen', '1. Cadre mobilité', '1. Quadro mobilità'),
      text: t(lang, '1. Mobilitätsrahmen: Sicherheit, Zugänglichkeit, Personenfluss und Bahnbetrieb bilden die grundlegenden Anforderungen.', '1. Cadre mobilité : sécurité, accessibilité, flux de personnes et exploitation forment les exigences fondamentales.', '1. Quadro mobilità: sicurezza, accessibilità, flussi di persone ed esercizio formano i requisiti fondamentali.')
    },
    {
      id: 'commercial-offers',
      label: t(lang, '2. Kommerzielle Angebote', '2. Offre commerciale', '2. Offerta commerciale'),
      text: t(lang, '2. Kommerzielle Angebote: Versorgung unterwegs, Dienstleistungen, Belebung zu Randzeiten und wirtschaftlicher Beitrag zum Portfolio.', '2. Offre commerciale : ravitaillement, services, animation aux heures creuses et contribution économique au portefeuille.', '2. Offerta commerciale: approvvigionamento, servizi, animazione nelle ore marginali e contributo economico al portafoglio.')
    },
    {
      id: 'roles',
      label: t(lang, '3. Verantwortungsteilung', '3. Répartition des rôles', '3. Ripartizione dei ruoli'),
      text: t(lang, '3. Verantwortungsteilung: SBB Immobilien gestaltet Flächen, Ausschreibungen und Mietbedingungen; die Mietparteien verantworten Sortiment, Betrieb und Verkaufspreise.', '3. Répartition des rôles : CFF Immobilier gère les surfaces, appels d’offres et baux ; les locataires assument assortiment, exploitation et prix.', '3. Ripartizione dei ruoli: FFS Immobili gestisce superfici, bandi e locazioni ; i locatari rispondono di assortimento, gestione e prezzi.')
    }
  ];

  const defaultReadout = t(
    lang,
    'Mobilität setzt den Rahmen; Läden ergänzen den Bahnhof, wobei SBB Mietflächen vergibt und Mietparteien Sortiment und Preise bestimmen.',
    'La mobilité fixe le cadre ; les commerces complètent la gare, CFF attribuant les surfaces et les locataires fixant offre et prix.',
    'La mobilità fissa il quadro; i negozi completano la stazione, con FFS per gli spazi e i locatari per offerta e prezzi.'
  );

  return `
    <div class="instrument-stage" data-instrument="inst1-station">
      <div class="instrument-header-row">
        <h2 class="instrument-title">${iconFn('station-small')} ${t(lang, 'Bahnhof: Rahmen, Angebot und Verantwortung', 'Gare : cadre, offre et responsabilités', 'Stazione: quadro, offerta e responsabilità')}</h2>
        <div class="interactive-pills" role="group">
          ${focusLabel(lang)}
          ${layers.map((l) => `
            <button type="button" class="sbb-pill-btn" data-layer-btn="${l.id}" data-layer-summary="${l.text}" aria-pressed="false">${l.label}</button>
          `).join('')}
        </div>
      </div>

      <div class="scene-stage">
        ${renderScene('scene-2-city-mobility', t(lang, 'Bahnhofplatz mit Anbindung an Zug, Bus, Bahnhofzugang und Ladenflächen', 'Place de la gare avec connexion train, bus et commerces', 'Piazza della stazione con collegamento treno, bus e negozi'), lang)}
        <div class="live-inspector" data-layer-readout data-default-summary="${defaultReadout}">${defaultReadout}</div>
      </div>

      <details class="deep-dive-drawer" data-deep-dive ${openAttr(openDeepDive)}>
        <summary>${t(lang, 'Detailübersicht: Die 3 Ebenen im Bahnhof', 'Détail : les 3 niveaux en gare', 'Dettaglio: i 3 livelli in stazione')}</summary>
        <div class="deep-dive-body">
          <div class="instrument-grid">
            ${layers.map((l, i) => `
              <article class="instrument-card" style="border-top:3px solid ${i === 0 ? 'var(--sbb-blue)' : i === 1 ? 'var(--sbb-charcoal)' : 'var(--sbb-red)'};">
                <strong>${l.label}</strong>
                <p style="font-size:0.8125rem;margin:0.35rem 0 0;">${l.text.replace(/^[^:]+:\s*/, '')}</p>
              </article>
            `).join('')}
          </div>
        </div>
      </details>
    </div>
  `;
}

function renderInstrument2Process(lang, iconFn, openDeepDive) {
  const processSteps = [
    t(lang, '1. Bahnbedarf & betriebliche Funktion', '1. Besoin rail & fonction d’exploitation', '1. Fabbisogno rail & funzione operativa'),
    t(lang, '2. Anwendbares Recht & Behörden', '2. Droit applicable & autorités', '2. Diritto applicabile & autorità'),
    t(lang, '3. Nutzungs- & Planungsvarianten', '3. Variantes d’usage & planification', '3. Varianti d’uso & pianificazione'),
    t(lang, '4. Mitwirkung, Bewilligung & Rechtsmittel', '4. Participation, permis & recours', '4. Partecipazione, permessi & ricorsi'),
    t(lang, '5. Umsetzungsform (Halten, Partnerschaft, Baurecht)', '5. Instrument (détention, partenariat, superficie)', '5. Strumento (mantenimento, partenariato, superficie)')
  ];

  const archetypes = [
    {
      id: 'arch-a',
      track: 'track-c',
      trackLabel: t(lang, 'Koordiniertes Verfahren · Eisenbahnrecht (BAV) & Raumplanung (Gemeinde / Kanton)', 'Procédure coordonnée · Droit ferroviaire (OFT) & aménagement (commune / canton)', 'Procedura coordinata · Diritto ferroviario (UFT) & pianificazione (Comune / Cantone)'),
      title: t(lang, 'Zentraler Bahnknoten', 'Nœud ferroviaire central', 'Nodo ferroviario centrale'),
      scene: 'scene-3a-central-hub',
      summary: t(lang, 'Hohe Dichte an Reisenden, Umsteigebeziehungen und enge räumliche Schnittstellen zur Stadt.', 'Forte densité de voyageurs, correspondances et interfaces urbaines étroites.', 'Alta densità di viaggiatori, interscambi e strette interfacce urbane.'),
      details: t(lang, 'Prüffragen: Personenströme, Denkmalschutz/Baukultur, Bahnbetrieb und Koordination der Verkehrsarten.', 'Points d’examen : flux, patrimoine, exploitation ferroviaire et intermodalité.', 'Temi di verifica: flussi, tutela storica, esercizio ferroviario e intermodalità.')
    },
    {
      id: 'arch-b',
      track: 'track-b',
      trackLabel: t(lang, 'Raumplanung (Gemeinde / Kanton) nach Klärung des Bahnbedarfs', 'Aménagement du territoire (commune / canton) après examen des besoins du rail', 'Pianificazione del territorio (Comune / Cantone) dopo verifica del fabbisogno ferroviario'),
      title: t(lang, 'Areal mit veränderter Nutzung', 'Aire en mutation', 'Area con uso mutato'),
      scene: 'scene-4-workshop-transformation',
      summary: t(lang, 'Ehemalige Bahnareale, die schrittweise für neue städtische Nutzungen geöffnet werden können.', 'Anciennes aires ferroviaires ouvrables par étapes à de nouveaux usages urbains.', 'Ex aree ferroviarie apribili gradualmente a nuovi usi urbani.'),
      details: t(lang, 'Prüffragen: Etappierung, Erschliessung, Altlasten und Koordination von Eisenbahn- und Planungsrecht.', 'Points d’examen : phasage, desserte, dépollution et coordination droit ferroviaire/LAT.', 'Temi di verifica: fasi, accessi, bonifiche e coordinamento diritto ferroviario/LPT.')
    },
    {
      id: 'arch-c',
      track: 'track-c',
      trackLabel: t(lang, 'Abstimmung von Bahnbetrieb (BAV) und Bahnhofplatz (Gemeinde)', 'Coordination entre installations ferroviaires (OFT) et place de gare (commune)', 'Coordinamento tra impianti ferroviari (UFT) e piazzale della stazione (Comune)'),
      title: t(lang, 'Regionalbahnhof', 'Gare régionale', 'Stazione regionale'),
      scene: 'scene-5-regional-station',
      summary: t(lang, 'Lokaler Umsteigeort mit Schwerpunkt auf Verknüpfung zu Velo, Bus und Gemeindeumfeld.', 'Lieu de correspondance local axé sur l’intermodalité vélo/bus et le tissu communal.', 'Luogo d’interscambio locale incentrato su bici, bus e contesto comunale.'),
      details: t(lang, 'Prüffragen: Platzgestaltung, kommunale Abstimmung und wirtschaftliche Tragfähigkeit.', 'Points d’examen : qualité de place, coordination communale et viabilité.', 'Temi di verifica: qualità della piazza, coordinamento comunale e sostenibilità.')
    },
    {
      id: 'arch-d',
      track: 'track-a',
      trackLabel: t(lang, 'Eisenbahnrecht für Gleisabstand (BAV) · danach Raumplanung (Gemeinde)', 'Droit ferroviaire pour la distance aux voies (OFT) · puis aménagement (commune)', 'Diritto ferroviario per la distanza dai binari (UFT) · poi pianificazione (Comune)'),
      title: t(lang, 'Einzel- oder Randparzelle', 'Parcelle isolée / marginale', 'Particella isolata / marginale'),
      scene: 'scene-6-edge-parcel',
      summary: t(lang, 'Kleineres Grundstück entlang der Strecke ohne direkte Einbindung in einen Bahnhofplatz.', 'Terrain plus restreint le long des voies, sans lien direct avec une place de gare.', 'Fondo più ridotto lungo i binari, senza raccordo diretto con una piazza di stazione.'),
      details: t(lang, 'Prüffragen: Gleisabstand, Immissionsschutz, Reservenbedarf und Portfoliobereinigung.', 'Points d’examen : distance aux voies, immissions, réserve et apurement.', 'Temi di verifica: distanza dai binari, immissioni, riserva e ottimizzazione.')
    }
  ];

  return `
    <div class="instrument-stage" data-instrument="inst2-process">
      <div class="instrument-header-row">
        <h2 class="instrument-title">${iconFn('split-small')} ${t(lang, 'Eigentum, Planungsrecht und vier typische Standorte', 'Propriété, droit applicable et quatre sites types', 'Proprietà, diritto applicabile e quattro siti tipo')}</h2>
      </div>

      <!-- Präzision Eigentum -->
      <div class="ownership-precision-bar">
        <span><strong>${t(lang, 'Bund:', 'Confédération :', 'Confederazione:')}</strong> ${t(lang, 'Alleinaktionär (100 % Aktien)', 'Actionnaire unique (100 %)', 'Azionista unico (100 %)')}</span>
        <span>·</span>
        <span><strong>${t(lang, 'SBB AG:', 'CFF SA :', 'FFS SA:')}</strong> ${t(lang, 'Rechtliche Grundeigentümerin', 'Propriétaire foncière', 'Proprietaria fondiaria')}</span>
        <span>·</span>
        <span><strong>${t(lang, 'SBB Immobilien:', 'CFF Immobilier :', 'FFS Immobili:')}</strong> ${t(lang, 'Zuständige Konzerndivision', 'Division interne compétente', 'Divisione interna competente')}</span>
      </div>

      <!-- Standort-Auswahl schaltet Rechtsspur -->
      <div class="tab-bar" role="tablist" aria-label="${t(lang, 'Vier Standorttypen', 'Quatre types de sites', 'Quattro tipi di siti')}">
        ${focusLabel(lang)}
        ${archetypes.map((a, idx) => `<button type="button" class="sbb-pill-btn" role="tab" data-arch-tab="${a.id}" data-arch-track="${a.track}" aria-selected="${idx === 0 ? 'true' : 'false'}">${a.title}</button>`).join('')}
      </div>

      ${archetypes.map((a, idx) => `
        <div class="scene-stage" data-arch-panel="${a.id}" ${idx === 0 ? '' : 'hidden'}>
          ${renderScene(a.scene, a.title, lang)}
          <div class="live-inspector">
            <span class="track-pill">${a.trackLabel}</span>
            <p style="margin:0.35rem 0 0;"><strong>${a.title}:</strong> ${a.summary}</p>
          </div>
        </div>
      `).join('')}

      <details class="deep-dive-drawer" data-deep-dive ${openAttr(openDeepDive)}>
        <summary>${t(lang, 'Detailübersicht: Fünf Prüfschritte, Rechtsrahmen & Prüffragen', 'Détail : cinq étapes d’examen, cadres légaux & points clés', 'Dettaglio: cinque passi di verifica, quadri legali & temi chiave')}</summary>
        <div class="deep-dive-body">
          <div class="instrument-grid" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:0.45rem;">
            ${processSteps.map((s, idx) => `
              <div class="instrument-card" style="padding:0.55rem;font-size:0.75rem;${idx === 2 ? 'border-top:3px solid var(--sbb-blue);' : ''}">
                <strong>${s}</strong>
              </div>
            `).join('')}
          </div>
          <div class="instrument-grid" style="margin-top:0.65rem;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:0.45rem;">
            <div class="instrument-card" style="padding:0.6rem;border-left:3px solid var(--sbb-blue);">
              <strong style="font-size:0.75rem;color:var(--sbb-blue);display:block;">${t(lang, 'Eisenbahnrecht (EBG / PGV)', 'Droit ferroviaire (LCdF / PAP)', 'Diritto ferroviario (Lferr / PAP)')}</strong>
              <span style="font-size:0.75rem;">${t(lang, 'Bahnanlagen → Plangenehmigung durch das Bundesamt für Verkehr (BAV).', 'Installations ferroviaires → approbation des plans par l’OFT.', 'Impianti ferroviari → approvazione dei piani da parte dell’UFT.')}</span>
            </div>
            <div class="instrument-card" style="padding:0.6rem;border-left:3px solid var(--sbb-red);">
              <strong style="font-size:0.75rem;color:var(--sbb-red);display:block;">${t(lang, 'Raumplanungs- & Baurecht (RPG)', 'Aménagement & construction (LAT)', 'Pianificazione ed edilizia (LPT)')}</strong>
              <span style="font-size:0.75rem;">${t(lang, 'Wohnen, Büro & Gewerbe → Planung und Baubewilligung durch Kanton und Gemeinde.', 'Logements, bureaux & activités → planification et permis par canton et commune.', 'Abitazioni, uffici & attività → pianificazione e licenze da Cantone e Comune.')}</span>
            </div>
            <div class="instrument-card" style="padding:0.6rem;border-left:3px solid var(--sbb-charcoal);">
              <strong style="font-size:0.75rem;color:var(--sbb-black);display:block;">${t(lang, 'Koordinierte Verfahren', 'Procédures coordonnées', 'Procedure coordinate')}</strong>
              <span style="font-size:0.75rem;">${t(lang, 'Gemischte Bahnknoten → enge Abstimmung zwischen Bundes-, Kantons- und Gemeindebehörden.', 'Nœuds mixtes → coordination étroite entre autorités fédérales, cantonales et communales.', 'Nodi misti → stretto coordinamento tra autorità federali, cantonali e comunali.')}</span>
            </div>
          </div>
          <div style="margin-top:0.75rem;font-size:0.8125rem;color:var(--sbb-charcoal);">
            ${archetypes.map(a => `<p style="margin:0.45rem 0;"><strong>${a.title}</strong> (${a.trackLabel}): ${a.summary} ${a.details}</p>`).join('')}
          </div>
        </div>
      </details>
    </div>
  `;
}

function renderInstrument2Housing(lang, iconFn, openDeepDive) {
  const models = [
    {
      id: 'free',
      label: t(lang, 'Übrige Wohnungen (SBB)', 'Autres logements (CFF)', 'Altre abitazioni (FFS)'),
      desc: t(lang, 'Übrige Wohnungen SBB: Auch diese Wohnungen werden mit Blick auf ein moderates Mietniveau positioniert; mindestens ein Drittel der vergleichbaren, angebotenen Wohnungen im näheren Umfeld ist teurer.', 'Autres logements CFF : ces logements sont également positionnés dans l’optique d’un niveau de loyer modéré ; au moins un tiers des logements comparables proposés dans les environs immédiats est plus cher.', 'Altre abitazioni FFS: anche queste abitazioni sono posizionate nell’ottica di un livello di pigione moderato; almeno un terzo delle abitazioni comparabili offerte nelle immediate vicinanze è più caro.')
    },
    {
      id: 'sbb-model',
      label: t(lang, 'Preisgünstig (SBB)', 'Loyer modéré (CFF)', 'Pigione moderata (FFS)'),
      desc: t(lang, 'Preisgünstige Wohnungen von SBB Immobilien: Wohnungen im eigenen Bestand der SBB, deren Mietzins innerhalb der günstigeren Hälfte vergleichbarer lokaler Angebotsmieten liegt.', 'Logements à loyer modéré de CFF Immobilier : logements du parc propre des CFF dont le loyer se situe dans la moitié la plus avantageuse des loyers d’offre locaux comparables.', 'Abitazioni a pigione moderata di FFS Immobili: alloggi nel parco proprio delle FFS il cui affitto rientra nella metà più favorevole delle pigioni d’offerta locali comparabili.')
    },
    {
      id: 'coop',
      label: t(lang, 'Gemeinnützig (Baurecht)', 'Utilité publique (superficie)', 'Utilità pubblica (superficie)'),
      desc: t(lang, 'Gemeinnütziger Wohnungsbau im Baurecht: SBB Immobilien stellt den Boden langfristig im Baurecht bereit; Baugenossenschaften oder andere gemeinnützige Träger bauen und vermieten nach eigenen Statuten, oft in Kostenmiete.', 'Logement d’utilité publique en droit de superficie : CFF Immobilier met le terrain à disposition en droit de superficie ; des coopératives ou porteurs d’utilité publique construisent et louent selon leurs statuts, souvent au loyer coûtant.', 'Edilizia abitativa di utilità pubblica in diritto di superficie: FFS Immobili mette a disposizione il terreno in diritto di superficie; cooperative o enti di utilità pubblica costruiscono e affittano secondo i propri statuti, spesso a pigione commisurata ai costi.')
    }
  ];

  const defaultReadout = t(
    lang,
    'Am Gleisrand schützen Büro- und Gewerbebauten dahinterliegende Wohnungen vor Lärm; drei Wohnmodelle decken unterschiedliche Bedürfnisse ab.',
    'En bordure des voies, bureaux et activités protègent les logements en retrait ; trois modèles d’habitat répondent à des besoins distincts.',
    'Lungo i binari uffici e attività proteggono dal rumore le abitazioni retrostanti; tre modelli abitativi coprono esigenze diverse.'
  );

  return `
    <div class="instrument-stage" data-instrument="inst2-housing">
      <div class="instrument-header-row">
        <h2 class="instrument-title">${iconFn('building-tree-small')} ${t(lang, 'Nutzungsmix am Gleis und drei Wohnmodelle', 'Mixité près des voies et trois modèles de logement', 'Mix lungo i binari e tre modelli abitativi')}</h2>
        <div class="interactive-pills" role="group">
          ${focusLabel(lang)}
          ${models.map((m) => `
            <button type="button" class="sbb-pill-btn" data-housing-btn="${m.id}" data-housing-summary="${m.desc}" aria-pressed="false">${m.label}</button>
          `).join('')}
        </div>
      </div>

      <div class="scene-stage">
        ${renderScene('scene-3-housing-mix', t(lang, 'Wohn- und Nutzungsmix am Gleisrand mit Büro-Schallschutz, belebtem Erdgeschoss, ruhiger Wohnorientierung und drei Wohnmodellen', 'Mixité habitat et activités près des voies et trois modèles de logement', 'Mix abitativo e funzionale lungo i binari e tre modelli abitativi'), lang)}
        <div class="live-inspector" data-housing-readout data-default-summary="${defaultReadout}">${defaultReadout}</div>
      </div>

      <details class="deep-dive-drawer" data-deep-dive ${openAttr(openDeepDive)}>
        <summary>${t(lang, 'Detailübersicht: Voraussetzungen, drei Wohnmodelle & Mitwirkung', 'Détail : conditions, trois modèles & participation', 'Dettaglio: presupposti, tre modelli & partecipazione')}</summary>
        <div class="deep-dive-body">
          <div class="instrument-grid">
            <article class="instrument-card">
              <strong style="display:block;margin-bottom:0.35rem;color:var(--sbb-blue);">${t(lang, '1. Voraussetzungen', '1. Conditions préalables', '1. Presupposti')}</strong>
              <p style="margin:0;font-size:0.8125rem;">${t(lang, 'Langfristiger Bahnbedarf, Lage und Schallschutz, Erschliessung, kommunale Planung sowie der standortspezifische Nutzungsmix.', 'Besoins ferroviaires à long terme, protection contre le bruit, desserte, planification communale et mixité du site.', 'Fabbisogno ferroviario a lungo termine, protezione fonica, accessibilità, pianificazione comunale e mix del sito.')}</p>
            </article>
            <article class="instrument-card">
              <strong style="display:block;margin-bottom:0.35rem;color:var(--sbb-blue);">${t(lang, '2. Drei Wohnmodelle', '2. Trois modèles', '2. Tre modelli')}</strong>
              <ul style="margin:0;padding-left:1rem;font-size:0.8125rem;">
                ${models.map(m => {
                  const idx = m.desc.indexOf(':');
                  return idx > 0
                    ? `<li><strong>${m.desc.slice(0, idx + 1)}</strong>${m.desc.slice(idx + 1)}</li>`
                    : `<li><strong>${m.label}:</strong> ${m.desc}</li>`;
                }).join('')}
              </ul>
            </article>
            <article class="instrument-card">
              <strong style="display:block;margin-bottom:0.35rem;color:var(--sbb-blue);">${t(lang, '3. Entscheid & Mitwirkung', '3. Décision & participation', '3. Decisione & partecipazione')}</strong>
              <p style="margin:0;font-size:0.8125rem;">${t(lang, 'Zuständigkeiten und Mitwirkung folgen den projektspezifischen Verfahren (Kapitel 02 und 05).', 'Compétences et participation relèvent des procédures spécifiques au projet (chapitres 02 et 05).', 'Competenze e partecipazione seguono le procedure di progetto (capitoli 02 e 05).')}</p>
            </article>
          </div>
        </div>
      </details>
    </div>
  `;
}

function renderInstrument2Comp(lang, iconFn, openDeepDive) {
  const rows = [
    {
      id: 'hold',
      name: t(lang, 'Selbst entwickeln und halten', 'Développer et conserver', 'Sviluppare e mantenere'),
      icon: 'city-small',
      influence: t(lang, 'Hoch (direkte Steuerung)', 'Élevée (maîtrise directe)', 'Elevata (regia diretta)'),
      capital: t(lang, 'Hoch (eigenes Kapital)', 'Élevée (capitaux propres)', 'Elevato (capitale proprio)'),
      risk: t(lang, 'Bei SBB', 'Auprès des CFF', 'In capo alle FFS'),
      revenue: t(lang, 'Laufende Mieterträge', 'Revenus locatifs courants', 'Ricavi locativi correnti')
    },
    {
      id: 'partner',
      name: t(lang, 'Mit Partnern entwickeln', 'Développer avec partenaires', 'Sviluppare con partner'),
      icon: 'merge-small',
      influence: t(lang, 'Geteilt / vertraglich', 'Partagée / contractuelle', 'Condivisa / contrattuale'),
      capital: t(lang, 'Geteilt', 'Partagée', 'Condiviso'),
      risk: t(lang, 'Geteilt zwischen Partnern', 'Partagée entre partenaires', 'Condiviso tra partner'),
      revenue: t(lang, 'Anteilige Erträge', 'Revenus partagés', 'Ricavi proporzionali')
    },
    {
      id: 'baurecht',
      name: t(lang, 'Im Baurecht abgeben (ZGB)', 'Droit de superficie (CC)', 'Diritto di superficie (CC)'),
      icon: 'leasehold-layers-small',
      influence: t(lang, 'Boden bleibt bei SBB AG; Vertrag steuert', 'Sol reste CFF SA ; pilotage par contrat', 'Suolo resta FFS SA ; regia contrattuale'),
      capital: t(lang, 'Bauinvestition durch Dritte', 'Investissement par des tiers', 'Investimento di terzi'),
      risk: t(lang, 'Je nach Vertrags- und Projektstruktur', 'Selon la structure contractuelle et du projet', 'Secondo struttura contrattuale e di progetto'),
      revenue: t(lang, 'Wiederkehrende Baurechtszinsen', 'Rentes de superficie récurrentes', 'Canoni di superficie ricorrenti')
    },
    {
      id: 'sale',
      name: t(lang, 'Verkaufen', 'Vendre', 'Vendere'),
      icon: 'ownership-transfer-small',
      influence: t(lang, 'Übergang an Käuferschaft', 'Cédée à l’acquéreur', 'Ceduta all’acquirente'),
      capital: t(lang, 'Keine weitere Bindung', 'Plus d’immobilisation', 'Nessun ulteriore vincolo'),
      risk: t(lang, 'Übergang an Käuferschaft', 'Transférée à l’acquéreur', 'Trasferito all’acquirente'),
      revenue: t(lang, 'Einmaliger Verkaufserlös', 'Produit unique de vente', 'Ricavo unico di vendita')
    }
  ];

  const defaultReadout = t(
    lang,
    'Grundsatz ist das langfristige Halten des Bodens (Eigenbestand, Partnerschaft oder Baurecht); Verkäufe sind seltene Ausnahmen zur Portfoliobereinigung.',
    'Le principe est la détention à long terme du sol (en propre, partenariat ou droit de superficie) ; la vente reste une rare exception.',
    'Il principio è il mantenimento a lungo termine del suolo (in proprio, partenariato o diritto di superficie); la vendita resta una rara eccezione.'
  );

  return `
    <div class="instrument-stage" data-instrument="inst2-instruments">
      <div class="instrument-header-row">
        <h2 class="instrument-title">${iconFn('leasehold-layers-small')} ${t(lang, 'Eigentumsschnitt «Boden vs. Gebäude» & Vergleich', 'Coupe « Sol vs bâtiment » & comparaison', 'Sezione « Suolo vs edificio » & confronto')}</h2>
        <div class="interactive-pills" role="group">
          ${focusLabel(lang)}
          ${rows.map((r) => `
            <button type="button" class="sbb-pill-btn" data-inst-btn="${r.id}" data-inst-summary="${r.name}: ${t(lang, 'Einfluss', 'Influence', 'Influenza')} = ${r.influence} · ${t(lang, 'Kapital', 'Capital', 'Capitale')} = ${r.capital} · ${t(lang, 'Ertrag', 'Revenu', 'Ricavo')} = ${r.revenue}" aria-pressed="false">${r.name}</button>
          `).join('')}
        </div>
      </div>

      <div class="scene-stage">
        ${renderScene('scene-7-leasehold-architecture', t(lang, 'Schematischer Vergleich von Halten, Partnerschaft, Baurecht und Verkauf', 'Comparaison schématique des 4 instruments', 'Confronto schematico dei 4 strumenti'), lang)}
        <div class="live-inspector" data-inst-readout data-default-summary="${defaultReadout}">${defaultReadout}</div>
      </div>

      <details class="deep-dive-drawer" data-deep-dive ${openAttr(openDeepDive)}>
        <summary>${t(lang, 'Vollständige Vergleichsmatrix & strategische Einordnung', 'Matrice complète & cadrage stratégique', 'Matrice completa & inquadramento strategico')}</summary>
        <div class="deep-dive-body">
          <div class="sbb-table-wrap">
            <table class="sbb-table">
              <thead>
                <tr>
                  <th>${t(lang, 'Instrument', 'Instrument', 'Strumento')}</th>
                  <th>${t(lang, 'Langfristiger Einfluss', 'Influence à long terme', 'Influenza a lungo termine')}</th>
                  <th>${t(lang, 'Kapitalbindung', 'Immobilisation de capital', 'Vincolo di capitale')}</th>
                  <th>${t(lang, 'Risikoverteilung', 'Répartition des risques', 'Ripartizione dei rischi')}</th>
                  <th>${t(lang, 'Ertragsform', 'Forme de rendement', 'Forma di ricavo')}</th>
                </tr>
              </thead>
              <tbody>
                ${rows.map(r => `
                  <tr>
                    <td><strong>${iconFn(r.icon)} ${r.name}</strong></td>
                    <td>${r.influence}</td>
                    <td>${r.capital}</td>
                    <td>${r.risk}</td>
                    <td>${r.revenue}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </details>
    </div>
  `;
}

function renderInstrument3Finance(lang, iconFn, openDeepDive) {
  const paths = [
    {
      id: 'revenue',
      label: t(lang, '1. Erträge', '1. Produits', '1. Ricavi'),
      text: t(lang, 'Mieterträge Dritter, konzerninterne Verrechnungen, Baurechtszinsen, übrige Immobilienerträge und Veräusserungsgewinne.', 'Loyers de tiers, imputations internes, rentes de superficie, autres produits immobiliers et gains de cession.', 'Affitti da terzi, addebiti interni, canoni di superficie, altri proventi immobiliari e utili da alienazione.')
    },
    {
      id: 'costs',
      label: t(lang, '2. Aufwand (vs. Investitionen)', '2. Charges (vs investissements)', '2. Oneri (vs investimenti)'),
      text: t(lang, 'Betriebs- und Unterhaltskosten, Abschreibungen und Finanzierungskosten bestimmen gemeinsam mit den Erträgen das Ergebnis. Investitionen in das Portfolio werden davon getrennt geplant und über die Konzernfinanzierung der SBB finanziert.', 'Les frais d’exploitation, d’entretien, les amortissements et les coûts de financement déterminent le résultat avec les produits. Les investissements dans le portefeuille sont planifiés et financés séparément via le financement du groupe CFF.', 'Costi d’esercizio e manutenzione, ammortamenti e oneri finanziari determinano il risultato insieme ai ricavi. Gli investimenti nel portafoglio sono pianificati e finanziati separatamente tramite il finanziamento del Gruppo FFS.')
    },
    {
      id: 'result',
      label: t(lang, '3. Ergebnis & Mechanismen', '3. Résultat & mécanismes', '3. Risultato & meccanismi'),
      text: t(lang, 'Das Divisionsergebnis fliesst als Ganzes ins Konzernergebnis der SBB AG (100 Prozent im Bahnsystem). Davon zu unterscheiden sind die separat geregelten Mechanismen: Portfolio-Investitionen, Ausgleichszahlungen an SBB Infrastruktur sowie PK-bezogene Beiträge.', 'Le résultat de division intègre le résultat du groupe CFF SA (100 % dans le système ferroviaire). S’en distinguent les mécanismes régis séparément : investissements dans le portefeuille, paiement compensatoire à CFF Infrastructure et contributions liées à la CP.', 'Il risultato di divisione confluisce per intero nel risultato di FFS SA (100 % nel sistema ferroviario). Da distinguere sono i meccanismi regolati separatamente: investimenti nel portafoglio, pagamento compensativo a FFS Infrastruttura e contributi CP.')
    },
    {
      id: 'bif',
      label: t(lang, 'Separat: Bundesspur BIF', 'Séparé : voie fédérale FIF', 'Separato: corsia federale FIF'),
      text: t(lang, 'Die Bahninfrastruktur wird separat über den Bahninfrastrukturfonds (BIF) und Leistungsvereinbarungen des Bundes finanziert. Einzelne Mieten sind nicht direkt zweckgebunden.', 'L’infrastructure ferroviaire est financée séparément via le FIF et les conventions fédérales. Aucun loyer isolé n’est directement affecté.', 'L’infrastruttura ferroviaria è finanziata separatamente tramite FIF e convenzioni federali. Nessun affitto singolo è vincolato direttamente.')
    }
  ];

  const defaultReadout = t(
    lang,
    'Erträge abzüglich laufender Aufwendungen ergeben das Divisionsergebnis (100 % im Bahnsystem); Investitionen, Infrastruktur-Ausgleich, PK-Beiträge und BIF folgen getrennten Regeln.',
    'Les produits moins les charges courantes donnent le résultat de division (100 % dans le rail) ; investissements, compensation, CP et FIF suivent des règles distinctes.',
    'I ricavi meno gli oneri correnti determinano il risultato di divisione (100 % nella ferrovia); investimenti, compensazione, CP e FIF seguono regole distinte.'
  );

  return `
    <div class="instrument-stage" data-instrument="inst3-finance">
      <div class="instrument-header-row">
        <h2 class="instrument-title">${iconFn('finance-lanes-small')} ${t(lang, 'Ergebnisrechnung und getrennte Finanzmechanismen', 'Compte de résultat et mécanismes financiers distincts', 'Conto economico e meccanismi finanziari distinti')}</h2>
        <div class="interactive-pills" role="group">
          ${focusLabel(lang)}
          ${paths.map((p) => `
            <button type="button" class="sbb-pill-btn" data-fin-btn="${p.id}" data-fin-summary="${p.text}" aria-pressed="false">${p.label}</button>
          `).join('')}
        </div>
      </div>

      <div class="scene-stage">
        ${renderScene('scene-8-finance-circuit', t(lang, 'Schematischer Finanzkreislauf von Mieterträgen über Aufwand zum Divisionsergebnis, getrennt von BIF-Mitteln', 'Circuit financier schématique séparé du FIF', 'Circuito finanziario schematico separato dal FIF'), lang)}
        <div class="live-inspector" data-fin-readout data-default-summary="${defaultReadout}">${defaultReadout}</div>
      </div>

      <details class="deep-dive-drawer" data-deep-dive ${openAttr(openDeepDive)}>
        <summary>${t(lang, 'Detailübersicht: Die 4 Finanzstufen und ihre Abgrenzung', 'Détail : les 4 étapes financières et leurs distinctions', 'Dettaglio: le 4 fasi finanziarie e le distinzioni')}</summary>
        <div class="deep-dive-body">
          <div class="finance-flow-grid">
            <div class="finance-node">
              <div class="finance-node-head">${iconFn('governance-layers-small')} <span>${t(lang, '1. Finanzierung', '1. Financement', '1. Finanziamento')}</span></div>
              <p style="margin:0;font-size:0.8125rem;">${t(lang, 'Konzernfinanzierung über interne Verschuldung beim Konzern mit Verzinsung (keine direkte externe Geldaufnahme möglich). Öffentliche Mittel finanzieren definierte Verkehrs- und Infrastrukturaufgaben; eigenwirtschaftliche Immobilienaktivitäten sind davon rechnungslegerisch und organisatorisch abzugrenzen.', 'Financement du groupe par endettement interne avec intérêts (aucun emprunt externe direct possible). Les fonds publics financent des tâches définies de transport et d’infrastructure ; les activités immobilières autofinancées en sont séparées.', 'Finanziamento di Gruppo tramite indebitamento interno con interessi (nessun ricorso diretto al mercato esterno). I mezzi pubblici finanziano compiti definiti di traffico e infrastruttura; le attività immobiliari autofinanziate ne sono distinte.')}</p>
            </div>
            <div class="finance-node">
              <div class="finance-node-head">${iconFn('city-small')} <span>${t(lang, '2. Erträge', '2. Produits', '2. Ricavi')}</span></div>
              <p style="margin:0;font-size:0.8125rem;">${paths[0].text}</p>
            </div>
            <div class="finance-node">
              <div class="finance-node-head">${iconFn('barrier-construction-small')} <span>${t(lang, '3. Aufwendungen und Investitionen', '3. Charges et investissements', '3. Costi e investimenti')}</span></div>
              <p style="margin:0;font-size:0.8125rem;">${paths[1].text}</p>
            </div>
            <div class="finance-node is-result">
              <div class="finance-node-head">${iconFn('split-small')} <span>${t(lang, '4. Ergebnis und seine Verwendung', '4. Résultat et affectation', '4. Risultato e impiego')}</span></div>
              <div class="instrument-grid" style="margin-top:0.4rem;">
                <div class="instrument-card" style="padding:0.5rem;font-size:0.75rem;"><strong>${t(lang, 'Konzernergebnis', 'Résultat du groupe', 'Risultato di gruppo')}</strong><br>${t(lang, 'Teil der Gesamtrechnung SBB AG.', 'Intégré aux comptes de CFF SA.', 'Parte dei conti di FFS SA.')}</div>
                <div class="instrument-card" style="padding:0.5rem;font-size:0.75rem;"><strong>${t(lang, 'SBB Infrastruktur', 'CFF Infrastructure', 'FFS Infrastruttura')}</strong><br>${t(lang, 'Ausgleichszahlungen gemäss Eignerzielen.', 'Paiements compensatoires selon objectifs.', 'Pagamenti compensativi secondo obiettivi.')}</div>
                <div class="instrument-card" style="padding:0.5rem;font-size:0.75rem;"><strong>${t(lang, 'Pensionskasse', 'Caisse de pensions', 'Cassa pensioni')}</strong><br>${t(lang, 'Seit 2007 zeitlich definierte Mechanismen.', 'Mécanismes définis dès 2007.', 'Meccanismi definiti dal 2007.')}</div>
              </div>
            </div>
          </div>
        </div>
      </details>
    </div>
  `;
}

function renderInstrument4Governance(lang, iconFn, openDeepDive) {
  const actors = [
    {
      id: 'federal',
      label: t(lang, '1. Bundesrat & Parlament', '1. Conseil fédéral & Parlement', '1. Consiglio fed. & Parlamento'),
      text: t(lang, '1. Bundesrat & Parlament: Der Bund wirkt in vier Rollen (Eigner, Besteller, Regulator, Aufsicht); der Bundesrat legt die vierjährigen strategischen Eignerziele fest und prüft deren Erfüllung im Eignerbericht, während das Parlament Gesetzgebung, Finanzierung und Oberaufsicht wahrnimmt.', '1. Conseil fédéral & Parlement : la Confédération agit selon quatre rôles (propriétaire, commanditaire, régulateur, surveillance) ; le Conseil fédéral fixe les objectifs stratégiques quadriennaux et en vérifie l’atteinte dans le rapport du propriétaire, tandis que le Parlement assure législation, financement et haute surveillance.', '1. Consiglio federale & Parlamento: la Confederazione agisce in quattro ruoli (proprietario, committente, regolatore, vigilanza); il Consiglio federale fissa gli obiettivi strategici quadriennali e ne verifica il raggiungimento nel rapporto del proprietario, mentre il Parlamento esercita legislazione, finanziamento e alta vigilanza.')
    },
    {
      id: 'sbb',
      label: t(lang, '2. Führung SBB AG', '2. Conduite CFF SA', '2. Conduzione FFS SA'),
      text: t(lang, '2. Führung der SBB AG: Generalversammlung (Bund), Verwaltungsrat und Konzernleitung verantworten als Gesellschaftsorgane die Unternehmensführung (mit der Revisionsstelle als Kontrollorgan); die Division SBB Immobilien setzt Projektentwicklung und Portfoliosteuerung operativ um.', '2. Conduite de CFF SA : assemblée générale (Confédération), conseil d’administration et direction du groupe assurent la direction en tant qu’organes (avec l’organe de révision pour le contrôle) ; la division CFF Immobilier met en œuvre projets et portefeuille.', '2. Conduzione di FFS SA: assemblea generale (Confederazione), consiglio di amministrazione e direzione del Gruppo guidano l’azienda quali organi (con l’ufficio di revisione per il controllo); la divisione FFS Immobili attua progetti e portafoglio.')
    },
    {
      id: 'authorities',
      label: t(lang, '3. BAV, Kantone, Gemeinden', '3. OFT, cantons, communes', '3. UFT, Cantoni, Comuni'),
      text: t(lang, '3. Behörden: BAV, Kantone und Gemeinden erfüllen je nach Vorhaben getrennte Aufgaben: einerseits in der Raum- und Nutzungsplanung (Kantone und Gemeinden nach RPG), andererseits bei der konkreten Projektgenehmigung bzw. Baubewilligung (eisenbahnrechtliche Plangenehmigung durch das BAV oder ordentliche Baubewilligung).', '3. Autorités : l’OFT, les cantons et les communes exercent des tâches distinctes : d’une part l’aménagement du territoire et les zones (cantons et communes selon la LAT), d’autre part l’approbation des plans ferroviaires (OFT) ou les permis de construire ordinaires.', '3. Autorità: UFT, Cantoni e Comuni svolgono compiti distinti: da un lato la pianificazione territoriale e delle zone (Cantoni e Comuni secondo la LPT), dall’altro l’approvazione dei piani ferroviari (UFT) o le licenze edilizie ordinarie.')
    },
    {
      id: 'control',
      label: t(lang, '4. Revision, EFK & Gerichte', '4. Révision, CDF & tribunaux', '4. Revisione, CDF & tribunali'),
      text: t(lang, '4. Kontrolle & Rechtsschutz: Die Revisionsstelle prüft die Finanzberichterstattung, die EFK führt Prüfungen im gesetzlichen Auftrag bei der SBB durch, und Gerichte beurteilen angefochtene Planungs- und Bewilligungsentscheide.', '4. Contrôle & recours : l’organe de révision vérifie les comptes, le CDF effectue des audits légaux auprès des CFF, et les tribunaux statuent sur les recours visant les décisions de planification et de permis.', '4. Controllo & tutela giuridica: l’organo di revisione verifica i conti, il CDF svolge verifiche legali presso le FFS, e i tribunali giudicano i ricorsi contro le decisioni pianificatorie ed edilizie.')
    }
  ];

  const defaultReadout = t(
    lang,
    'Eignersteuerung, Unternehmensführung, Behördenbewilligung sowie Finanz- und Rechtskontrolle sind klar getrennte Ebenen.',
    'Pilotage du propriétaire, conduite des CFF, autorisations publiques ainsi qu’audit et contrôle judiciaire constituent des niveaux distincts.',
    'Indirizzo del proprietario, conduzione FFS, autorizzazioni pubbliche nonché revisione e controllo giudiziario costituiscono livelli distinti.'
  );

  return `
    <div class="instrument-stage" data-instrument="inst4-governance">
      <div class="instrument-header-row">
        <h2 class="instrument-title">${iconFn('governance-layers-small')} ${t(lang, 'Zusammenspiel der vier Steuerungsebenen', 'Interaction des quatre niveaux de pilotage', 'Interazione dei quattro livelli di guida')}</h2>
        <div class="interactive-pills" role="group">
          ${focusLabel(lang)}
          ${actors.map((a) => `
            <button type="button" class="sbb-pill-btn" data-gov-btn="${a.id}" data-gov-summary="${a.text}" aria-pressed="false">${a.label}</button>
          `).join('')}
        </div>
      </div>

      <div class="scene-stage">
        ${renderScene('scene-9-governance-architecture', t(lang, 'Gewaltenteilung zwischen Bund und Parlament, Führung SBB AG und Division Immobilien, Behörden sowie unabhängiger Kontrolle', 'Séparation des rôles entre Confédération, CFF, autorités et contrôle indépendant', 'Separazione dei ruoli tra Confederazione, FFS, autorità e controllo indipendente'), lang)}
        <div class="live-inspector" data-gov-readout data-default-summary="${defaultReadout}">${defaultReadout}</div>
      </div>

      <details class="deep-dive-drawer" data-deep-dive ${openAttr(openDeepDive)}>
        <summary>${t(lang, 'Detailübersicht: Die 4 Ebenen und ihre Kontrollfunktionen', 'Détail : les 4 niveaux et leurs fonctions de contrôle', 'Dettaglio: i 4 livelli e le funzioni di controllo')}</summary>
        <div class="deep-dive-body">
          <div class="instrument-grid">
            ${actors.map(a => `
              <div class="finance-node">
                <div class="finance-node-head"><span>${a.label}</span></div>
                <p style="margin:0;font-size:0.8125rem;">${a.text.replace(/^[^:]+:\s*/, '')}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </details>
    </div>
  `;
}

function renderTimelineHistory(lang, iconFn, openDeepDive) {
  const stations = [
    { nr: 1, trackKey: 'org', track: t(lang, 'Organisation', 'Organisation', 'Organizzazione'), cls: '', title: t(lang, '1998/1999: SBBG und Start der SBB AG', '1998/1999 : LCFF et création de CFF SA', '1998/1999: LFFS e avvio di FFS SA'), text: t(lang, 'Umwandlung in eine spezialgesetzliche Aktiengesellschaft.', 'Transformation en SA de droit spécial.', 'Trasformazione in SA di diritto speciale.') },
    { nr: 2, trackKey: 'strategy', track: t(lang, 'Strategie', 'Stratégie', 'Strategia'), cls: 'is-strategy', title: t(lang, '2001: Neue Immobilienstrategie', '2001 : Nouvelle stratégie immobilière', '2001: Nuova strategia immobiliare'), text: t(lang, 'Aufbau von Kompetenzzentrum und Eigentümerfunktion.', 'Création du centre de compétences.', 'Centro di competenze e funzione di proprietario.') },
    { nr: 3, trackKey: 'org', track: t(lang, 'Organisation', 'Organisation', 'Organizzazione'), cls: '', title: t(lang, '2003: Auslagerung aus Infrastruktur', '2003 : Détachement d’Infrastructure', '2003: Scorporo da Infrastruttura'), text: t(lang, 'Eigene Ziel- und Ergebnisverantwortung.', 'Responsabilité propre d’objectifs et résultats.', 'Responsabilità propria di obiettivi e risultati.') },
    { nr: 4, trackKey: 'finance', track: t(lang, 'Finanzen', 'Finances', 'Finanze'), cls: 'is-finance', title: t(lang, '2003–2006: Bereinigung & erste Infrastrukturbeiträge', '2003–2006 : Apurement & premières contributions', '2003–2006: Rettifica & primi contributi'), text: t(lang, 'Zuweisung der Grundstücke an SBB Infrastruktur (falls bahnbetrieblich benötigt) oder SBB Immobilien (falls nicht mehr bahnbetrieblich benötigt) sowie erste variierende Ausgleichszahlungen an SBB Infrastruktur ab 2003.', 'Attribution des terrains à CFF Infrastructure (si nécessaires au rail) ou CFF Immobilier (sinon) et premiers paiements compensatoires variables à CFF Infrastructure dès 2003.', 'Attribuzione dei fondi a FFS Infrastruttura (se necessari alla ferrovia) o FFS Immobili (altrimenti) e primi pagamenti compensativi variabili a FFS Infrastruttura dal 2003.') },
    { nr: 5, trackKey: 'finance', track: t(lang, 'Finanzen', 'Finances', 'Finanze'), cls: 'is-finance', title: t(lang, '2006 / ab 2007: PK-Sanierungskonzept & Beiträge', '2006 / dès 2007 : Concept CP & contributions', '2006 / dal 2007: Piano CP & contributi'), text: t(lang, '2006 Beschluss des Sanierungskonzepts; ab 2007 Beginn der PK-Zahlungen von SBB Immobilien.', 'Adoption du concept en 2006 ; début des paiements de CFF Immobilier dès 2007.', 'Adozione del piano nel 2006; avvio dei pagamenti di FFS Immobili dal 2007.') },
    { nr: 6, trackKey: 'finance', track: t(lang, 'Finanzen', 'Finances', 'Finanze'), cls: 'is-finance', title: t(lang, 'Ab 2007: Fixe Ausgleichszahlung (150 Mio. CHF)', 'Dès 2007 : Paiement fixe à l’infrastructure (150 mio CHF)', 'Dal 2007: Pagamento fisso all’infrastruttura (150 mio CHF)'), text: t(lang, 'Jährliche Ausgleichszahlung von 150 Mio. CHF an SBB Infrastruktur (zuvor ab 2003 variierend).', 'Paiement compensatoire annuel fixé à 150 mio CHF à CFF Infrastructure (variable dès 2003).', 'Pagamento compensativo annuo fissato a 150 mio CHF a FFS Infrastruttura (variabile dal 2003).') },
    { nr: 7, trackKey: 'org', track: t(lang, 'Organisation', 'Organisation', 'Organizzazione'), cls: '', title: t(lang, '2009: Divisionsstatus', '2009 : Statut de division', '2009: Status di divisione'), text: t(lang, 'Eigenständige Konzerndivision SBB Immobilien.', 'Division propre CFF Immobilier au sein de CFF SA.', 'Divisione autonoma FFS Immobili in FFS SA.') },
    { nr: 8, trackKey: 'strategy', track: t(lang, 'Strategie', 'Stratégie', 'Strategia'), cls: 'is-strategy', title: t(lang, '2011: Fokus auf Eigeninvestitionen', '2011 : Priorité aux investissements propres', '2011: Focus sugli investimenti propri'), text: t(lang, 'Zunehmende Eigeninvestitionen und Partizipation an Wertsteigerungen statt Verkäufen.', 'Investissements propres croissants et participation aux plus-values plutôt que ventes.', 'Investimenti propri crescenti e partecipazione ai valori anziché vendite.') },
    { nr: 9, trackKey: 'strategy', track: t(lang, 'Strategie', 'Stratégie', 'Strategia'), cls: 'is-strategy', title: t(lang, '2017: Stärkere Halteorientierung', '2017 : Détention renforcée', '2017: Maggiore mantenimento'), text: t(lang, 'Diversifikation nachhaltiger Erträge und zunehmender Verzicht auf Verkäufe.', 'Diversification des revenus durables et renoncement croissant aux ventes.', 'Diversificazione dei ricavi sostenibili e progressiva rinuncia alle vendite.') },
    { nr: 10, trackKey: 'strategy', track: t(lang, 'Strategie', 'Stratégie', 'Strategia'), cls: 'is-strategy', title: t(lang, '2019: Stärkere Halteorientierung bestätigt', '2019 : Détention à long terme confirmée', '2019: Conferma del mantenimento'), text: t(lang, 'Langfristiges Halten als Grundsatz; Verkäufe nur ausnahmsweise zur Portfoliobereinigung.', 'Détention à long terme comme principe ; ventes limitées à de rares exceptions d’apurement.', 'Mantenimento a lungo termine come principio; vendite solo in rari casi di rettifica.') },
    { nr: 11, trackKey: 'strategy', track: t(lang, 'Aktuell', 'Actuel', 'Attuale'), cls: 'is-strategy', title: t(lang, 'Heute: Langfristiges Halten & Entwicklung', 'Aujourd’hui : Détention & développement', 'Oggi: Mantenimento & sviluppo'), text: t(lang, 'Bahnhöfe, Betriebsobjekte, Arealentwicklung & nachhaltige Erträge.', 'Gares, exploitation, développement d’aires & revenus durables.', 'Stazioni, esercizio, sviluppo di aree & ricavi sostenibili.') }
  ];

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

      <div class="scene-stage">
        ${renderScene('scene-10-evolution-arc', t(lang, 'Entwicklungslinien seit 1998/1999 auf den drei Spuren Organisation, Finanzen und Strategie', 'Évolution depuis 1998/1999 sur les trois axes organisation, finances et stratégie', 'Evoluzione dal 1998/1999 sui tre assi organizzazione, finanze e strategia'), lang)}
      </div>

      <details class="deep-dive-drawer" data-deep-dive ${openAttr(openDeepDive)}>
        <summary>${t(lang, 'Alle elf Stationen im Detail (1998/1999 bis heute) mit Spurfilter', 'Les onze étapes en détail (1998/1999 à aujourd’hui) avec filtre', 'Tutte le undici tappe in dettaglio (1998/1999 a oggi) con filtro')}</summary>
        <div class="deep-dive-body">
          <div class="interactive-pills" style="margin-bottom:0.75rem;" role="group">
            <button type="button" class="sbb-pill-btn" data-timeline-filter="all" aria-pressed="true">${t(lang, 'Alle', 'Toutes', 'Tutte')}</button>
            <button type="button" class="sbb-pill-btn" data-timeline-filter="org" aria-pressed="false">${t(lang, 'Organisation', 'Organisation', 'Organizzazione')}</button>
            <button type="button" class="sbb-pill-btn" data-timeline-filter="finance" aria-pressed="false">${t(lang, 'Finanzen', 'Finances', 'Finanze')}</button>
            <button type="button" class="sbb-pill-btn" data-timeline-filter="strategy" aria-pressed="false">${t(lang, 'Strategie', 'Stratégie', 'Strategia')}</button>
          </div>
          <ol class="timeline-list">
            ${stations.map(s => `
              <li class="timeline-item" data-timeline-track="${s.trackKey}">
                <span class="timeline-track-badge ${s.cls}">${s.track}</span>
                <strong style="display:block;">${s.nr}. ${s.title}</strong>
                <p style="margin:0.15rem 0 0;font-size:0.78rem;color:var(--sbb-anthracite);">${s.text}</p>
              </li>
            `).join('')}
          </ol>
        </div>
      </details>
    </div>
  `;
}
