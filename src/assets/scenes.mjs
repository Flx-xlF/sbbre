/**
 * Swiss Editorial Infographic & Architectural Elevation System (DE / FR / IT)
 * Einheitliche Architektur-Querschnitte, schraffierte Katasterschichten,
 * geschlossene Systemkreisläufe und lesbare Sans-Serif-Callouts.
 */

export function renderScene(sceneId, ariaLabel = '', lang = 'de', opts = {}) {
  const t = (de, fr, it) => (lang === 'fr' ? fr : lang === 'it' ? it : de);
  const sans = 'SBBWeb, Helvetica Neue, Helvetica, Arial, sans-serif';

  const defs = (uid) => `
    <defs>
      <pattern id="soil-hatch-${uid}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="8" stroke="#2D327D" stroke-width="1.2" opacity="0.22"/>
      </pattern>
      <pattern id="soil-grey-${uid}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="8" stroke="#5A5A5A" stroke-width="1.2" opacity="0.22"/>
      </pattern>
    </defs>
  `;

  const sbbTrainCrossSection = (x, y) => `
    <g transform="translate(${x}, ${y})">
      <!-- L-förmiger Fahrleitungsmast (kein Fussballtor!) -->
      <path d="M-12 52V-12M-12 -6H32M-12 2H26" stroke="#2D327D" stroke-width="1.3"/>
      <line x1="22" y1="-6" x2="22" y2="2" stroke="#2D327D" stroke-width="1"/>
      <!-- Stromabnehmer berührt Fahrdraht -->
      <path d="M16 14L22 2L28 14M17 2H27" stroke="#2D327D" stroke-width="1.2"/>
      <!-- Schotterbett & Schienenprofile -->
      <path d="M-4 52L4 46H40L48 52Z" fill="#E5E5E5" stroke="#444444" stroke-width="1"/>
      <rect x="10" y="44" width="4" height="3" fill="#212121"/>
      <rect x="30" y="44" width="4" height="3" fill="#212121"/>
      <!-- Frontansicht SBB Zug -->
      <path d="M6 44V20Q6 14 13 14H31Q38 14 38 20V44Z" fill="#FFFFFF" stroke="#2D327D" stroke-width="1.7"/>
      <rect x="10" y="19" width="24" height="12" rx="2" fill="#212121"/>
      <path d="M6.5 39H37.5V42Q37.5 44 35 44H9Q6.5 44 6.5 42Z" fill="#EB0000"/>
      <circle cx="12" cy="36" r="1.8" fill="#EB0000"/>
      <circle cx="32" cy="36" r="1.8" fill="#EB0000"/>
    </g>
  `;

  const windowGrid = (x, y, cols, rows, cw = 12, ch = 10, gx = 6, gy = 6) => {
    let out = '';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        out += `<rect x="${x + c * (cw + gx)}" y="${y + r * (ch + gy)}" width="${cw}" height="${ch}" fill="#F6F6F6" stroke="#5A5A5A" stroke-width="0.9"/>`;
      }
    }
    return out;
  };

  const badge = (x, y, nr, text, color = '#2D327D', w = 0) => {
    const plain = text.replace(/&amp;/g, '&');
    const hasNr = Boolean(nr);
    const textX = hasNr ? 28 : 22;
    const autoW = Math.ceil(textX + plain.length * 6.45 + 13);
    const finalW = w > 0 ? Math.max(w, autoW) : autoW;
    return `
    <g transform="translate(${x}, ${y})">
      <rect width="${finalW}" height="24" rx="12" fill="#FFFFFF" stroke="${color}" stroke-width="1.4"/>
      ${hasNr
        ? `<circle cx="13" cy="12" r="9" fill="${color}"/><text x="13" y="16" text-anchor="middle" fill="#FFFFFF" font-family="${sans}" font-size="11" font-weight="700">${nr}</text>`
        : `<circle cx="12" cy="12" r="4.5" fill="${color}"/>`}
      <text x="${textX}" y="16" fill="#151515" font-family="${sans}" font-size="10.8" font-weight="700">${text}</text>
    </g>
  `;
  };

  const wrap = (viewBox, body, extraClass = '') =>
    `<svg class="sbb-scene ${extraClass}" viewBox="${viewBox}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeAttr(ariaLabel)}">${body}</svg>`;

  switch (sceneId) {
    // =========================================================================
    // SZENE 1: Räumlich logischer Bahnknoten-Querschnitt + Systembeitrags-Klammern (Modul 01 / Kap. 03)
    // =========================================================================
    case 'scene-1-hub-cross-section':
      return wrap('0 0 960 320', `
        ${defs('m01')}
        <rect width="960" height="320" fill="#FFFFFF"/>
        <rect x="20" y="196" width="920" height="12" fill="url(#soil-hatch-m01)"/>
        <path d="M20 196H940" stroke="#212121" stroke-width="1.8"/>

        <!-- Bahnbetrieb (Werkstätte & Technik auf betrieblicher Flanke links) -->
        <g class="scene-zone" data-zone="operation" tabindex="0" role="button" style="cursor:pointer;">
          <line x1="86" y1="42" x2="86" y2="114" stroke="#2D327D" stroke-width="1.1" stroke-dasharray="3 2" opacity="0.65"/>
          <path d="M24 196V132L56 116V132L88 116V132L120 116V132L148 116V196H24Z" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.6"/>
          <path d="M38 196V156H66V196M80 196V156H108V196M120 196V156H138V196" fill="#FFFFFF" stroke="#2D327D" stroke-width="1"/>
          ${badge(24, 18, '', t('Bahnbetrieb', 'Exploitation', 'Esercizio'), '#2D327D')}
        </g>

        <!-- Reservefläche als freigehaltener Korridor neben den Gleisen -->
        <g class="scene-zone" data-zone="reserve" tabindex="0" role="button" style="cursor:pointer;">
          <line x1="202" y1="42" x2="202" y2="172" stroke="#EB0000" stroke-width="1.1" stroke-dasharray="3 2" opacity="0.65"/>
          <rect x="158" y="174" width="88" height="22" fill="#FFFFFF" stroke="#EB0000" stroke-width="1.5" stroke-dasharray="4 3"/>
          <text x="202" y="188" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="8.5" font-weight="700">${t('Freihaltefläche', 'Corridor libre', 'Fascia libera')}</text>
          ${badge(156, 18, '', t('Reserve', 'Réserve', 'Riserva'), '#EB0000')}
        </g>

        <!-- Gleiszone = SBB Infrastruktur (Zwei Hauptgleise direkt am Perron) -->
        <g class="scene-zone" data-zone="infra" tabindex="0" role="button" style="cursor:pointer;">
          <path d="M256 196H404" stroke="#2D327D" stroke-width="2.2"/>
          ${sbbTrainCrossSection(274, 144)}
          ${sbbTrainCrossSection(342, 144)}
          <rect x="256" y="98" width="148" height="22" rx="11" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.2"/>
          <text x="330" y="113" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9.5" font-weight="700">${t('Gleise = SBB Infrastruktur', 'Voies = Infrastructure', 'Binari = Infrastruttura')}</text>
        </g>

        <!-- Mobilität: Perrondach direkt neben Gleis + Personenunterführung ohne Durchstreichung -->
        <g class="scene-zone" data-zone="mobility" tabindex="0" role="button" style="cursor:pointer;">
          <line x1="450" y1="42" x2="450" y2="120" stroke="#2D327D" stroke-width="1.1" stroke-dasharray="3 2" opacity="0.65"/>
          <path d="M412 136L450 122L488 136" stroke="#2D327D" stroke-width="1.8"/>
          <path d="M450 122V196" stroke="#444444" stroke-width="1.5"/>
          <circle cx="450" cy="146" r="8" fill="#FFFFFF" stroke="#212121" stroke-width="1.3"/>
          <path d="M450 146V141M450 146H454" stroke="#212121" stroke-width="1.1"/>
          <circle cx="450" cy="146" r="1.4" fill="#EB0000"/>
          <!-- Durchgehende Personenunterführung unter Gleisen & Perron bis ins Bahnhofsgebäude -->
          <rect x="258" y="208" width="298" height="36" rx="4" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.5"/>
          <path d="M296 208V196M364 208V196M450 208V196M526 208V196" stroke="#2D327D" stroke-width="1.5" stroke-dasharray="2 2"/>
          <path d="M292 218H530" stroke="#EB0000" stroke-width="1.5"/>
          <polygon points="296,214.5 288,218 296,221.5" fill="#EB0000"/>
          <polygon points="526,214.5 534,218 526,221.5" fill="#EB0000"/>
          <circle cx="364" cy="218" r="2" fill="#EB0000"/>
          <circle cx="450" cy="218" r="2" fill="#EB0000"/>
          <text x="407" y="236" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9.5" font-weight="700">${t('Personenunterführung: Gleise, Perron & Bahnhof', 'Passage inférieur : voies, quai & gare', 'Sottopassaggio: binari, marciapiede & stazione')}</text>
          ${badge(406, 18, '', t('Mobilität', 'Mobilité', 'Mobilità'), '#2D327D')}
        </g>

        <!-- Standort & Kommerz: Hauptbahnhofsgebäude direkt am Perron & Unterführung -->
        <g class="scene-zone" data-zone="commercial" tabindex="0" role="button" style="cursor:pointer;">
          <line x1="599" y1="42" x2="599" y2="52" stroke="#212121" stroke-width="1.1" stroke-dasharray="3 2" opacity="0.65"/>
          <rect x="500" y="76" width="198" height="120" fill="#FFFFFF" stroke="#212121" stroke-width="1.6"/>
          <path d="M494 76L599 52L704 76Z" fill="#E5E5E5" stroke="#212121" stroke-width="1.4"/>
          ${windowGrid(516, 90, 5, 2, 24, 16, 12, 8)}
          <!-- Erdgeschoss Bahnhofshalle & Läden -->
          <rect x="510" y="152" width="178" height="44" fill="#E5E5E5" stroke="#212121" stroke-width="1.1"/>
          <path d="M506 152H692" stroke="#EB0000" stroke-width="2.4"/>
          <text x="599" y="178" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="9.2" font-weight="700">${t('Bahnhofshalle & Läden', 'Hall & commerces', 'Atrio & negozi')}</text>
          ${badge(526, 18, '', t('Standort & Kommerz', 'Site & commerces', 'Sito & negozi'), '#212121')}
        </g>

        <!-- Entwicklung (Areal im Wandel rechts) -->
        <g class="scene-zone" data-zone="development" tabindex="0" role="button" style="cursor:pointer;">
          <line x1="826" y1="42" x2="826" y2="58" stroke="#444444" stroke-width="1.1" stroke-dasharray="3 2" opacity="0.65"/>
          <rect x="726" y="114" width="200" height="82" fill="#F6F6F6" stroke="#444444" stroke-width="1.3" stroke-dasharray="4 3"/>
          <path d="M812 196V60M812 60H886M812 60H784M868 60V92" stroke="#212121" stroke-width="1.4"/>
          <rect x="862" y="92" width="12" height="8" fill="#EB0000"/>
          ${badge(766, 18, '', t('Entwicklung', 'Développement', 'Sviluppo'), '#444444')}
        </g>

        <!-- UNTERE SYSTEMBEITRAGS-KLAMMERN (Wie alles dem Gesamtsystem Bahn dient) -->
        <path d="M24 252V260H488V252" stroke="#2D327D" stroke-width="1.4"/>
        <rect x="40" y="266" width="432" height="38" rx="6" fill="#F6F6F6"/>
        <text x="256" y="282" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="10" font-weight="700">${t('Betrieblicher & räumlicher Kern', 'Noyau opérationnel & spatial', 'Nucleo operativo & spaziale')}</text>
        <text x="256" y="296" text-anchor="middle" fill="#444444" font-family="${sans}" font-size="9.5">${t('Sichert Zugang, Bahnbetrieb & künftigen Ausbau', 'Assure accès, exploitation & extensions futures', 'Assicura accesso, esercizio & futuri ampliamenti')}</text>

        <path d="M500 252V260H698V252" stroke="#EB0000" stroke-width="1.4"/>
        <rect x="500" y="266" width="198" height="38" rx="6" fill="#F6F6F6"/>
        <text x="599" y="282" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="10" font-weight="700">${t('Wirtschaftlicher Beitrag', 'Contribution économique', 'Contributo economico')}</text>
        <text x="599" y="296" text-anchor="middle" fill="#444444" font-family="${sans}" font-size="9.5">${t('Versorgt Reisende, belebt & stärkt Ergebnis', 'Services en gare, animation & résultat', 'Servizi, animazione & contributo al risultato')}</text>

        <path d="M726 252V260H926V252" stroke="#444444" stroke-width="1.4"/>
        <rect x="726" y="266" width="200" height="38" rx="6" fill="#F6F6F6"/>
        <text x="826" y="282" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="10" font-weight="700">${t('Arealwandel', 'Mutation d’aires', 'Sviluppo d’aree')}</text>
        <text x="826" y="296" text-anchor="middle" fill="#444444" font-family="${sans}" font-size="9.5">${t('Nach Bahnbedarf & öffentlicher Planung', 'Après besoins du rail & aménagement', 'Dopo fabbisogno ferroviario & pianificazione')}</text>
      `);

    // =========================================================================
    // SZENE 2: Bahnhof & 3 Ebenen (Modul 02 / Kap. 04)
    // =========================================================================
    case 'scene-2-city-mobility':
      return wrap('0 0 640 232', `
        ${defs('m02')}
        <rect width="640" height="232" fill="#FFFFFF"/>
        <g data-bg-context>
          <path d="M16 172V92H54V68L78 48L102 68V172M112 172V78H164V172M476 172V74H528V52H568V172M578 172V96L602 74L626 96V172" fill="#F6F6F6" stroke="#DCDCDC" stroke-width="1"/>
        </g>

        <g class="scene-zone" data-layer="mobility-frame" tabindex="0" role="button" style="cursor:pointer;">
          <rect x="172" y="70" width="296" height="102" fill="#FFFFFF" stroke="#2D327D" stroke-width="1.8"/>
          <path d="M250 70C250 38 390 38 390 70" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.5"/>
          ${windowGrid(188, 80, 2, 1, 22, 14, 8, 6)}
          ${windowGrid(400, 80, 2, 1, 22, 14, 8, 6)}
          <!-- Zentraler Bahnhofszugang -->
          <rect x="286" y="130" width="68" height="42" fill="#EDF2FB" stroke="#2D327D" stroke-width="1.5"/>
          <line x1="286" y1="148" x2="354" y2="148" stroke="#2D327D" stroke-width="1"/>
          <line x1="320" y1="148" x2="320" y2="172" stroke="#2D327D" stroke-width="1.1"/>
          <text x="320" y="142.5" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="8.2" font-weight="700">${t('Zugang', 'Accès', 'Accesso')}</text>
          <circle cx="320" cy="87" r="9.5" fill="#FFFFFF" stroke="#212121" stroke-width="1.4"/>
          <path d="M320 87V81.5M320 87H324.5" stroke="#212121" stroke-width="1.2"/>
          <circle cx="320" cy="87" r="1.5" fill="#EB0000"/>
          ${sbbTrainCrossSection(76, 120)}
          <!-- Vorplatz-Bus mit Fenstern & Rädern -->
          <g>
            <rect x="502" y="142" width="84" height="24" rx="4" fill="#FFFFFF" stroke="#2D327D" stroke-width="1.4"/>
            <rect x="502" y="142" width="84" height="5" rx="2" fill="#2D327D"/>
            <rect x="506" y="149" width="14" height="8" rx="1" fill="#212121"/>
            <rect x="524" y="149" width="16" height="8" rx="1" fill="#E5E5E5" stroke="#5A5A5A" stroke-width="0.7"/>
            <rect x="544" y="149" width="16" height="8" rx="1" fill="#E5E5E5" stroke="#5A5A5A" stroke-width="0.7"/>
            <rect x="564" y="149" width="16" height="8" rx="1" fill="#E5E5E5" stroke="#5A5A5A" stroke-width="0.7"/>
            <circle cx="520" cy="168" r="4" fill="#212121"/><circle cx="568" cy="168" r="4" fill="#212121"/>
          </g>
          <rect x="132" y="10" width="376" height="24" rx="12" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.2"/>
          <text x="320" y="26" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="10.2" font-weight="700">${t('1. Mobilitätsrahmen: Sicherheit, Zugang & Personenfluss', '1. Cadre mobilité : sécurité, accès & flux', '1. Quadro mobilità: sicurezza, accesso & flussi')}</text>
        </g>

        <g class="scene-zone" data-layer="commercial-offers" tabindex="0" role="button" style="cursor:pointer;">
          <rect x="188" y="103" width="264" height="20" rx="10" fill="#FFF8F8" stroke="#EB0000" stroke-width="1.15"/>
          <text x="320" y="116.5" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="9.4" font-weight="700">${t('2. Angebot: Läden, Gastronomie & Service', '2. Offre : commerces, restaur. & services', '2. Offerta: negozi, ristoraz. & servizi')}</text>
          <!-- Linke und rechte Ladenfronten mit Markisen -->
          <rect x="186" y="135" width="84" height="37" fill="#F9FAFB" stroke="#EB0000" stroke-width="1.3"/>
          <line x1="228" y1="135" x2="228" y2="172" stroke="#EB0000" stroke-width="1"/>
          <path d="M183 130H273L270 135H186Z" fill="#EB0000"/>
          <rect x="370" y="135" width="84" height="37" fill="#F9FAFB" stroke="#EB0000" stroke-width="1.3"/>
          <line x1="412" y1="135" x2="412" y2="172" stroke="#EB0000" stroke-width="1"/>
          <path d="M367 130H457L454 135H370Z" fill="#EB0000"/>
        </g>

        <g class="scene-zone" data-layer="roles" tabindex="0" role="button" style="cursor:pointer;">
          <rect x="18" y="188" width="294" height="30" rx="6" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.2"/>
          <text x="165" y="207" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9.8" font-weight="700">${t('3. SBB: Ausschreibung, Mietermix & Verträge', '3. CFF : appels d’offres, mix & baux', '3. FFS: bandi, mix & contratti')}</text>
          <rect x="328" y="188" width="294" height="30" rx="6" fill="#F6F6F6" stroke="#EB0000" stroke-width="1.2"/>
          <text x="475" y="207" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="9.8" font-weight="700">${t('3. Mietparteien: Sortiment, Betrieb & Preise', '3. Locataires : offre, exploit. & prix', '3. Locatari: offerta, gestione & prezzi')}</text>
        </g>

        <path d="M0 172H640" stroke="#212121" stroke-width="1.6"/>
      `);

    // =========================================================================
    // SZENE 3A: Zentraler Bahnknoten (Modul 03 / Kap. 05 — Tab A)
    // =========================================================================
    case 'scene-3a-central-hub':
      return wrap('0 0 640 215', `
        ${defs('m03a')}
        <rect width="640" height="215" fill="#FFFFFF"/>
        <rect x="20" y="172" width="600" height="14" fill="url(#soil-hatch-m03a)"/>
        <rect x="20" y="16" width="244" height="26" rx="13" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.2"/>
        <text x="142" y="33" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9.6" font-weight="700">${t('Bahnanlagen: Eisenbahnrecht (BAV)', 'Installations rail : droit ferr. (OFT)', 'Impianti rail: diritto ferr. (UFT)')}</text>
        <rect x="282" y="16" width="338" height="26" rx="13" fill="#F6F6F6" stroke="#EB0000" stroke-width="1.2"/>
        <text x="451" y="33" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="9.6" font-weight="700">${t('Bahnhofsumfeld: Koordiniert mit RPG (Gemeinde/Kanton)', 'Abords de gare : coordonné avec LAT (commune/canton)', 'Contesto stazione: coordinato con LPT (Comune/Cantone)')}</text>

        <line x1="273" y1="48" x2="273" y2="172" stroke="#EB0000" stroke-width="1.3" stroke-dasharray="4 3"/>
        <path d="M24 172H268" stroke="#2D327D" stroke-width="2.2"/>
        <path d="M56 108L146 94L236 108" stroke="#2D327D" stroke-width="1.8"/>
        <path d="M146 94V172" stroke="#2D327D" stroke-width="1.5"/>
        ${sbbTrainCrossSection(72, 120)}
        ${sbbTrainCrossSection(184, 120)}

        <rect x="288" y="72" width="174" height="100" fill="#FFFFFF" stroke="#212121" stroke-width="1.6"/>
        <path d="M282 72L375 48L468 72Z" fill="#E5E5E5" stroke="#212121" stroke-width="1.4"/>
        ${windowGrid(304, 86, 4, 2, 26, 16, 12, 8)}
        <text x="375" y="156" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="9.2" font-weight="700">${t('Bahnhof & Überbauung', 'Gare & bâtiment', 'Stazione & edificio')}</text>
        <rect x="488" y="84" width="122" height="88" fill="#F6F6F6" stroke="#444444" stroke-width="1.2"/>
        ${windowGrid(503, 96, 3, 2, 22, 14, 10, 8)}
        <text x="549" y="156" text-anchor="middle" fill="#444444" font-family="${sans}" font-size="9" font-weight="700">${t('Stadtquartier', 'Quartier urbain', 'Quartiere urbano')}</text>
        <path d="M0 172H640" stroke="#212121" stroke-width="1.6"/>
      `);

    // =========================================================================
    // SZENE 3: Nutzungsmix am Gleis & 3 Wohnmodelle (Modul 04 / Kap. 06)
    // =========================================================================
    case 'scene-3-housing-mix':
      return wrap('0 0 640 238', `
        ${defs('m04')}
        <rect width="640" height="238" fill="#FFFFFF"/>
        <rect x="16" y="162" width="608" height="10" fill="url(#soil-hatch-m04)"/>
        ${sbbTrainCrossSection(38, 110)}
        <path d="M114 114Q128 132 114 150M126 108Q142 132 126 156" stroke="#EB0000" stroke-width="1.6" stroke-dasharray="3 2"/>

        <!-- Gleisnahes Büro-/Dienstleistungsgebäude als Schallschutz -->
        <rect x="146" y="68" width="114" height="94" fill="#EDF2FB" stroke="#2D327D" stroke-width="1.5"/>
        ${windowGrid(160, 80, 2, 2, 36, 12, 14, 6)}
        <text x="203" y="134" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9" font-weight="700">${t('Büro & Dienstleistung', 'Bureaux & services', 'Uffici & servizi')}</text>
        <text x="203" y="148" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="8.8">${t('Schallschutz am Gleis', 'Protection bruit', 'Protezione fonica')}</text>

        <!-- Wohn- und Geschäftshaus (ruhige Orientierung & belebtes EG) -->
        <rect x="272" y="42" width="224" height="120" fill="#FFFFFF" stroke="#212121" stroke-width="1.6"/>
        ${windowGrid(288, 54, 4, 2, 38, 15, 13, 7)}
        <text x="384" y="112" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="9.4" font-weight="700">${t('Wohnen (ruhige Orientierung & Mix)', 'Logements (orientation calme & mix)', 'Abitazioni (lato calmo & mix)')}</text>
        <rect x="284" y="124" width="200" height="38" fill="#E5E5E5" stroke="#212121" stroke-width="1"/>
        <path d="M281 124H487L484 131H284Z" fill="#EB0000"/>
        <text x="384" y="149" text-anchor="middle" fill="#151515" font-family="${sans}" font-size="9.2" font-weight="700">${t('Belebtes Erdgeschoss (Gewerbe)', 'Rez-de-chaussée animé (activités)', 'Piano terra attivo (attività)')}</text>

        <!-- Hof & Freiraum ohne Kollision mit Baumstämmen -->
        <text x="566" y="96" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9.4" font-weight="700">${t('Freiraum & Grünflächen', 'Espace libre & verdure', 'Spazi aperti & aree verdi')}</text>
        <path d="M540 162V134" stroke="#5A5A5A" stroke-width="1.5"/><circle cx="540" cy="122" r="13.5" fill="#B8D4BA" stroke="#6E9472" stroke-width="1.1"/><circle cx="536" cy="118" r="5.5" fill="#CEE3D0"/>
        <path d="M592 162V138" stroke="#5A5A5A" stroke-width="1.5"/><circle cx="592" cy="128" r="11.5" fill="#B8D4BA" stroke="#6E9472" stroke-width="1.1"/><circle cx="589" cy="125" r="4.8" fill="#CEE3D0"/>
        <path d="M0 162H640" stroke="#212121" stroke-width="1.6"/>

        <!-- Drei zentrale Wohnmodelle (interaktiv auswählbar) -->
        <g class="scene-zone" data-housing="free" tabindex="0" role="button" style="cursor:pointer;">
          <rect x="16" y="180" width="196" height="46" rx="8" fill="#F6F6F6" stroke="#5A5A5A" stroke-width="1.2"/>
          <text x="114" y="199" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="9.8" font-weight="700">${t('Übrige Wohnungen', 'Autres logements', 'Altre abitazioni')}</text>
          <text x="114" y="214" text-anchor="middle" fill="#444444" font-family="${sans}" font-size="8.6">${t('SBB · moderate Mietpreise', 'CFF · loyers modérés', 'FFS · pigioni moderate')}</text>
        </g>
        <g class="scene-zone" data-housing="sbb-model" tabindex="0" role="button" style="cursor:pointer;">
          <rect x="222" y="180" width="196" height="46" rx="8" fill="#EDF2FB" stroke="#2D327D" stroke-width="1.3"/>
          <text x="320" y="199" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9.8" font-weight="700">${t('Preisgünstig (SBB)', 'Loyer modéré (CFF)', 'Pigione moderata (FFS)')}</text>
          <text x="320" y="214" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="8.6">${t('Bestand der SBB · Günstigere Hälfte', 'Parc CFF · Moitié avantageuse', 'Parco FFS · Metà più favorevole')}</text>
        </g>
        <g class="scene-zone" data-housing="coop" tabindex="0" role="button" style="cursor:pointer;">
          <rect x="428" y="180" width="196" height="46" rx="8" fill="#FFF8F8" stroke="#EB0000" stroke-width="1.2"/>
          <text x="526" y="199" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="9.8" font-weight="700">${t('Gemeinnützig (Baurecht)', 'Utilité publique (superficie)', 'Utilità pubblica (superficie)')}</text>
          <text x="526" y="214" text-anchor="middle" fill="#444444" font-family="${sans}" font-size="8.6">${t('Genossenschaften · oft Kostenmiete', 'Coopératives · souvent loyer coûtant', 'Cooperative · spesso pigione ai costi')}</text>
        </g>
      `);

    // =========================================================================
    // SZENE 4, 5, 6 (Modul 03 / Kap. 05 — Tabs B, C, D)
    // =========================================================================
    case 'scene-4-workshop-transformation':
      return wrap('0 0 640 215', `
        ${defs('m03b')}
        <rect width="640" height="215" fill="#FFFFFF"/>
        <rect x="20" y="172" width="600" height="14" fill="url(#soil-hatch-m03b)"/>
        <rect x="20" y="16" width="206" height="26" rx="13" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.2"/>
        <text x="123" y="33" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9.6" font-weight="700">${t('Aktiver Betrieb: Eisenbahnrecht (BAV)', 'Exploitation active : OFT (PAP)', 'Esercizio attivo: UFT (PAP)')}</text>
        <rect x="242" y="16" width="378" height="26" rx="13" fill="#F6F6F6" stroke="#EB0000" stroke-width="1.2"/>
        <text x="431" y="33" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="9.6" font-weight="700">${t('Frei werdendes Areal: Raumplanung (Gemeinde / Kanton)', 'Aire libérée : aménagement (commune / canton)', 'Area liberata: pianificazione (Comune / Cantone)')}</text>

        <line x1="234" y1="48" x2="234" y2="172" stroke="#EB0000" stroke-width="1.3" stroke-dasharray="4 3"/>
        <path d="M24 172V110L74 86V110L124 86V110L174 86V172H24Z" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.5"/>
        <path d="M44 172V138H84V172M108 172V138H148V172" fill="#FFFFFF" stroke="#2D327D" stroke-width="1"/>
        <path d="M180 172H228" stroke="#2D327D" stroke-width="1.6" stroke-dasharray="6 4"/>
        <rect x="256" y="102" width="144" height="70" fill="#F6F6F6" stroke="#444444" stroke-width="1.2" stroke-dasharray="4 3"/>
        <path d="M328 172V54M328 54H424M328 54H292M402 54V90" stroke="#212121" stroke-width="1.4"/>
        <rect x="396" y="90" width="12" height="8" fill="#EB0000"/>
        <rect x="432" y="88" width="106" height="84" fill="#FFFFFF" stroke="#212121" stroke-width="1.4"/>
        ${windowGrid(446, 100, 3, 2, 20, 14, 9, 8)}
        <text x="485" y="158" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="8.8" font-weight="700">${t('Neues Quartier', 'Nouveau quartier', 'Nuovo quartiere')}</text>
        <path d="M572 172V144" stroke="#5A5A5A" stroke-width="1.5"/><circle cx="572" cy="132" r="13" fill="#B8D4BA" stroke="#6E9472" stroke-width="1.1"/><circle cx="568" cy="128" r="5" fill="#CEE3D0"/>
        <path d="M0 172H640" stroke="#212121" stroke-width="1.6"/>
      `);

    case 'scene-5-regional-station':
      return wrap('0 0 640 215', `
        ${defs('m03c')}
        <rect width="640" height="215" fill="#FFFFFF"/>
        <rect x="20" y="172" width="600" height="14" fill="url(#soil-hatch-m03c)"/>
        <rect x="20" y="16" width="268" height="26" rx="13" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.2"/>
        <text x="154" y="33" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9.6" font-weight="700">${t('Gleis & Perron: Eisenbahnrecht (BAV)', 'Voie & quai : droit ferroviaire (OFT)', 'Binari & marciapiede: diritto ferr. (UFT)')}</text>
        <rect x="304" y="16" width="316" height="26" rx="13" fill="#F6F6F6" stroke="#212121" stroke-width="1.2"/>
        <text x="462" y="33" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="9.6" font-weight="700">${t('Vorplatz · Velo · Bus: Gemeinde (RPG)', 'Parvis · vélo · bus : commune (LAT)', 'Piazzale · bici · bus: Comune (LPT)')}</text>

        <path d="M0 142Q140 102 320 132T640 124V172H0Z" fill="#F6F6F6" stroke="#DCDCDC" stroke-width="1"/>
        <line x1="296" y1="48" x2="296" y2="172" stroke="#EB0000" stroke-width="1.3" stroke-dasharray="4 3"/>
        <path d="M0 172H288" stroke="#2D327D" stroke-width="2"/>
        ${sbbTrainCrossSection(64, 120)}
        <rect x="172" y="108" width="112" height="64" fill="#FFFFFF" stroke="#212121" stroke-width="1.5"/>
        <path d="M164 108L228 72L292 108Z" fill="#E5E5E5" stroke="#212121" stroke-width="1.5"/>
        ${windowGrid(186, 122, 3, 1, 22, 16, 8, 4)}
        <circle cx="228" cy="94" r="7" fill="#FFFFFF" stroke="#212121" stroke-width="1.2"/>
        <path d="M228 94V90M228 94H231.5" stroke="#212121" stroke-width="1.1"/>
        <circle cx="228" cy="94" r="1.2" fill="#EB0000"/>
        <!-- Überdachte Velostation auf dem Vorplatz -->
        <g>
          <path d="M316 144H378M322 144V172M372 144V172" stroke="#2D327D" stroke-width="1.4"/>
          <circle cx="338" cy="164" r="5" fill="none" stroke="#EB0000" stroke-width="1.3"/>
          <circle cx="356" cy="164" r="5" fill="none" stroke="#EB0000" stroke-width="1.3"/>
          <path d="M338 164L345 155H353L356 164" fill="none" stroke="#EB0000" stroke-width="1.2"/>
          <text x="347" y="139" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="8.6" font-weight="700">${t('Velo', 'Vélo', 'Bici')}</text>
        </g>
        <!-- Vorplatz-Bus -->
        <g>
          <rect x="404" y="142" width="84" height="24" rx="4" fill="#FFFFFF" stroke="#2D327D" stroke-width="1.4"/>
          <rect x="404" y="142" width="84" height="5" rx="2" fill="#2D327D"/>
          <rect x="408" y="149" width="14" height="8" rx="1" fill="#212121"/>
          <rect x="426" y="149" width="16" height="8" rx="1" fill="#E5E5E5" stroke="#5A5A5A" stroke-width="0.7"/>
          <rect x="446" y="149" width="16" height="8" rx="1" fill="#E5E5E5" stroke="#5A5A5A" stroke-width="0.7"/>
          <rect x="466" y="149" width="16" height="8" rx="1" fill="#E5E5E5" stroke="#5A5A5A" stroke-width="0.7"/>
          <circle cx="422" cy="168" r="4" fill="#212121"/><circle cx="470" cy="168" r="4" fill="#212121"/>
        </g>
        <path d="M532 172V146" stroke="#5A5A5A" stroke-width="1.5"/><circle cx="532" cy="134" r="12" fill="#B8D4BA" stroke="#6E9472" stroke-width="1.1"/>
        <path d="M0 172H640" stroke="#212121" stroke-width="1.6"/>
      `);

    case 'scene-6-edge-parcel':
      return wrap('0 0 640 215', `
        ${defs('m03d')}
        <rect width="640" height="215" fill="#FFFFFF"/>
        <rect x="20" y="172" width="600" height="14" fill="url(#soil-hatch-m03d)"/>
        <rect x="20" y="16" width="268" height="26" rx="13" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.2"/>
        <text x="154" y="33" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9.5" font-weight="700">${t('Gleisabstand & Sicherheit: Bund (EBG / BAV)', 'Distance & sécurité : Conféd. (LCdF / OFT)', 'Distanza & sicurezza: Confed. (Lferr / UFT)')}</text>
        <rect x="304" y="16" width="316" height="26" rx="13" fill="#F6F6F6" stroke="#EB0000" stroke-width="1.2"/>
        <text x="462" y="33" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="9.5" font-weight="700">${t('Nach Entlassung: Raumplanung (Gemeinde)', 'Après libération : aménagement (commune)', 'Dopo svincolo: pianificazione (Comune)')}</text>

        <line x1="242" y1="48" x2="242" y2="172" stroke="#EB0000" stroke-width="1.3" stroke-dasharray="4 3"/>
        <path d="M0 132H180L230 172H0Z" fill="#EDF2FB" stroke="#2D327D" stroke-width="1.2"/>
        <path d="M0 132H180" stroke="#2D327D" stroke-width="2.2"/>
        ${sbbTrainCrossSection(64, 80)}
        <text x="90" y="156" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9" font-weight="700">${t('Bahndamm', 'Talus ferroviaire', 'Rilevato ferroviario')}</text>
        <path d="M180 132V102" stroke="#444444" stroke-width="1.8"/>
        <path d="M184 114H238" stroke="#2D327D" stroke-width="1.4" stroke-dasharray="3 2"/>
        <text x="211" y="106" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9" font-weight="700">${t('Abstand', 'Distance', 'Distanza')}</text>

        <rect x="252" y="138" width="144" height="34" fill="#FFFFFF" stroke="#EB0000" stroke-width="1.6" stroke-dasharray="5 3"/>
        <text x="324" y="159" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="10.2" font-weight="700">${t('Prüfparzelle', 'Parcelle examinée', 'Particella in esame')}</text>
        <path d="M416 172V148" stroke="#5A5A5A" stroke-width="1.5"/><circle cx="416" cy="136" r="12" fill="#B8D4BA" stroke="#6E9472" stroke-width="1.1"/>
        <rect x="452" y="108" width="88" height="64" fill="#FFFFFF" stroke="#444444" stroke-width="1.2"/>
        <path d="M446 108L496 80L546 108Z" fill="#E5E5E5" stroke="#444444" stroke-width="1.2"/>
        ${windowGrid(468, 122, 2, 2, 20, 14, 16, 8)}
        <path d="M0 172H640" stroke="#212121" stroke-width="1.6"/>
      `);

    // =========================================================================
    // SZENE 7: Eigentumsschnitt Boden vs. Gebäude (Modul 05 / Kap. 07)
    // =========================================================================
    case 'scene-7-leasehold-architecture':
      return wrap('0 0 680 242', `
        ${defs('m05')}
        <rect width="680" height="242" fill="#FFFFFF"/>

        <!-- Top grouping: Halteorientierung vs Ausnahme -->
        <rect x="14" y="8" width="484" height="22" rx="4" fill="#EDF2FB" stroke="#2D327D" stroke-width="1.1"/>
        <text x="256" y="22.5" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="10" font-weight="700">${t('Strategische Halteorientierung (Boden bleibt grundsätzlich bei SBB AG)', 'Détention stratégique (le sol reste en principe CFF SA)', 'Mantenimento strategico (il suolo resta di regola FFS SA)')}</text>
        <rect x="512" y="8" width="152" height="22" rx="4" fill="#F6F6F6" stroke="#5A5A5A" stroke-width="1.1" stroke-dasharray="4 2"/>
        <text x="588" y="22.5" text-anchor="middle" fill="#444444" font-family="${sans}" font-size="10" font-weight="700">${t('Seltene Ausnahme', 'Rare exception', 'Rara eccezione')}</text>

        <!-- 1. Selbst halten -->
        <g class="scene-zone" data-inst="hold" tabindex="0" role="button" style="cursor:pointer;" transform="translate(14, 40)">
          <rect width="152" height="186" rx="8" fill="#F6F6F6" stroke="#DCDCDC" stroke-width="1.1"/>
          <text x="76" y="23" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="10.8" font-weight="700">${t('1. Selbst halten', '1. Conserver', '1. Mantenere')}</text>
          <rect x="26" y="40" width="100" height="68" fill="#FFFFFF" stroke="#2D327D" stroke-width="1.7"/>
          ${windowGrid(38, 48, 3, 2, 18, 11, 11, 5)}
          <text x="76" y="99" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="8.8" font-weight="700">${t('Gebäude: SBB AG', 'Bâtiment : CFF SA', 'Edificio: FFS SA')}</text>
          <rect x="14" y="114" width="124" height="26" fill="#2D327D"/>
          <text x="76" y="131" text-anchor="middle" fill="#FFFFFF" font-family="${sans}" font-size="10" font-weight="700">${t('Boden: SBB AG', 'Sol : CFF SA', 'Suolo: FFS SA')}</text>
          <text x="76" y="166" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="10.2" font-weight="700">${t('→ Laufende Mieten', '→ Loyers courants', '→ Affitti correnti')}</text>
        </g>

        <!-- 2. Partnerschaft (Boden bleibt im Projekt/SBB-Verbund, Gebäude geteilt — OHNE Fenster-/Text-Kollision!) -->
        <g class="scene-zone" data-inst="partner" tabindex="0" role="button" style="cursor:pointer;" transform="translate(180, 40)">
          <rect width="152" height="186" rx="8" fill="#F6F6F6" stroke="#DCDCDC" stroke-width="1.1"/>
          <text x="76" y="23" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="10.8" font-weight="700">${t('2. Partnerschaft', '2. Partenariat', '2. Partenariato')}</text>
          <rect x="26" y="40" width="50" height="68" fill="#FFFFFF" stroke="#2D327D" stroke-width="1.5"/>
          <rect x="76" y="40" width="50" height="68" fill="#E9ECEF" stroke="#212121" stroke-width="1.5"/>
          <line x1="76" y1="40" x2="76" y2="108" stroke="#2D327D" stroke-width="1.4" stroke-dasharray="3 2"/>
          ${windowGrid(33, 48, 2, 2, 14, 11, 8, 5)}
          ${windowGrid(83, 48, 2, 2, 14, 11, 8, 5)}
          <text x="51" y="99" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="8.6" font-weight="700">${t('SBB', 'CFF', 'FFS')}</text>
          <text x="101" y="99" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="8.6" font-weight="700">${t('Partner', 'Part.', 'Partner')}</text>
          <rect x="14" y="114" width="124" height="26" fill="#2D327D"/>
          <text x="76" y="131" text-anchor="middle" fill="#FFFFFF" font-family="${sans}" font-size="9.5" font-weight="700">${t('Boden: SBB AG / Projekt', 'Sol : CFF SA / projet', 'Suolo: FFS SA / prog.')}</text>
          <text x="76" y="166" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="10.2" font-weight="700">${t('→ Anteilige Erträge', '→ Revenus partagés', '→ Ricavi ripartiti')}</text>
        </g>

        <!-- 3. Baurecht (ZGB Art. 779) -->
        <g class="scene-zone" data-inst="baurecht" tabindex="0" role="button" style="cursor:pointer;" transform="translate(346, 40)">
          <rect width="152" height="186" rx="8" fill="#F6F6F6" stroke="#DCDCDC" stroke-width="1.1"/>
          <text x="76" y="23" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="10.8" font-weight="700">${t('3. Baurecht (ZGB)', '3. Superficie (CC)', '3. Superficie (CC)')}</text>
          <rect x="26" y="38" width="100" height="65" fill="#FFFFFF" stroke="#212121" stroke-width="1.6"/>
          ${windowGrid(38, 46, 3, 2, 18, 11, 11, 5)}
          <text x="76" y="96" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="8.8" font-weight="700">${t('Gebäude: Dritte', 'Bâtiment : tiers', 'Edificio: terzi')}</text>
          <path d="M12 108.5H140" stroke="#EB0000" stroke-width="2.2" stroke-dasharray="5 3"/>
          <rect x="14" y="114" width="124" height="26" fill="#2D327D"/>
          <text x="76" y="131" text-anchor="middle" fill="#FFFFFF" font-family="${sans}" font-size="10" font-weight="700">${t('Boden bleibt SBB AG', 'Sol reste CFF SA', 'Suolo resta FFS SA')}</text>
          <text x="76" y="166" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="10.2" font-weight="700">${t('→ Baurechtszins', '→ Rente superficie', '→ Canone superficie')}</text>
        </g>

        <!-- 4. Verkauf -->
        <g class="scene-zone" data-inst="sale" tabindex="0" role="button" style="cursor:pointer;" transform="translate(512, 40)">
          <rect width="152" height="186" rx="8" fill="#F6F6F6" stroke="#DCDCDC" stroke-width="1.1"/>
          <text x="76" y="23" text-anchor="middle" fill="#5A5A5A" font-family="${sans}" font-size="10.8" font-weight="700">${t('4. Verkauf', '4. Vente', '4. Vendita')}</text>
          <rect x="26" y="40" width="100" height="68" fill="#FFFFFF" stroke="#5A5A5A" stroke-width="1.5"/>
          ${windowGrid(38, 48, 3, 2, 18, 11, 11, 5)}
          <text x="76" y="99" text-anchor="middle" fill="#5A5A5A" font-family="${sans}" font-size="8.8" font-weight="700">${t('Gebäude: Dritte', 'Bâtiment : tiers', 'Edificio: terzi')}</text>
          <rect x="14" y="114" width="124" height="26" fill="#5A5A5A"/>
          <text x="76" y="131" text-anchor="middle" fill="#FFFFFF" font-family="${sans}" font-size="10" font-weight="700">${t('Boden: Dritte', 'Sol : tiers', 'Suolo: terzi')}</text>
          <text x="76" y="166" text-anchor="middle" fill="#5A5A5A" font-family="${sans}" font-size="10.2" font-weight="700">${t('→ Einmaliger Erlös', '→ Produit unique', '→ Ricavo unico')}</text>
        </g>
      `);

    // =========================================================================
    // SZENE 8: 3-Ebenen-Finanzschema (Modul 06 / Kap. 08)
    // =========================================================================
    case 'scene-8-finance-circuit':
      return wrap('0 0 680 252', `
        <rect width="680" height="252" fill="#FFFFFF"/>

        <!-- 1. Ertragsquellen -->
        <g class="scene-zone" data-fin="revenue" tabindex="0" role="button" style="cursor:pointer;">
          <rect x="18" y="14" width="144" height="24" rx="12" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.2"/>
          <text x="90" y="30" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="10" font-weight="700">${t('Bahnhof & Läden', 'Gares & commerces', 'Stazioni & negozi')}</text>
          <rect x="18" y="44" width="144" height="24" rx="12" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.2"/>
          <text x="90" y="60" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="10" font-weight="700">${t('Wohnen & Büro', 'Logement & bureaux', 'Abitare & uffici')}</text>
          <rect x="18" y="74" width="144" height="24" rx="12" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.2"/>
          <text x="90" y="90" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="10" font-weight="700">${t('Baurecht & Übrige', 'Superficie & autres', 'Superficie & altri')}</text>

          <path d="M162 26C190 26 190 54 218 54M162 56C190 56 190 54 218 54M162 86C190 86 190 54 218 54" stroke="#2D327D" stroke-width="2.2" opacity="0.8"/>
          <path d="M218 54H274" stroke="#2D327D" stroke-width="11" opacity="0.16"/>
          <path d="M218 54H274" stroke="#2D327D" stroke-width="2.4"/>
          <text x="246" y="38" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9.5" font-weight="700">${t('Erträge', 'Produits', 'Ricavi')}</text>
        </g>

        <!-- 2. Laufender Aufwand (Kurve endet sauber an Oberkante y=78!) -->
        <g class="scene-zone" data-fin="costs" tabindex="0" role="button" style="cursor:pointer;">
          <path d="M274 54C296 54 308 66 322 76" stroke="#444444" stroke-width="1.6" stroke-dasharray="4 2"/>
          <polygon points="317,75 325,78 322,70" fill="#444444"/>
          <rect x="282" y="78" width="242" height="23" rx="5" fill="#F6F6F6" stroke="#5A5A5A" stroke-width="1.1"/>
          <text x="403" y="93" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="9.4" font-weight="700">${t('− Betrieb, Unterhalt, Abschr. & Zins', '− Exploit., entretien, amort. & intérêts', '− Eserc., manut., ammort. & interessi')}</text>
          <path d="M274 54H390" stroke="#212121" stroke-width="7" opacity="0.13"/>
          <path d="M274 54H390" stroke="#212121" stroke-width="2.2"/>
          <polygon points="386,49 396,54 386,59" fill="#212121"/>
        </g>

        <!-- 3. Divisionsergebnis + Getrennte Mechanismen (Ebene B ohne doppelte 1/2/3-Nummern) -->
        <g class="scene-zone" data-fin="result" tabindex="0" role="button" style="cursor:pointer;">
          <circle cx="408" cy="54" r="11" fill="#2D327D"/>
          <text x="408" y="58" text-anchor="middle" fill="#FFFFFF" font-family="${sans}" font-size="12" font-weight="700">=</text>
          <path d="M419 54H442" stroke="#2D327D" stroke-width="2.2"/>
          <polygon points="438,49 448,54 438,59" fill="#2D327D"/>
          <rect x="448" y="22" width="214" height="48" rx="6" fill="#EDF2FB" stroke="#2D327D" stroke-width="1.6"/>
          <text x="555" y="42" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="10.5" font-weight="700">${t('Divisionsergebnis → SBB AG', 'Résultat division → CFF SA', 'Risultato divisione → FFS SA')}</text>
          <text x="555" y="59" text-anchor="middle" fill="#151515" font-family="${sans}" font-size="9.5" font-weight="700">${t('100 % der Erträge im Bahnsystem', '100 % des produits dans le rail', '100 % dei ricavi nel sistema rail')}</text>

          <line x1="18" y1="113" x2="662" y2="113" stroke="#DCDCDC" stroke-width="1.1" stroke-dasharray="4 3"/>
          <text x="340" y="127" text-anchor="middle" fill="#4A5568" font-family="${sans}" font-size="8.8" font-weight="700">${t('EBENE B · GETRENNTE MECHANISMEN (KEINE DIREKTE AUFTEILUNG DES ERGEBNISSES)', 'NIVEAU B · MÉCANISMES DISTINCTS (SANS RÉPARTITION DIRECTE DU RÉSULTAT)', 'LIVELLO B · MECCANISMI DISTINTI (SENZA RIPARTIZIONE DIRETTA DEL RISULTATO)')}</text>

          <rect x="18" y="135" width="206" height="44" rx="6" fill="#FFFFFF" stroke="#2D327D" stroke-width="1.2" stroke-dasharray="4 3"/>
          <text x="121" y="153" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9.5" font-weight="700">${t('Portfolio-Investitionen', 'Investissements portefeuille', 'Investimenti portafoglio')}</text>
          <text x="121" y="168" text-anchor="middle" fill="#444444" font-family="${sans}" font-size="8.8">${t('Konzernfinanzierung / Partner', 'Financement groupe / partenaires', 'Finanziamento Gruppo / partner')}</text>

          <rect x="237" y="135" width="206" height="44" rx="6" fill="#FFFFFF" stroke="#5A5A5A" stroke-width="1.2" stroke-dasharray="4 3"/>
          <text x="340" y="153" text-anchor="middle" fill="#151515" font-family="${sans}" font-size="9.5" font-weight="700">${t('Ausgleich SBB Infrastruktur', 'Compensation Infrastructure', 'Compensazione Infrastruttura')}</text>
          <text x="340" y="168" text-anchor="middle" fill="#444444" font-family="${sans}" font-size="8.8">${t('Jährlich gemäss Eignerzielen', 'Annuelle selon objectifs', 'Annuale secondo obiettivi')}</text>

          <rect x="456" y="135" width="206" height="44" rx="6" fill="#FFFFFF" stroke="#A20013" stroke-width="1.2" stroke-dasharray="4 3"/>
          <text x="559" y="153" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="9.5" font-weight="700">${t('PK-bezogene Beiträge (ab 2007)', 'Contributions CP (dès 2007)', 'Contributi CP (dal 2007)')}</text>
          <text x="559" y="168" text-anchor="middle" fill="#444444" font-family="${sans}" font-size="8.8">${t('Eigene Regeln & Zeiträume', 'Règles & périodes propres', 'Regole & periodi propri')}</text>
        </g>

        <!-- Trennschranke & Separate BIF-Bundesspur -->
        <g class="scene-zone" data-fin="bif" tabindex="0" role="button" style="cursor:pointer;">
          <path d="M18 193H662" stroke="#EB0000" stroke-width="1.4" stroke-dasharray="6 4"/>
          <rect x="18" y="203" width="644" height="36" rx="8" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.3"/>
          <text x="340" y="225" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="10.2" font-weight="700">${t('Separate Bundesspur: Bund → BIF & Leistungsvereinbarungen → Schienennetz & Stellwerke', 'Voie fédérale séparée : Confédération → FIF & conventions → Réseau ferré & signaux', 'Corsia federale separata: Confederazione → FIF & convenzioni → Rete ferroviaria & impianti')}</text>
        </g>
      `);

    // =========================================================================
    // SZENE 9: 4-Ebenen Steuerung & Kontrolle mit präzisen Pfeilen & Icons (Modul 07 / Kap. 02)
    // =========================================================================
    case 'scene-9-governance-architecture':
      return wrap('0 0 680 232', `
        <rect width="680" height="232" fill="#FFFFFF"/>

        <!-- 1. Bundesrat & Parlament -> 2. Organe der SBB -->
        <path d="M54 78V128" stroke="#2D327D" stroke-width="2"/>
        <polygon points="49,124 54,134 59,124" fill="#2D327D"/>
        <text x="66" y="106" fill="#2D327D" font-family="${sans}" font-size="9.8" font-weight="700">${t('Strategische Leitplanken', 'Cadre stratégique', 'Linee guida strategiche')}</text>

        <!-- 3. BAV / Kantone / Gemeinden -> 2. SBB (Planung & Bewilligung) -->
        <path d="M388 68L304 130" stroke="#212121" stroke-width="1.9"/>
        <polygon points="309,132 298,135 303,124" fill="#212121"/>
        <text x="330" y="88" text-anchor="end" fill="#212121" font-family="${sans}" font-size="9.8" font-weight="700">${t('Planung & Bewilligung', 'Planification & permis', 'Pianificazione & licenze')}</text>
        <text x="330" y="101" text-anchor="end" fill="#5A5A5A" font-family="${sans}" font-size="9.2">${t('(PGV / RPG)', '(PAP / LAT)', '(PAP / LPT)')}</text>

        <!-- 4. Revision / EFK -> 2. SBB (Finanz- & Fachprüfung) -->
        <path d="M386 168H298" stroke="#2D327D" stroke-width="1.8"/>
        <polygon points="302,163 292,168 302,173" fill="#2D327D"/>
        <text x="342" y="157" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9.4" font-weight="700">${t('Revision & Prüfung', 'Audit & contrôle', 'Revisione & verifica')}</text>

        <!-- 4. Gerichte -> 3. Behördenverfahren (Rechtskontrolle) -->
        <path d="M522 132V78" stroke="#2D327D" stroke-width="1.8"/>
        <polygon points="517,82 522,72 527,82" fill="#2D327D"/>
        <text x="533" y="102" fill="#2D327D" font-family="${sans}" font-size="9.6" font-weight="700">${t('Rechtskontrolle', 'Contrôle judiciaire', 'Controllo giudiziario')}</text>
        <text x="533" y="115" fill="#5A5A5A" font-family="${sans}" font-size="9">${t('(Gerichte / Beschwerden)', '(Tribunaux / recours)', '(Tribunali / ricorsi)')}</text>

        <!-- 1. Bundesrat & Parlament (2D-Bundeshaus-Aufriss) -->
        <g class="scene-zone" data-gov="federal" tabindex="0" role="button" style="cursor:pointer;" transform="translate(16, 16)">
          <rect x="14" y="28" width="12" height="18" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.3"/>
          <rect x="50" y="28" width="12" height="18" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.3"/>
          <rect x="26" y="23" width="24" height="23" fill="#FFFFFF" stroke="#2D327D" stroke-width="1.4"/>
          <polygon points="24,23 38,16 52,23" fill="#EDF2FB" stroke="#2D327D" stroke-width="1.3"/>
          <path d="M31 17C31 9 45 9 45 17" fill="#D5E5D8" stroke="#2D327D" stroke-width="1.3"/>
          <line x1="38" y1="10.5" x2="38" y2="7" stroke="#2D327D" stroke-width="1.2"/>
          <line x1="32" y1="27" x2="32" y2="46" stroke="#2D327D" stroke-width="1"/>
          <line x1="38" y1="27" x2="38" y2="46" stroke="#2D327D" stroke-width="1"/>
          <line x1="44" y1="27" x2="44" y2="46" stroke="#2D327D" stroke-width="1"/>
          <line x1="11" y1="46" x2="65" y2="46" stroke="#2D327D" stroke-width="1.5"/>
          <text x="74" y="24" fill="#2D327D" font-family="${sans}" font-size="11.2" font-weight="700">${t('1. Bundesrat & Parlament', '1. Conseil fédéral & Parlement', '1. Consiglio fed. & Parlamento')}</text>
          <text x="74" y="42" fill="#444444" font-family="${sans}" font-size="10">${t('4-Jahres-Ziele · Gesetze · Oberaufsicht', 'Objectifs 4 ans · Lois · Haute surveillance', 'Obiettivi 4 anni · Leggi · Alta vigilanza')}</text>
        </g>

        <!-- 3. Behörden -->
        <g class="scene-zone" data-gov="authorities" tabindex="0" role="button" style="cursor:pointer;" transform="translate(384, 16)">
          <circle cx="34" cy="30" r="18" fill="#F6F6F6" stroke="#212121" stroke-width="1.5"/>
          <path d="M24 30L31 37L45 22" stroke="#EB0000" stroke-width="2.2"/>
          <text x="62" y="24" fill="#212121" font-family="${sans}" font-size="11.2" font-weight="700">${t('3. BAV · Kantone · Gemeinden', '3. OFT · Cantons · Communes', '3. UFT · Cantoni · Comuni')}</text>
          <text x="62" y="42" fill="#444444" font-family="${sans}" font-size="10">${t('Planung · Bewilligung (PGV / RPG)', 'Planification · Permis (PAP / LAT)', 'Pianificazione · Licenze (PAP / LPT)')}</text>
        </g>

        <!-- 2. SBB Organe -->
        <g class="scene-zone" data-gov="sbb" tabindex="0" role="button" style="cursor:pointer;" transform="translate(16, 140)">
          <rect x="15" y="10" width="46" height="34" rx="4" fill="#EB0000"/>
          <text x="38" y="31" text-anchor="middle" fill="#FFFFFF" font-family="${sans}" font-size="12" font-weight="800">SBB</text>
          <text x="74" y="22" fill="#A20013" font-family="${sans}" font-size="11.2" font-weight="700">${t('2. Organe der SBB', '2. Organes des CFF', '2. Organi delle FFS')}</text>
          <text x="74" y="40" fill="#212121" font-family="${sans}" font-size="9.8">${t('VR · Konzernleitung · SBB Immobilien', 'CA · Direction · CFF Immobilier', 'CdA · Direzione · FFS Immobili')}</text>
        </g>

        <!-- 4. Revision, EFK & Gerichte (echte Waage mit Waagschalen statt Kreuz!) -->
        <g class="scene-zone" data-gov="control" tabindex="0" role="button" style="cursor:pointer;" transform="translate(384, 140)">
          <path d="M22 44H46M34 11V44M16 17H52" stroke="#2D327D" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="34" cy="17" r="2.2" fill="#2D327D"/>
          <path d="M16 17L11 29M16 17L21 29" stroke="#2D327D" stroke-width="1.1"/>
          <path d="M9.5 29Q16 34 22.5 29Z" fill="#EDF2FB" stroke="#2D327D" stroke-width="1.2"/>
          <path d="M52 17L47 29M52 17L57 29" stroke="#2D327D" stroke-width="1.1"/>
          <path d="M45.5 29Q52 34 58.5 29Z" fill="#EDF2FB" stroke="#2D327D" stroke-width="1.2"/>
          <text x="66" y="22" fill="#2D327D" font-family="${sans}" font-size="11.2" font-weight="700">${t('4. Revision · EFK · Gerichte', '4. Révision · CDF · Tribunaux', '4. Revisione · CDF · Tribunali')}</text>
          <text x="66" y="40" fill="#212121" font-family="${sans}" font-size="9.8">${t('Finanz-, Aufsichts- & Rechtskontrolle', 'Contrôle financier & judiciaire', 'Controllo finanziario & giudiziario')}</text>
        </g>
      `);

    // =========================================================================
    // SZENE 10: 3-Spur-Entwicklungslinien ab 1998/1999 mit 4-stelligen Jahreszahlen (Modul 08 / Kap. 01)
    // =========================================================================
    case 'scene-10-evolution-arc':
      return wrap('0 0 680 206', `
        <rect width="680" height="206" fill="#FFFFFF"/>

        <!-- Linker Ausgangspunkt (ohne toten Schein-Link) -->
        <rect x="12" y="34" width="102" height="154" rx="8" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.3" stroke-dasharray="4 2"/>
        <text x="63" y="64" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9.8" font-weight="700">${t('Vor 1998/99', 'Avant 1998/99', 'Prima 1998/99')}</text>
        <text x="63" y="92" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="9.8" font-weight="700">${t('Bodenbestand', 'Patrimoine', 'Patrimonio')}</text>
        <text x="63" y="107" text-anchor="middle" fill="#5A5A5A" font-family="${sans}" font-size="9.2">${t('aus Bahnbau', 'issu du rail', 'ferroviario')}</text>
        <text x="63" y="134" text-anchor="middle" fill="#5A5A5A" font-family="${sans}" font-size="8.8">${t('seit 1850er', 'dès années 1850', 'dagli anni 1850')}</text>

        <!-- Zwei klare Zeitphasen oben (statt kryptischem „Bündelung vor PK/Infra“) -->
        <rect x="120" y="6" width="246" height="20" rx="4" fill="#F6F6F6"/>
        <text x="243" y="19.5" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="8.6" font-weight="700">${t('1998–2006 · Aufbau, Bündelung & Bereinigung', '1998–2006 · Création, regroupement & apurement', '1998–2006 · Avvio, accorpamento & rettifica')}</text>
        <line x1="372" y1="10" x2="372" y2="190" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="3 3"/>
        <rect x="378" y="6" width="200" height="20" rx="4" fill="#FFF8F8"/>
        <text x="478" y="19.5" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="8.6" font-weight="700">${t('Ab 2006/07 · Beiträge, Division & Halten', 'Dès 2006/07 · Contributions & détention', 'Dal 2006/07 · Contributi & mantenimento')}</text>

        <!-- Rechter Zielpunkt: Heute -->
        <rect x="586" y="34" width="82" height="154" rx="8" fill="#EDF2FB" stroke="#2D327D" stroke-width="1.4"/>
        <text x="627" y="64" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9.8" font-weight="700">${t('Heute', 'Aujourd’hui', 'Oggi')}</text>
        <text x="627" y="92" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="9.5" font-weight="700">${t('Mehrfach-', 'Mandat', 'Mandato')}</text>
        <text x="627" y="106" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="9.5" font-weight="700">${t('auftrag', 'multiple', 'multiplo')}</text>
        <text x="627" y="134" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="8.6" font-weight="700">${t('100 % Bahn', '100 % rail', '100 % ferrovia')}</text>

        <!-- Spur Organisation -->
        <g data-metro-track="org">
          <path d="M114 60H586" stroke="#2D327D" stroke-width="3"/>
          <text x="124" y="48" fill="#2D327D" font-family="${sans}" font-size="9.6" font-weight="700">${t('Organisation', 'Organisation', 'Organizzazione')}</text>
          <circle cx="164" cy="60" r="5.5" fill="#2D327D"/><text x="164" y="78" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9" font-weight="700">${t('1998/99 SBB AG', '1998/99 CFF SA', '1998/99 FFS SA')}</text>
          <circle cx="282" cy="60" r="5.5" fill="#2D327D"/><text x="282" y="78" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9" font-weight="700">${t('2003 Auslagerung', '2003 Détachement', '2003 Scorporo')}</text>
          <circle cx="446" cy="60" r="5.5" fill="#2D327D"/><text x="446" y="78" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9" font-weight="700">${t('2009 Division', '2009 Division', '2009 Divisione')}</text>
        </g>

        <!-- Spur Finanzen -->
        <g data-metro-track="finance">
          <path d="M114 112H586" stroke="#EB0000" stroke-width="3"/>
          <text x="124" y="100" fill="#A20013" font-family="${sans}" font-size="9.6" font-weight="700">${t('Finanzen', 'Finances', 'Finanze')}</text>
          <circle cx="312" cy="112" r="5.5" fill="#EB0000"/><text x="304" y="130" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="9" font-weight="700">${t('2003–06 Bereinigung', '2003–06 Apurement', '2003–06 Rettifica')}</text>
          <circle cx="436" cy="112" r="5.5" fill="#EB0000"/><text x="444" y="130" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="9" font-weight="700">${t('ab 2006/07 PK & Infra', 'dès 2006/07 CP & Infra', 'dal 2006/07 CP & Infra')}</text>
        </g>

        <!-- Spur Strategie -->
        <g data-metro-track="strategy">
          <path d="M114 164H586" stroke="#212121" stroke-width="3"/>
          <text x="124" y="152" fill="#212121" font-family="${sans}" font-size="9.6" font-weight="700">${t('Strategie', 'Stratégie', 'Strategia')}</text>
          <circle cx="218" cy="164" r="5.5" fill="#212121"/><text x="218" y="182" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="9" font-weight="700">${t('2001 Strategie', '2001 Stratégie', '2001 Strategia')}</text>
          <circle cx="442" cy="164" r="5.5" fill="#212121"/><text x="438" y="182" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="9" font-weight="700">${t('2011 Eigeninvest.', '2011 Invest. propres', '2011 Invest. propri')}</text>
          <circle cx="538" cy="164" r="6.5" fill="#EB0000"/><text x="538" y="182" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="9" font-weight="700">${t('2017/19 Halten', '2017/19 Détenir', '2017/19 Mantenere')}</text>
        </g>
      `);

    // =========================================================================
    // OVERVIEW PANORAMA (STAGES 1–6 + 4 ZOOM SUB-VIEWS)
    // =========================================================================
    case 'scene-evolving-panorama': {
      // =====================================================================
      // VERTICAL 2.5D EXTRUDED CARTOGRAPHIC TRACK SPINE (680×640)
      // Inspired by 3D urban vector maps: top-down plan + consistent 2.5D
      // roof offset (dx = +0.28h, dy = -0.56h), backface-culled wall shading,
      // ground drop shadows, cubic Bézier railway switches & map POI badges.
      // =====================================================================
        const toPts = (arr) => arr.map(([x, y]) => `${+x.toFixed(1)},${+y.toFixed(1)}`).join(' ');
        const mapExtrude = (pts, h, {
          roof = '#FFFFFF',
          wallS = '#C7D0DF',
          wallW = '#DFE5F0',
          stroke = '#4A5568',
          sw = 1.05,
          shadow = true,
          courtyard = null,
          ridge = null,
          roofGrid = false
        } = {}) => {
          const dx = +(h * 0.28).toFixed(2);
          const dy = +(-h * 0.56).toFixed(2);
          const n = pts.length;
          let area2 = 0;
          for (let i = 0; i < n; i++) {
            const [x1, y1] = pts[i];
            const [x2, y2] = pts[(i + 1) % n];
            area2 += (x1 * y2 - x2 * y1);
          }
          const sign = area2 >= 0 ? 1 : -1;
          let out = '';

          // 1. Soft ground drop shadow toward Bottom-Right (+x, +y)
          if (shadow) {
            const shx = h * 0.34, shy = h * 0.22;
            const shPts = pts.map(([x, y]) => [x + shx, y + shy]);
            out += `<polygon points="${toPts(shPts)}" fill="#151515" opacity="0.09"/>`;
          }

          // 2. Collect visible exterior walls via camera dot-product & sort back-to-front
          const walls = [];
          for (let i = 0; i < n; i++) {
            const p1 = pts[i];
            const p2 = pts[(i + 1) % n];
            const ex = p2[0] - p1[0];
            const ey = p2[1] - p1[1];
            const vis = sign * (dy * ex - dx * ey);
            if (vis > 0.05) {
              const len = Math.hypot(ex, ey) || 1;
              const nx = sign * (ey / len);
              const ny = sign * (-ex / len);
              // South-dominated faces get deeper shade; West-dominated faces catch light
              const fill = ny > Math.abs(nx) * 0.45 ? wallS : wallW;
              const midX = (p1[0] + p2[0]) / 2;
              const midY = (p1[1] + p2[1]) / 2;
              const depthKey = 0.56 * midY - 0.28 * midX;
              walls.push({ p1, p2, fill, depthKey });
            }
          }
          walls.sort((a, b) => a.depthKey - b.depthKey);
          for (const w of walls) {
            const quad = [
              w.p1,
              w.p2,
              [w.p2[0] + dx, w.p2[1] + dy],
              [w.p1[0] + dx, w.p1[1] + dy]
            ];
            out += `<polygon points="${toPts(quad)}" fill="${w.fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
          }

          // 3. Elevated lit roof polygon (+ optional pitched ridge, courtyard or skylight)
          const roofPts = pts.map(([x, y]) => [x + dx, y + dy]);
          out += `<polygon points="${toPts(roofPts)}" fill="${roof}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;

          if (courtyard) {
            const cPts = courtyard.map(([x, y]) => [x + dx, y + dy]);
            out += `<polygon points="${toPts(cPts)}" fill="#D7E2D8" stroke="${stroke}" stroke-width="0.9" stroke-linejoin="round"/>`;
          }
          if (ridge) {
            const [[rx1, ry1], [rx2, ry2], rh] = ridge;
            const px1 = rx1 + dx, py1 = ry1 + dy - rh * 0.56;
            const px2 = rx2 + dx, py2 = ry2 + dy - rh * 0.56;
            out += `<line x1="${px1.toFixed(1)}" y1="${py1.toFixed(1)}" x2="${px2.toFixed(1)}" y2="${py2.toFixed(1)}" stroke="${stroke}" stroke-width="1"/>`;
            out += `<line x1="${roofPts[0][0].toFixed(1)}" y1="${roofPts[0][1].toFixed(1)}" x2="${px1.toFixed(1)}" y2="${py1.toFixed(1)}" stroke="${stroke}" stroke-width="0.7" opacity="0.55"/>`;
            out += `<line x1="${roofPts[3][0].toFixed(1)}" y1="${roofPts[3][1].toFixed(1)}" x2="${px1.toFixed(1)}" y2="${py1.toFixed(1)}" stroke="${stroke}" stroke-width="0.7" opacity="0.55"/>`;
            out += `<line x1="${roofPts[1][0].toFixed(1)}" y1="${roofPts[1][1].toFixed(1)}" x2="${px2.toFixed(1)}" y2="${py2.toFixed(1)}" stroke="${stroke}" stroke-width="0.7" opacity="0.55"/>`;
            out += `<line x1="${roofPts[2][0].toFixed(1)}" y1="${roofPts[2][1].toFixed(1)}" x2="${px2.toFixed(1)}" y2="${py2.toFixed(1)}" stroke="${stroke}" stroke-width="0.7" opacity="0.55"/>`;
          }
          if (roofGrid && pts.length === 4) {
            const [a, b, c, d] = roofPts;
            for (let t0 = 0.25; t0 < 0.99; t0 += 0.25) {
              const sx = a[0] + (b[0] - a[0]) * t0;
              const sy = a[1] + (b[1] - a[1]) * t0;
              const ex = d[0] + (c[0] - d[0]) * t0;
              const ey = d[1] + (c[1] - d[1]) * t0;
              out += `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${stroke}" stroke-width="0.65" opacity="0.35"/>`;
            }
          }
          return out;
        };

        const mapBox = (x, y, w, d, h, opts = {}) =>
          mapExtrude([[x, y], [x + w, y], [x + w, y + d], [x, y + d]], h, opts);

        const mapTrackPath = (d, { ballastW = 14, sleeperW = 9, railColor = '#2D327D', railOpacity = 1, activeHighlight = false } = {}) => `
          <g opacity="${railOpacity}">
            ${activeHighlight ? `<path d="${d}" stroke="#EB0000" stroke-width="${ballastW + 3}" stroke-linecap="round" opacity="0.16" fill="none"/>` : ''}
            ${ballastW > 0 ? `<path d="${d}" stroke="#D5DBE5" stroke-width="${ballastW}" stroke-linecap="round" fill="none"/>` : ''}
            <path d="${d}" stroke="#5F6B7D" stroke-width="${sleeperW}" stroke-dasharray="1.5 4.2" fill="none"/>
            <path d="${d}" stroke="${railColor}" stroke-width="4.4" stroke-linecap="round" fill="none"/>
            <path d="${d}" stroke="#EBF0F7" stroke-width="1.9" stroke-linecap="round" fill="none"/>
          </g>
        `;

        // 2.5D vertical SBB train (white body/roof, SBB Red noses & doors, dark skylight windows)
        const mapTrain25D = (x, y, len = 84, noseBottom = true) => {
          const w = 11, h = 9, nose = 13;
          const noseY = noseBottom ? y + len - nose : y;
          return `
            <g>
              ${mapBox(x, y, w, len, h, { roof: '#FFFFFF', wallS: '#C4CEE0', wallW: '#E6ECF5', stroke: '#2D327D', sw: 1.1 })}
              <!-- SBB Red Cab Nose on roof + West wall -->
              <rect x="${(x + h * 0.28).toFixed(1)}" y="${(noseY - h * 0.56).toFixed(1)}" width="${w}" height="${nose}" fill="#EB0000" stroke="#2D327D" stroke-width="0.8"/>
              <!-- SBB Red Vertical Doors along roof edge & dark panoramic window strip -->
              <rect x="${(x + h * 0.28 + 2.4).toFixed(1)}" y="${(y - h * 0.56 + 15).toFixed(1)}" width="6.2" height="${len - 30}" rx="1.2" fill="#212121" opacity="0.88"/>
              <rect x="${(x + h * 0.28).toFixed(1)}" y="${(y - h * 0.56 + 19).toFixed(1)}" width="${w}" height="6" fill="#EB0000"/>
              <rect x="${(x + h * 0.28).toFixed(1)}" y="${(y - h * 0.56 + len - 27).toFixed(1)}" width="${w}" height="6" fill="#EB0000"/>
              <!-- Overhead pantograph diamond -->
              <line x1="${(x + w / 2 + h * 0.28).toFixed(1)}" y1="${(y - h * 0.56 + 34).toFixed(1)}" x2="${(x + w / 2 + h * 0.28).toFixed(1)}" y2="${(y - h * 0.56 + 46).toFixed(1)}" stroke="#2D327D" stroke-width="1.3"/>
            </g>
          `;
        };

        const mapTree = (x, y, r = 6.5) => `
          <circle cx="${(x + 3.5).toFixed(1)}" cy="${(y + 2.5).toFixed(1)}" r="${r}" fill="#151515" opacity="0.1"/>
          <circle cx="${x}" cy="${y}" r="${r}" fill="#B8D4BA" stroke="#6E9472" stroke-width="0.9"/>
          <circle cx="${(x - r * 0.25).toFixed(1)}" cy="${(y - r * 0.25).toFixed(1)}" r="${(r * 0.45).toFixed(1)}" fill="#CEE3D0"/>
        `;

        // Swiss Cartographic Callout Badge (auto-fitted width, meaningful glyphs, crisp rx=8 SBB aesthetic)
        const mapBadge = (x, y, glyph, title, sub = '', { accent = '#2D327D', align = 'left', w = 0, zone = '' } = {}) => {
          const h = sub ? 46 : 32;
          const iconBox = sub ? 30 : 22;
          const iconX = 8;
          const iconY = (h - iconBox) / 2;
          const textX = iconX + iconBox + 9;
          const plainTitle = title.replace(/&amp;/g, '&');
          const plainSub = sub.replace(/&amp;/g, '&');
          const estTitleW = plainTitle.length * 7.35;
          const estSubW = plainSub ? plainSub.length * 6.05 : 0;
          const computedW = Math.ceil(textX + Math.max(estTitleW, estSubW) + 14);
          const finalW = w > 0 ? Math.max(w, computedW) : computedW;
          let bx = align === 'right' ? x - finalW : align === 'center' ? x - finalW / 2 : x;
          bx = Math.max(10, Math.min(670 - finalW, bx));
          const by = y - h / 2;
          const glyphs = {
            train: `<rect x="-4.5" y="-5" width="9" height="9" rx="1.8" fill="none" stroke="#FFFFFF" stroke-width="1.5"/><line x1="-2.5" y1="4.5" x2="-4.5" y2="7" stroke="#FFFFFF" stroke-width="1.4"/><line x1="2.5" y1="4.5" x2="4.5" y2="7" stroke="#FFFFFF" stroke-width="1.4"/>`,
            tram: `<rect x="-4" y="-3" width="8" height="7.4" rx="1.6" fill="none" stroke="#FFFFFF" stroke-width="1.5"/><line x1="-4" y1="0.2" x2="4" y2="0.2" stroke="#FFFFFF" stroke-width="1.2"/><line x1="0" y1="-3" x2="0" y2="-6" stroke="#FFFFFF" stroke-width="1.3"/><line x1="-3" y1="-6.3" x2="3" y2="-6.3" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"/><circle cx="-2.2" cy="5.8" r="1" fill="#FFFFFF"/><circle cx="2.2" cy="5.8" r="1" fill="#FFFFFF"/>`,
            bus: `<rect x="-4.8" y="-5" width="9.6" height="8.8" rx="1.7" fill="none" stroke="#FFFFFF" stroke-width="1.5"/><line x1="-4.5" y1="-1.4" x2="4.5" y2="-1.4" stroke="#FFFFFF" stroke-width="1.3"/><circle cx="-2.7" cy="5.6" r="1.1" fill="#FFFFFF"/><circle cx="2.7" cy="5.6" r="1.1" fill="#FFFFFF"/>`,
            bike: `<circle cx="-3.8" cy="2.2" r="2.8" fill="none" stroke="#FFFFFF" stroke-width="1.4"/><circle cx="3.8" cy="2.2" r="2.8" fill="none" stroke="#FFFFFF" stroke-width="1.4"/><path d="M-3.8 2.2L0 -2.5H2.8L3.8 2.2" stroke="#FFFFFF" stroke-width="1.3" fill="none"/>`,
            underpass: `<path d="M-5.2 0H5.2M2.6 -3L5.4 0L2.6 3M-2.6 -3L-5.4 0L-2.6 3" stroke="#FFFFFF" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>`,
            switch: `<path d="M-3.8 5V-5M-3.8 1.4C-3.8 -2 2 -2 3.8 -5" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>`,
            check: `<path d="M-4.5 0.4L-1.2 3.6L4.8 -3.2" stroke="#FFFFFF" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`,
            stop: `<path d="M-3.8 -3.8L3.8 3.8M3.8 -3.8L-3.8 3.8" stroke="#FFFFFF" stroke-width="1.9" stroke-linecap="round"/>`,
            village: `<path d="M-5.2 0.5L0 -4.8L5.2 0.5M-3.6 -0.8V5H3.6V-0.8" fill="none" stroke="#FFFFFF" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>`,
            layers: `<path d="M0 -4.8L5.4 -1.8L0 1.2L-5.4 -1.8Z" fill="none" stroke="#FFFFFF" stroke-width="1.35" stroke-linejoin="round"/><path d="M-5.4 1.6L0 4.6L5.4 1.6" fill="none" stroke="#FFFFFF" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>`,
            building: `<rect x="-4.4" y="-5.4" width="8.8" height="10.8" rx="1" fill="none" stroke="#FFFFFF" stroke-width="1.45"/><rect x="-2.6" y="-3.4" width="1.9" height="1.9" fill="#FFFFFF"/><rect x="0.8" y="-3.4" width="1.9" height="1.9" fill="#FFFFFF"/><rect x="-2.6" y="-0.2" width="1.9" height="1.9" fill="#FFFFFF"/><rect x="0.8" y="-0.2" width="1.9" height="1.9" fill="#FFFFFF"/><path d="M-1 5.4 V3.2 H1 V5.4" fill="none" stroke="#FFFFFF" stroke-width="1.1"/>`,
            pin: `<circle cx="0" cy="0" r="3.2" fill="#FFFFFF"/>`
          };
          const interactiveAttrs = zone
            ? ` data-step2-overview-zone="${zone}" tabindex="0" role="button" aria-label="${escapeAttr(plainTitle)}"`
            : '';
          const cls = zone ? 'map-poi-badge is-clickable-badge pano-zone' : 'map-poi-badge';
          const cx = iconX + iconBox / 2;
          const cy = iconY + iconBox / 2;
          return `
            <g class="${cls}"${interactiveAttrs} transform="translate(${bx.toFixed(1)}, ${by.toFixed(1)})">
              <rect x="1.5" y="2.2" width="${finalW}" height="${h}" rx="8" fill="#151515" opacity="0.09"/>
              <rect class="map-poi-pill-bg" width="${finalW}" height="${h}" rx="8" fill="#FFFFFF" stroke="${accent}" stroke-width="1.4"/>
              <rect x="${iconX}" y="${iconY.toFixed(1)}" width="${iconBox}" height="${iconBox}" rx="5.5" fill="${accent}"/>
              <g transform="translate(${cx.toFixed(1)}, ${cy.toFixed(1)})">${glyphs[glyph] || glyphs.pin}</g>
              <text x="${textX}" y="${sub ? 19.2 : 20.6}" fill="#151515" font-family="${sans}" font-size="13.5" font-weight="700">${title}</text>
              ${sub ? `<text x="${textX}" y="35.6" fill="#334155" font-family="${sans}" font-size="11.5">${sub}</text>` : ''}
            </g>
          `;
        };

        // Main S-curved vertical railway alignment coordinates (Top y=0 -> Bottom y=640)
        // Track 1 (single pioneer track) runs continuously top-to-bottom; Tracks 2-4 run cleanly in parallel (+18px offsets)
        const track1D = 'M 320 0 C 318 78, 306 126, 306 184 V 426 C 306 492, 294 550, 290 640';
        const track2D = 'M 338 0 C 336 78, 324 126, 324 184 V 426 C 324 492, 312 550, 308 640';
        const track3D = 'M 356 0 C 354 78, 342 126, 342 184 V 426 C 342 492, 330 550, 326 640';
        const track4D = 'M 374 0 C 372 78, 360 126, 360 184 V 426 C 360 492, 348 550, 344 640';
        // Workshop turnout siding curving west from Track 1
        const sidingD = 'M 306 384 C 304 440, 260 472, 200 482 H 116';

        // Node coordinates for Stage 5 bottom decision rail
        const [n1x, n1y] = [74, 566];
        const [n2x, n2y] = [207, 566];
        const [n3x, n3y] = [340, 566];
        const [n4x, n4y] = [473, 566];
        const [n5x, n5y] = [594, 566];
        const s5Node = (cx, cy, nr, txt) => `
          <g class="step3-svg-node" data-step3-node="${nr}" tabindex="0" role="button" aria-label="${nr}. ${txt}" style="cursor:pointer;">
            <circle class="step3-node-circle" cx="${cx}" cy="${cy}" r="17.5" fill="#444444"/>
            <text x="${cx}" y="${cy + 5}" text-anchor="middle" fill="#FFFFFF" font-family="${sans}" font-size="14.5" font-weight="700">${nr}</text>
            <text x="${cx}" y="${cy + 34}" text-anchor="middle" fill="#151515" font-family="${sans}" font-size="13.2" font-weight="700">${txt}</text>
          </g>
        `;

        // Zoomed 1:250 helper for Stage-4 optional detail close-ups (centered in 680x640)
        const zOX = 340, zOY = 192, zSC = 1.66;
        const zIso = (x, y, z = 0) => [+(zOX + (x - y) * 0.866 * zSC).toFixed(1), +(zOY + (x + y) * 0.5 * zSC - z * zSC).toFixed(1)];
        const zPts = (arr) => arr.map(([x, y, z = 0]) => zIso(x, y, z).join(',')).join(' ');
        const zPoly = (arr, fill, stroke = '#212121', sw = 1.2, dash = '') =>
          `<polygon points="${zPts(arr)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
        const zGround = (w = 150, d = 150, h = 18) => `
          ${zPoly([[0, 0, 0], [w, 0, 0], [w, d, 0], [0, d, 0]], '#F6F6F6', '#5A5A5A', 1.2)}
          ${zPoly([[0, d, 0], [w, d, 0], [w, d, -h], [0, d, -h]], '#DCDCDC', '#5A5A5A', 1.1)}
          ${zPoly([[w, 0, 0], [w, d, 0], [w, d, -h], [w, 0, -h]], '#CDCDCD', '#5A5A5A', 1.1)}
        `;
        const zBox = (x, y, w, d, h, { top = '#FFFFFF', left = '#F6F6F6', right = '#E5E5E5', stroke = '#212121', sw = 1.2, dash = '' } = {}, z0 = 0) => `
          ${zPoly([[x, y + d, z0], [x + w, y + d, z0], [x + w, y + d, z0 + h], [x, y + d, z0 + h]], left, stroke, sw, dash)}
          ${zPoly([[x + w, y, z0], [x + w, y + d, z0], [x + w, y + d, z0 + h], [x + w, y, z0 + h]], right, stroke, sw, dash)}
          ${zPoly([[x, y, z0 + h], [x + w, y, z0 + h], [x + w, y + d, z0 + h], [x, y + d, z0 + h]], top, stroke, sw, dash)}
        `;
        const zRailSpine = () => `
          ${zPoly([[0, 8, 0.2], [150, 8, 0.2], [150, 32, 0.2], [0, 32, 0.2]], '#E5E5E5', '#BDBDBD', 0.8)}
          <line x1="${zIso(0, 14, 0.5)[0]}" y1="${zIso(0, 14, 0.5)[1]}" x2="${zIso(150, 14, 0.5)[0]}" y2="${zIso(150, 14, 0.5)[1]}" stroke="#5A5A5A" stroke-width="1.3"/>
          <line x1="${zIso(0, 24, 0.5)[0]}" y1="${zIso(0, 24, 0.5)[1]}" x2="${zIso(150, 24, 0.5)[0]}" y2="${zIso(150, 24, 0.5)[1]}" stroke="#5A5A5A" stroke-width="1.3"/>
        `;
        const zTrain = (x, y, len = 56) => {
          const d = 9, h = 10, cab = 7.5;
          const [p1x, p1y] = zIso(x + 14, y + d / 2, h);
          const [p2x, p2y] = zIso(x + 19, y + d / 2, h + 5.5);
          return `
            ${zBox(x, y, len, d, h, { top: '#FFFFFF', left: '#FFFFFF', right: '#DCDCDC', stroke: '#2D327D', sw: 1.3 })}
            ${zPoly([[x + len - cab, y + d + 0.15, 0.5], [x + len, y + d + 0.15, 0.5], [x + len, y + d + 0.15, h], [x + len - cab, y + d + 0.15, h]], '#EB0000', '#2D327D', 0.7)}
            ${zPoly([[x + len + 0.15, y, 0.5], [x + len + 0.15, y + d, 0.5], [x + len + 0.15, y + d, h], [x + len + 0.15, y, h]], '#EB0000', '#2D327D', 0.7)}
            ${zPoly([[x + len - cab, y, h + 0.1], [x + len, y, h + 0.1], [x + len, y + d, h + 0.1], [x + len - cab, y + d, h + 0.1]], '#EB0000', '#2D327D', 0.7)}
            ${zPoly([[x + 3.5, y + d + 0.25, 5.2], [x + len - 2, y + d + 0.25, 5.2], [x + len - 2, y + d + 0.25, 8.2], [x + 3.5, y + d + 0.25, 8.2]], '#212121', '#212121', 0.4)}
            ${zPoly([[x + len + 0.25, y + 1.5, 5.2], [x + len + 0.25, y + d - 1.5, 5.2], [x + len + 0.25, y + d - 1.5, 8.2], [x + len + 0.25, y + 1.5, 8.2]], '#212121', '#212121', 0.4)}
            ${zPoly([[x + 12, y + d + 0.28, 0.8], [x + 17, y + d + 0.28, 0.8], [x + 17, y + d + 0.28, 8.4], [x + 12, y + d + 0.28, 8.4]], '#EB0000', '#EB0000', 0.3)}
            ${zPoly([[x + len - 20, y + d + 0.28, 0.8], [x + len - 15, y + d + 0.28, 0.8], [x + len - 15, y + d + 0.28, 8.4], [x + len - 20, y + d + 0.28, 8.4]], '#EB0000', '#EB0000', 0.3)}
            <path d="M${p1x} ${p1y} L${p2x} ${p2y} M${p2x - 3.5} ${p2y} H${p2x + 3.5}" stroke="#2D327D" stroke-width="1"/>
          `;
        };
        const zTree = (x, y) => {
          const [bx, by] = zIso(x, y, 0.4);
          const [tx, ty] = zIso(x, y, 7.5);
          return `<line x1="${bx}" y1="${by}" x2="${tx}" y2="${ty}" stroke="#5A5A5A" stroke-width="1.2"/><circle cx="${tx}" cy="${ty}" r="5" fill="#B8D4BA" stroke="#6E9472" stroke-width="1"/>`;
        };
        const zGable = (x, y, w, d, h, ridgeH, { wallL = '#F6F6F6', wallR = '#E5E5E5', roofL = '#FFFFFF', roofR = '#DCDCDC', stroke = '#2D327D' } = {}) => {
          const my = y + d / 2;
          return `
            ${zPoly([[x, y + d, 0], [x + w, y + d, 0], [x + w, y + d, h], [x, y + d, h]], wallL, stroke, 1.3)}
            ${zPoly([[x + w, y, 0], [x + w, y + d, 0], [x + w, y + d, h], [x + w, my, h + ridgeH], [x + w, y, h]], wallR, stroke, 1.3)}
            ${zPoly([[x, my, h + ridgeH], [x + w, my, h + ridgeH], [x + w, y + d, h], [x, y + d, h]], roofL, stroke, 1.3)}
            ${zPoly([[x, y, h], [x + w, y, h], [x + w, my, h + ridgeH], [x, my, h + ridgeH]], roofR, stroke, 1.3)}
          `;
        };
        const zWin = (x, y, w, d, zStart, rows, colsL, colsR) => {
          let out = '';
          const stepL = (w - 8) / colsL;
          for (let r = 0; r < rows; r++) {
            const z = zStart + r * 8;
            for (let c = 0; c < colsL; c++) {
              const wx = x + 5 + c * stepL;
              out += zPoly([[wx, y + d + 0.2, z], [wx + stepL * 0.58, y + d + 0.2, z], [wx + stepL * 0.58, y + d + 0.2, z + 4.5], [wx, y + d + 0.2, z + 4.5]], '#DCDCDC', '#5A5A5A', 0.7);
            }
          }
          const stepR = (d - 8) / colsR;
          for (let r = 0; r < rows; r++) {
            const z = zStart + r * 8;
            for (let c = 0; c < colsR; c++) {
              const wy = y + 5 + c * stepR;
              out += zPoly([[x + w + 0.2, wy, z], [x + w + 0.2, wy + stepR * 0.58, z], [x + w + 0.2, wy + stepR * 0.58, z + 4.5], [x + w + 0.2, wy, z + 4.5]], '#DCDCDC', '#5A5A5A', 0.7);
            }
          }
          return out;
        };
        const zCallout = (ax, ay, az, tx, ty, title, sub, lineColor = '#2D327D', align = 'start') => {
          const [px, py] = zIso(ax, ay, az);
          const textX = align === 'end' ? tx - 12 : tx + 12;
          return `
            <polyline points="${px},${py} ${tx},${ty}" fill="none" stroke="${lineColor}" stroke-width="1.45"/>
            <circle cx="${px}" cy="${py}" r="2.8" fill="${lineColor}"/>
            <circle cx="${tx}" cy="${ty}" r="5.5" fill="#444444"/>
            <text x="${textX}" y="${ty - 1}" text-anchor="${align}" fill="#151515" font-family="${sans}" font-size="15.5" font-weight="700">${title}</text>
            <text x="${textX}" y="${ty + 17}" text-anchor="${align}" fill="#334155" font-family="${sans}" font-size="13">${sub}</text>
          `;
        };
        const [clk1x, clk1y] = zIso(46, 92, 18);
        const zChevron = (cy) => {
          const [p1x, p1y] = zIso(88, cy + 5, 0.5);
          const [p2x, p2y] = zIso(96, cy - 3, 0.5);
          const [p3x, p3y] = zIso(104, cy + 5, 0.5);
          return `<polyline points="${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y}" fill="none" stroke="#EB0000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
        };

        const uid = opts.uid || 'pano';
        const initialStage = String(opts.initialStage || '1');
        const isMain = opts.main !== false;
        const includeZooms = opts.includeZooms !== false;
        return `<svg class="sbb-scene iso-panorama-svg" width="680" height="640" viewBox="0 0 680 640" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeAttr(ariaLabel)}" ${isMain ? 'data-panorama-scene ' : ''}data-pano-zoom-host data-step3-host data-story-stage="${escapeAttr(initialStage)}" data-step2-zoom="">
          ${defs(uid)}

          <!-- =================================================================
               2.5D EXTRUDED CARTOGRAPHIC TRACK SPINE (STAGES 1–6)
               ================================================================= -->
          <g class="pano-site-group">
            <!-- Base Valley Terrain & Subtle River Band (680x640, sits directly on #F6F6F6 without box border) -->
            <rect x="0" y="0" width="680" height="640" rx="4" fill="#EBEEEC"/>
            <path d="M 656 0 C 638 140, 632 280, 646 420 C 655 505, 642 575, 628 640 H 680 V 0 Z" fill="#C9DDEF"/>
            <path d="M 656 0 C 638 140, 632 280, 646 420 C 655 505, 642 575, 628 640" stroke="#9BBCE0" stroke-width="1.3" fill="none"/>

            <!-- STAGE 1: Varied Countryside & Cadastral Acquisition Parcels + Side Villages -->
            <g class="pano-layer pano-layer-s1-parcels">
              <polygon points="18,22 286,22 278,236 18,236" fill="#E1EAE1" stroke="#BFD0C0" stroke-width="1"/>
              <polygon points="348,22 625,22 614,188 348,188" fill="#E5ECE3" stroke="#BFD0C0" stroke-width="1"/>
              <polygon points="24,248 276,248 270,424 24,424" fill="#E7ECE7" stroke="#C7D2C7" stroke-width="1" stroke-dasharray="4 3"/>
              <polygon points="346,202 610,202 610,328 346,328" fill="#DCE6DC" stroke="#B7CCB8" stroke-width="1"/>
              <polygon points="372,332 590,332 590,468 372,468" fill="url(#soil-grey-${uid})" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 3"/>
              <polygon points="24,438 264,438 256,604 24,604" fill="#E1EAE1" stroke="#BFD0C0" stroke-width="1"/>
              <path d="M 0 138 Q 115 144 230 180 T 370 190 T 680 182" stroke="#F7F8F6" stroke-width="7.5" fill="none"/>
              <path d="M 0 470 Q 160 442 306 458 T 668 482" stroke="#F7F8F6" stroke-width="6.5" fill="none"/>
            </g>

            <!-- STAGE 1: Early Peripheral Settlements OFF TO THE SIDE (Far Left & Far East) -->
            <g class="pano-layer pano-layer-village">
              <!-- North-West peripheral village -->
              <path d="M 42 66 Q 88 104 112 160" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" fill="none"/>
              ${mapBox(34, 58, 22, 18, 12, { roof: '#FAF7F2', wallS: '#CBD2DC', wallW: '#E2E7EE', stroke: '#5A6577', ridge: [[37, 67], [53, 67], 6] })}
              ${mapBox(64, 50, 24, 20, 13, { roof: '#FAF7F2', wallS: '#CBD2DC', wallW: '#E2E7EE', stroke: '#5A6577', ridge: [[67, 60], [85, 60], 7] })}
              ${mapBox(46, 94, 22, 22, 11, { roof: '#FAF7F2', wallS: '#CBD2DC', wallW: '#E2E7EE', stroke: '#5A6577', ridge: [[49, 105], [65, 105], 6] })}
              ${mapBox(82, 104, 20, 18, 18, { roof: '#F3EFEA', wallS: '#C4CCD8', wallW: '#DCE2EB', stroke: '#4A5568', ridge: [[85, 113], [99, 113], 10] })}
              ${mapBox(98, 142, 22, 18, 11, { roof: '#FAF7F2', wallS: '#CBD2DC', wallW: '#E2E7EE', stroke: '#5A6577', ridge: [[101, 151], [117, 151], 6] })}
              ${mapTree(32, 132, 6.5)}${mapTree(122, 90, 7)}${mapTree(76, 150, 6)}
              <!-- East hamlet in the farmland north of the freight parcel (outside the acquired railway land) -->
              
              ${mapBox(506, 222, 22, 18, 11, { roof: '#FAF7F2', wallS: '#CBD2DC', wallW: '#E2E7EE', stroke: '#5A6577', ridge: [[509, 231], [525, 231], 6] })}
              ${mapBox(542, 210, 24, 20, 12, { roof: '#FAF7F2', wallS: '#CBD2DC', wallW: '#E2E7EE', stroke: '#5A6577', ridge: [[545, 220], [563, 220], 6] })}
              ${mapBox(530, 278, 26, 18, 11, { roof: '#FAF7F2', wallS: '#CBD2DC', wallW: '#E2E7EE', stroke: '#5A6577', ridge: [[533, 287], [553, 287], 6] })}
              ${mapBox(578, 238, 20, 20, 11, { roof: '#FAF7F2', wallS: '#CBD2DC', wallW: '#E2E7EE', stroke: '#5A6577', ridge: [[581, 248], [595, 248], 6] })}
              ${mapTree(498, 296, 6.5)}${mapTree(600, 288, 7)}
            </g>

            <!-- STAGES 2–6: CITY STREET GRID & EXPANDED 2.5D URBAN QUARTER -->
            <g class="pano-layer pano-layer-city-grid">
              <rect x="0" y="0" width="635" height="640" fill="#E6EAE7" opacity="0.55"/>
              <polygon points="366,18 616,18 616,174 366,174" fill="#DFE4E8"/>
              <polygon points="368,192 614,192 614,310 368,310" fill="#DCE2EA"/>
              <polygon points="18,20 270,20 270,180 18,180" fill="#DFE4E8"/>
              <polygon points="18,200 268,200 268,402 18,402" fill="#E3E7ED"/>
              <path d="M 0 184 H 265 M 365 184 H 680" stroke="#FFFFFF" stroke-width="11" stroke-linecap="round"/>
              <path d="M 0 322 H 265 M 365 322 H 680" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round"/>
              <path d="M 0 412 H 256 M 368 412 H 680" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/>
              <path d="M 164 0 V 640" stroke="#FFFFFF" stroke-width="10"/>
              <path d="M 222 0 V 640" stroke="#FFFFFF" stroke-width="11"/>
              <path d="M 488 0 V 640" stroke="#FFFFFF" stroke-width="10"/>
              <path d="M 564 0 V 330" stroke="#FFFFFF" stroke-width="8"/>
              <path d="M 634 316 H 680 M 634 328 H 680" stroke="#94A3B8" stroke-width="0.9"/>
            </g>

            <!-- STAGES 2–6: DENSE 2.5D EXTRUDED CITY CENTER WEST -->
            <g class="pano-layer pano-layer-s2-city-west">
              ${mapExtrude([[28, 38], [110, 38], [110, 146], [82, 146], [82, 70], [28, 70]], 24, { roof: '#F8FAFC', wallS: '#C5CEDC', wallW: '#DEE4EE', stroke: '#5A6577' })}
              ${mapExtrude([[124, 40], [150, 40], [150, 162], [124, 162]], 26, { roof: '#FFFFFF', wallS: '#C5CEDC', wallW: '#DEE4EE', stroke: '#5A6577' })}
              ${mapBox(176, 50, 32, 56, 28, { roof: '#F8FAFC', wallS: '#C5CEDC', wallW: '#DEE4EE', stroke: '#5A6577' })}
              ${mapBox(236, 58, 34, 58, 22, { roof: '#FFFFFF', wallS: '#C5CEDC', wallW: '#DEE4EE', stroke: '#5A6577' })}
              ${mapExtrude([[34, 208], [146, 208], [146, 298], [34, 298]], 26, {
                roof: '#FFFFFF', wallS: '#C4CDDC', wallW: '#DCE3EE', stroke: '#5A6577',
                courtyard: [[62, 232], [118, 232], [118, 274], [62, 274]]
              })}
              ${mapExtrude([[174, 212], [202, 212], [202, 300], [174, 300]], 22, { roof: '#F8FAFC', wallS: '#C4CDDC', wallW: '#DCE3EE', stroke: '#5A6577' })}
              ${mapBox(38, 342, 108, 52, 24, { roof: '#FFFFFF', wallS: '#C5CEDC', wallW: '#DEE4EE', stroke: '#5A6577' })}
              ${mapTree(178, 156, 6)}${mapTree(182, 432, 6)}${mapTree(236, 154, 6)}
            </g>

            <!-- STAGES 2–6: CITY CENTER EAST (Zone 3: Bewirtschaftung & Erträge) -->
            <g class="pano-layer pano-layer-s2-city-east pano-zone" data-step2-overview-zone="fn-portfolio" tabindex="0" role="button" aria-label="${t('Bewirtschaftung und Erträge', 'Gestion et revenus', 'Gestione e ricavi')}">
              ${mapExtrude([[382, 34], [468, 34], [468, 162], [382, 162]], 26, {
                roof: '#FFFFFF', wallS: '#C5CEDC', wallW: '#DEE4EE', stroke: '#4A5568',
                courtyard: [[406, 62], [444, 62], [444, 134], [406, 134]]
              })}
              ${mapBox(502, 50, 48, 104, 22, { roof: '#F8FAFC', wallS: '#C5CEDC', wallW: '#DEE4EE', stroke: '#5A6577' })}
              ${mapExtrude([[380, 204], [472, 204], [472, 298], [380, 298]], 32, {
                roof: '#FFFFFF', wallS: '#BFC9DB', wallW: '#DCE3EF', stroke: '#1E293B', sw: 1.25,
                courtyard: [[406, 230], [446, 230], [446, 272], [406, 272]]
              })}
              <line x1="382" y1="298" x2="470" y2="298" stroke="#2D327D" stroke-width="2.6"/>
              <line x1="380" y1="208" x2="380" y2="294" stroke="#2D327D" stroke-width="2.6"/>
              ${mapExtrude([[502, 206], [588, 206], [588, 298], [550, 298], [550, 248], [502, 248]], 28, {
                roof: '#F8FAFC', wallS: '#C5CEDC', wallW: '#DEE4EE', stroke: '#4A5568'
              })}
              ${mapTree(526, 276, 6.5)}${mapTree(542, 282, 6)}
            </g>

            <!-- BALLAST GRAVEL BED (Expands cleanly from 1 track -> 4 parallel tracks top to bottom) -->
            <path class="pano-layer pano-layer-track-1-bed" d="M 320 0 C 318 78, 306 126, 306 184 V 426 C 306 492, 294 550, 290 640" stroke="#D5DBE5" stroke-width="20" fill="none"/>
            <path class="pano-layer pano-layer-tracks-multi-bed" d="M 347 0 C 345 78, 333 126, 333 184 V 426 C 333 492, 321 550, 317 640" stroke="#D5DBE5" stroke-width="76" fill="none"/>

            <!-- SINGLE CONTINUOUS PIONEER TRACK (Always visible across Stages 1–6!) -->
            <g class="pano-layer pano-layer-track-1">
              ${mapTrackPath(track1D, { ballastW: 0 })}
            </g>

            <!-- STAGE 1 PIONEER TRAIN -->
            <g class="pano-layer pano-layer-s1-train">
              ${mapBox(301, 246, 10, 24, 8, { roof: '#4A5568', wallS: '#1E293B', wallW: '#334155', stroke: '#151515' })}
              ${mapBox(301, 276, 10, 32, 8, { roof: '#FFFFFF', wallS: '#CBD5E1', wallW: '#E2E8F0', stroke: '#2D327D' })}
            </g>

            <!-- STAGE 1–2 EARLY FREIGHT SHED & SPUR ON EAST PARCEL (clear of Bahnreserve!) -->
            <g class="pano-layer pano-layer-s1-freight">
              ${mapTrackPath('M 306 376 C 340 376, 378 386, 438 386', { ballastW: 9, sleeperW: 6, railColor: '#475569' })}
              ${mapBox(438, 362, 62, 48, 12, { roof: '#F1F5F9', wallS: '#B8C2D1', wallW: '#D8E0EB', stroke: '#334155', ridge: [[444, 386], [494, 386], 5] })}
            </g>

            <!-- STAGES 2–6 TRACK EXPANSION (Parallel Tracks 2–4 + Island Platform + Trains) -->
            <g class="pano-layer pano-layer-tracks-multi">
              ${mapTrackPath(track2D, { ballastW: 0 })}
              ${mapTrackPath(track3D, { ballastW: 0 })}
              ${mapTrackPath(track4D, { ballastW: 0 })}
              ${mapBox(329, 196, 8, 214, 3, { roof: '#F8FAFC', wallS: '#CBD5E1', wallW: '#E2E8F0', stroke: '#64748B', shadow: false })}
              ${mapBox(328, 208, 10, 184, 12, { roof: '#EBF1FA', wallS: '#BAC9E2', wallW: '#D6E0F2', stroke: '#2D327D', roofGrid: true })}
              ${mapTrain25D(318.5, 204, 100, true)}
              ${mapTrain25D(354.5, 304, 92, false)}
            </g>

            <!-- WORKSHOP TRACK BRANCH & OPERATIONAL FACILITIES (Zone 2: Räume für betriebliche Aufgaben) -->
            <g class="pano-layer pano-layer-workshop pano-zone" data-step2-overview-zone="fn-rail" tabindex="0" role="button" aria-label="${t('Räume für betriebliche Aufgaben', 'Espaces pour les tâches d’exploitation', 'Spazi per compiti d’esercizio')}">
              ${mapTrackPath(sidingD, { ballastW: 11, sleeperW: 7 })}
              ${mapBox(68, 456, 36, 52, 16, { roof: '#EDF2FB', wallS: '#B6C5E2', wallW: '#D4DEF0', stroke: '#2D327D', sw: 1.2, ridge: [[72, 482], [100, 482], 5] })}
              ${mapBox(104, 456, 36, 52, 16, { roof: '#EDF2FB', wallS: '#B6C5E2', wallW: '#D4DEF0', stroke: '#2D327D', sw: 1.2, ridge: [[108, 482], [136, 482], 5] })}
              ${mapBox(140, 456, 36, 52, 16, { roof: '#EDF2FB', wallS: '#B6C5E2', wallW: '#D4DEF0', stroke: '#2D327D', sw: 1.2, ridge: [[144, 482], [172, 482], 5] })}
              ${mapBox(152, 518, 42, 28, 15, { roof: '#FFFFFF', wallS: '#BAC8E3', wallW: '#D8E1F2', stroke: '#2D327D', sw: 1.15 })}
            </g>

            <!-- MULTIMODAL STATION HUB & VERKEHRSDREHSCHEIBE (Zone 1: Zugang zur Bahn) -->
            <g class="pano-layer pano-zone" data-step2-overview-zone="fn-mobility" tabindex="0" role="button" aria-label="${t('Zugang zur Bahn', 'Accès au train', 'Accesso al treno')}">
              <g class="pano-layer pano-layer-s2-station-wings">
                <rect x="208" y="194" width="90" height="206" rx="4" fill="#F1F4F8" stroke="#B6C2D4" stroke-width="0.9"/>
                <rect x="242" y="280" width="138" height="26" fill="#2D327D" opacity="0.16" stroke="#2D327D" stroke-width="1.3" stroke-dasharray="4 2"/>
                <path d="M 244 284 V 302 M 248 284 V 302 M 252 284 V 302 M 370 284 V 302 M 374 284 V 302 M 378 284 V 302" stroke="#2D327D" stroke-width="1"/>
                <path d="M 264 293 H 362" stroke="#2D327D" stroke-width="1.4" stroke-dasharray="5 3"/>

                <path d="M 218 0 V 640" stroke="#64748B" stroke-width="5.5" fill="none"/>
                <path d="M 218 0 V 640" stroke="#FFFFFF" stroke-width="2" fill="none"/>
                ${mapBox(213.5, 240, 9, 28, 7, { roof: '#FFFFFF', wallS: '#94A3B8', wallW: '#E2E8F0', stroke: '#212121', sw: 0.95 })}
                ${mapBox(213.5, 272, 9, 28, 7, { roof: '#FFFFFF', wallS: '#94A3B8', wallW: '#E2E8F0', stroke: '#212121', sw: 0.95 })}
                <rect x="215.5" y="236" width="9" height="5" fill="#EB0000"/>
                <rect x="215.5" y="290" width="9" height="5" fill="#EB0000"/>

                <path d="M 222 328 H 252 C 264 328, 264 388, 252 388 H 222" stroke="#64748B" stroke-width="7" fill="none"/>
                ${mapBox(233, 334, 13, 20, 6.5, { roof: '#FFFFFF', wallS: '#2D327D', wallW: '#C5D3EB', stroke: '#2D327D', sw: 0.95 })}
                ${mapBox(233, 362, 13, 20, 6.5, { roof: '#FFFFFF', wallS: '#2D327D', wallW: '#C5D3EB', stroke: '#2D327D', sw: 0.95 })}
                <g opacity="0.58">
                  ${mapBox(229, 330, 23, 56, 10, { roof: '#DCE6F7', wallS: '#9BB0D6', wallW: '#B8C8E6', stroke: '#2D327D', sw: 0.95, shadow: false, roofGrid: true })}
                </g>

                <path d="M 164 184 H 236 V 214" stroke="#EB0000" stroke-width="2.4" stroke-dasharray="5 3" fill="none"/>
                ${mapBox(228, 202, 26, 24, 8, { roof: '#FFFFFF', wallS: '#CBD5E1', wallW: '#E2E8F0', stroke: '#4A5568', sw: 1, roofGrid: true })}
                <!-- Permeable green public square & Schwammstadt planting islands on Bahnhofplatz -->
                <rect x="228" y="238" width="28" height="32" rx="4" fill="#DDEADF" stroke="#8EB197" stroke-width="1"/>
                ${mapTree(236, 250, 6)}${mapTree(249, 262, 5.5)}
                <rect x="228" y="390" width="60" height="8" rx="4" fill="#DDEADF" stroke="#8EB197" stroke-width="0.9"/>
                ${mapTree(246, 394, 5)}${mapTree(274, 394, 5)}
              </g>

              <!-- Historic Station Aufnahmegebäude (fades in Stage 3 via pano-layer-s2-station-core) -->
              <g class="pano-layer pano-layer-s2-station-core">
                ${mapBox(264, 248, 26, 56, 17, { roof: '#EDF2FB', wallS: '#B6C5E2', wallW: '#D5DFF2', stroke: '#2D327D', sw: 1.3, ridge: [[277, 253], [277, 299], 6] })}
              </g>

              <g class="pano-layer pano-layer-s2-station-wings">
                ${mapBox(266, 204, 22, 40, 14, { roof: '#FFFFFF', wallS: '#B8C7E3', wallW: '#D9E3F4', stroke: '#2D327D', sw: 1.15, roofGrid: true })}
                ${mapBox(266, 310, 22, 36, 13, { roof: '#FFFFFF', wallS: '#B8C7E3', wallW: '#D9E3F4', stroke: '#2D327D', sw: 1.15, roofGrid: true })}
                <circle cx="282" cy="264" r="5" fill="#FFFFFF" stroke="#151515" stroke-width="1.15"/>
                <path d="M 282 261 V 264 L 284 265.2" stroke="#151515" stroke-width="1" stroke-linecap="round"/>
              </g>
            </g>

            <!-- ZONE 4: BAHNRESERVE (EBG) & FREED DEVELOPMENT PARCEL (RPG) -->
            <g class="pano-layer pano-layer-s2-reserve pano-zone" data-step2-overview-zone="fn-development" tabindex="0" role="button" aria-label="${t('Entwicklung und Reserve', 'Développement et réserve', 'Sviluppo e riserva')}">
              <rect x="372" y="332" width="44" height="136" fill="url(#soil-hatch-${uid})" stroke="#2D327D" stroke-width="1.35"/>
              <text x="394" y="400" text-anchor="middle" transform="rotate(-90 394 400)" fill="#2D327D" font-family="${sans}" font-size="12.8" font-weight="700" letter-spacing="0.06em">${t('BAHNRESERVE', 'RÉSERVE RAIL', 'RISERVA RAIL')}</text>

              <!-- Stage 2: dashed contour of the freeing former freight parcel -->
              <rect class="pano-layer pano-layer-s2-freed-outline" x="424" y="332" width="166" height="136" rx="3" fill="#F4F6F5" fill-opacity="0.45" stroke="#64748B" stroke-width="1.3" stroke-dasharray="5 3"/>

              <g class="pano-layer pano-layer-s3-freed-parcel">
                <rect class="pano-freed-ground-slab" x="424" y="332" width="166" height="136" rx="3" fill="#F4F6F5" stroke="#475569" stroke-width="1.4" stroke-dasharray="5 3"/>
                <!-- Track-side building: Büro / Gewerbe as noise buffer -->
                ${mapBox(436, 346, 56, 44, 20, { roof: '#EDF2FB', wallS: '#B6C5E2', wallW: '#D5DFF2', stroke: '#2D327D', sw: 1.15 })}
                <!-- Shielded courtyard block: Wohnen & Mix + green Freiraum -->
                ${mapExtrude([[506, 346], [576, 346], [576, 444], [506, 444]], 22, {
                  roof: '#FFFFFF', wallS: '#CBD5E1', wallW: '#E2E8F0', stroke: '#475569', sw: 1,
                  courtyard: [[528, 370], [554, 370], [554, 420], [528, 420]]
                })}
                ${mapTree(454, 428, 7)}${mapTree(476, 438, 6.5)}${mapTree(494, 416, 7)}
              </g>

              <!-- Stage 5 Use-Mix & Noise-Buffer Labels on Freed Parcel -->
              <g class="pano-layer pano-layer-s5-parcel-labels">
                <text x="465" y="354" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="7.8" font-weight="700">${t('Büro/Gewerbe', 'Bureaux/act.', 'Uffici/att.')}</text>
                <text x="470" y="365" text-anchor="middle" fill="#334155" font-family="${sans}" font-size="8.2">${t('Lärmpuffer', 'Tampon bruit', 'Filtro rumore')}</text>
                <text x="476" y="458" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9.2" font-weight="700">${t('Wohnen & Freiraum', 'Logement & parc', 'Abitare & verde')}</text>
              </g>
            </g>

            <!-- STAGE 1 BADGES -->
            <g class="pano-layer pano-callouts-s1">
              <line x1="86" y1="146" x2="86" y2="175" stroke="#475569" stroke-width="1.4" stroke-dasharray="3 2"/>
              <circle cx="86" cy="146" r="3.2" fill="#475569"/>
              ${mapBadge(14, 198, 'village', t('Eher kleine Siedlungen', 'Plutôt de petits villages', 'Abitati piuttosto piccoli'), t('Die Bahn führt am Ortsrand vorbei', 'Le rail passe en bordure des bourgs', 'La ferrovia passa ai margini'), { accent: '#475569', align: 'left' })}
              <line x1="330" y1="114" x2="306" y2="218" stroke="#2D327D" stroke-width="1.4" stroke-dasharray="3 2"/>
              <circle cx="306" cy="218" r="3.4" fill="#2D327D"/>
              ${mapBadge(330, 108, 'train', t('Flächen für den Bahnbetrieb', 'Surfaces pour l’exploitation', 'Spazi per l’esercizio ferroviario'), t('Platz für Gleise, Bahnhof und Güter', 'Espace pour voies, gare et marchandises', 'Posto per binari, stazione e merci'), { accent: '#2D327D', align: 'left' })}
              <line x1="454" y1="468" x2="454" y2="507" stroke="#475569" stroke-width="1.4" stroke-dasharray="3 2"/>
              <circle cx="454" cy="468" r="3.2" fill="#475569"/>
              ${mapBadge(324, 530, 'layers', t('Grundstücke im Eigentum der Bahn', 'Terrains propriété du rail', 'Terreni di proprietà della ferrovia'), t('Gekauft, getauscht oder entschädigt', 'Achetés, échangés ou indemnisés', 'Acquistati, permutati o indennizzati'), { accent: '#475569', align: 'left' })}
            </g>

            <!-- STAGE 2 BADGES -->
            <g class="pano-layer pano-callouts-s2">
              <line x1="137" y1="127" x2="137" y2="152" stroke="#475569" stroke-width="1.4" stroke-dasharray="3 2"/>
              <circle cx="137" cy="152" r="3.2" fill="#475569"/>
              ${mapBadge(14, 104, 'village', t('Die Stadt wächst an die Bahn', 'La ville rejoint la gare', 'La città raggiunge la ferrovia'), t('Zentrale Lagen gewinnen an Wert', 'Les sites centraux gagnent en valeur', 'Le posizioni centrali acquistano valore'), { accent: '#475569', align: 'left' })}
              <line x1="350" y1="108" x2="342" y2="152" stroke="#2D327D" stroke-width="1.4" stroke-dasharray="3 2"/>
              <circle cx="342" cy="152" r="3.4" fill="#2D327D"/>
              ${mapBadge(350, 104, 'train', t('Für den Bahnbetrieb benötigt', 'Surfaces nécessaires au rail', 'Superfici necessarie ai treni'), t('Gleise, Bahnhof und Unterhaltsanlagen', 'Voies, gare et installations d’entretien', 'Binari, stazione e impianti tecnici'), { accent: '#2D327D', align: 'left' })}
              <line x1="394" y1="468" x2="246" y2="554" stroke="#2D327D" stroke-width="1.4" stroke-dasharray="3 2"/>
              <circle cx="394" cy="468" r="3.2" fill="#2D327D"/>
              ${mapBadge(14, 576, 'switch', t('Reserve für Bahnausbauten', 'Réserve pour futurs besoins', 'Riserva per futuri ampliamenti'), t('Freigehalten für künftige Gleise und Technik', 'Gardée libre pour extensions et technique', 'Tenuta libera per nuovi binari e tecnica'), { accent: '#2D327D', align: 'left' })}
              <line x1="498" y1="468" x2="498" y2="492" stroke="#475569" stroke-width="1.4" stroke-dasharray="3 2"/>
              <circle cx="498" cy="468" r="3.2" fill="#475569"/>
              ${mapBadge(373, 515, 'layers', t('Frei werdende Flächen', 'Surfaces devenues libres', 'Superfici che si liberano'), t('Nicht mehr für den Bahnbetrieb benötigt', 'Plus nécessaires à l’exploitation du rail', 'Non più necessarie all’esercizio ferroviario'), { accent: '#475569', align: 'left' })}
            </g>

            <!-- STAGE 4 CALLOUTS & CLICKABLE VERKEHRSDREHSCHEIBE BADGES (4 Primary Tasks + 3 Compact Feeders) -->
            <g class="pano-layer pano-callouts-s4">
              <line x1="240" y1="119" x2="277" y2="204" stroke="#2D327D" stroke-width="1.4" stroke-dasharray="3 2"/>
              <circle cx="277" cy="204" r="3.2" fill="#2D327D"/>
              ${mapBadge(14, 96, 'train', t('Zugang zur Bahn', 'Accès au train', 'Accesso alla ferrovia'), t('Bahnhof, Durchgänge und öffentlicher Raum', 'Gare, passages et espace public', 'Stazione, sottopassi e spazio pubblico'), { accent: '#2D327D', align: 'left', zone: 'fn-mobility' })}
              ${mapBadge(204, 182, 'bike', t('Velostation', 'Vélostation', 'Velostazione'), '', { accent: '#EB0000', align: 'right', zone: 'fn-mobility' })}
              ${mapBadge(204, 258, 'tram', t('Tram', 'Tram', 'Tram'), '', { accent: '#EB0000', align: 'right', zone: 'fn-mobility' })}
              ${mapBadge(204, 360, 'bus', t('Bushof', 'Gare routière', 'Autostazione'), '', { accent: '#2D327D', align: 'right', zone: 'fn-mobility' })}
              ${mapBadge(14, 574, 'layers', t('Betriebliche Gebäude', 'Bâtiments d’exploitation', 'Edifici d’esercizio'), t('Werkstätten, Stellwerke und Technikräume', 'Ateliers, enclenchements et locaux techniques', 'Officine, apparati centrali e tecnica'), { accent: '#2D327D', align: 'left', zone: 'fn-rail' })}
              <line x1="430" y1="187" x2="430" y2="198" stroke="#334155" stroke-width="1.4" stroke-dasharray="3 2"/>
              <circle cx="430" cy="198" r="3.2" fill="#334155"/>
              ${mapBadge(350, 164, 'building', t('Bewirtschaftung und Erträge', 'Gestion et produits', 'Gestione e ricavi'), t('Läden am Bahnhof, Büros und Wohnungen', 'Commerces en gare, bureaux et logements', 'Negozi in stazione, uffici e abitazioni'), { accent: '#334155', align: 'left', zone: 'fn-portfolio' })}
              ${mapBadge(340, 506, 'switch', t('Entwicklung und Reserve', 'Développement et réserve', 'Sviluppo e riserva'), t('Bahnreserve sichern, Areale mit Gemeinden planen', 'Réserve assurée, aires planifiées avec les communes', 'Riserva garantita, aree pianificate con i Comuni'), { accent: '#475569', align: 'left', zone: 'fn-development' })}
            </g>

            <!-- STAGE 5 CALLOUTS (Clean EBG/RPG Split Line + Side-by-side Badges + 5-Step Rail) -->
            <g class="pano-layer pano-callouts-s5">
              <line class="pano-s5-jurisdiction-line" x1="420" y1="328" x2="420" y2="470" stroke="#EB0000" stroke-width="1.6" stroke-dasharray="4 3"/>
              <line x1="394" y1="454" x2="318" y2="470" stroke="#2D327D" stroke-width="1.6"/>
              <circle cx="394" cy="454" r="3.2" fill="#2D327D"/>
              ${mapBadge(328, 492, 'switch', t('Eisenbahnrecht (Bund / BAV)', 'Droit ferroviaire (Conféd. / OFT)', 'Diritto ferroviario (Confed. / UFT)'), t('Sichert Bahnbedarf und Reserven', 'Garantit besoins et réserves du rail', 'Garantisce fabbisogno e riserve'), { accent: '#2D327D', align: 'right' })}

              <line x1="510" y1="464" x2="510" y2="470" stroke="#334155" stroke-width="1.6"/>
              <circle cx="510" cy="464" r="3.2" fill="#334155"/>
              ${mapBadge(342, 492, 'building', t('Raumplanung (Gemeinde / Kanton)', 'Aménagement (commune / canton)', 'Pianificazione (Comune / Cantone)'), t('Regelt Nutzung, Dichte und Wohnen', 'Règle usages, densité et logements', 'Regola usi, densità e abitazioni'), { accent: '#334155', align: 'left' })}

              <rect x="14" y="526" width="652" height="102" rx="6" fill="#FFFFFF" opacity="0.96" stroke="#CBD5E1" stroke-width="1"/>
              <line x1="${n1x}" y1="${n1y}" x2="${n5x}" y2="${n5y}" stroke="#BDBDBD" stroke-width="2.5"/>
              ${s5Node(n1x, n1y, '1', t('Bahnbedarf', 'Besoin rail', 'Fabbisogno'))}
              ${s5Node(n2x, n2y, '2', t('Rahmen', 'Cadre', 'Quadro'))}
              ${s5Node(n3x, n3y, '3', t('Varianten', 'Variantes', 'Varianti'))}
              ${s5Node(n4x, n4y, '4', t('Planung', 'Planification', 'Pianificazione'))}
              ${s5Node(n5x, n5y, '5', t('Umsetzung', 'Réalisation', 'Attuazione'))}
            </g>
          </g>

          <!-- =================================================================
               STAGE 3 LAYER: UNBROKEN 100%-SCALE SITE + FEDERAL MANDATE HEADER & PORTFOLIO PERIMETER
               ================================================================= -->
          <g class="pano-layer pano-layer-s3-mandate">
            <!-- Spatial SBB AG Ownership & SBB Immobilien Portfolio Perimeter Directly on the 2.5D Site -->
            <!-- 1) Station complex boundary -->
            <rect x="256" y="196" width="44" height="156" rx="5" fill="#2D327D" fill-opacity="0.06" stroke="#2D327D" stroke-width="1.8" stroke-dasharray="6 3"/>
            <!-- 2) East Portfolio Courtyard Block (ONLY SBB Anlageobjekt, leaving East city blocks 502..588 outside!) -->
            <rect x="374" y="198" width="104" height="106" rx="5" fill="#2D327D" fill-opacity="0.05" stroke="#2D327D" stroke-width="1.8" stroke-dasharray="6 3"/>
            <!-- 3) Operational Workshop Buildings -->
            <rect x="60" y="448" width="142" height="104" rx="5" fill="#2D327D" fill-opacity="0.06" stroke="#2D327D" stroke-width="1.8" stroke-dasharray="6 3"/>
            <!-- 4) Long-term Holding Perimeter: Railway Reserve + Development Parcel -->
            <rect x="368" y="324" width="230" height="152" rx="6" fill="#EB0000" fill-opacity="0.04" stroke="#EB0000" stroke-width="2" stroke-dasharray="6 3"/>

            <!-- Unified Top Federal Mandate Banner (Parliament · 2.5D Bundeshaus · Federal Council) -->
            <rect x="14" y="12" width="652" height="104" rx="6" fill="#FFFFFF" opacity="0.97" stroke="#2D327D" stroke-width="1.4"/>
            <!-- Bundeshaus Emblem Center (2D Classical Architectural Elevation, x=270..410) -->
            <rect x="270" y="90" width="140" height="5" rx="1" fill="#E2E7EE" stroke="#64748B" stroke-width="0.9"/>
            <line x1="274" y1="90" x2="406" y2="90" stroke="#94A3B8" stroke-width="0.9"/>
            <!-- Copper Dome (Kuppel) & Tambour behind pediment -->
            <rect x="324" y="36" width="32" height="12" fill="#E6E2D8" stroke="#334155" stroke-width="1"/>
            <path d="M 322 38 C 322 22, 331 19, 340 19 C 349 19, 358 22, 358 38 Z" fill="#7FA392" stroke="#2D327D" stroke-width="1.2"/>
            <path d="M 332 37 C 332 25, 336 21, 340 19.5 M 348 37 C 348 25, 344 21, 340 19.5" fill="none" stroke="#2D327D" stroke-width="0.8" opacity="0.55"/>
            <rect x="336.5" y="14.5" width="7" height="5" rx="0.8" fill="#EFECE4" stroke="#2D327D" stroke-width="0.9"/>
            <line x1="340" y1="14.5" x2="340" y2="13.4" stroke="#2D327D" stroke-width="1.2"/>
            <!-- Symmetric West & East Wings -->
            <rect x="278" y="58" width="34" height="32" fill="#EFECE4" stroke="#334155" stroke-width="1.05"/>
            <polygon points="276,58 282,53 312,53 312,58" fill="#CBD5E1" stroke="#475569" stroke-width="0.95"/>
            <rect x="368" y="58" width="34" height="32" fill="#EFECE4" stroke="#334155" stroke-width="1.05"/>
            <polygon points="368,58 368,53 398,53 404,58" fill="#CBD5E1" stroke="#475569" stroke-width="0.95"/>
            <!-- Wing Arched Windows -->
            <rect x="283" y="65" width="5" height="9" rx="2.5" fill="#CBD5E1" stroke="#475569" stroke-width="0.8"/>
            <rect x="292.5" y="65" width="5" height="9" rx="2.5" fill="#CBD5E1" stroke="#475569" stroke-width="0.8"/>
            <rect x="302" y="65" width="5" height="9" rx="2.5" fill="#CBD5E1" stroke="#475569" stroke-width="0.8"/>
            <rect x="373" y="65" width="5" height="9" rx="2.5" fill="#CBD5E1" stroke="#475569" stroke-width="0.8"/>
            <rect x="382.5" y="65" width="5" height="9" rx="2.5" fill="#CBD5E1" stroke="#475569" stroke-width="0.8"/>
            <rect x="392" y="65" width="5" height="9" rx="2.5" fill="#CBD5E1" stroke="#475569" stroke-width="0.8"/>
            <!-- Central Parlamentsgebäude Risalit & Pediment -->
            <rect x="312" y="49" width="56" height="41" fill="#F7F5EE" stroke="#1E293B" stroke-width="1.15"/>
            <rect x="310" y="47" width="60" height="3.2" fill="#E2DFD5" stroke="#334155" stroke-width="0.9"/>
            <polygon points="309,47 340,34.5 371,47" fill="#FFFFFF" stroke="#2D327D" stroke-width="1.15"/>
            <polygon points="317,45.2 340,36.8 363,45.2" fill="#F1F5F9" stroke="#94A3B8" stroke-width="0.7"/>
            <rect x="337" y="39" width="6" height="5.5" rx="0.7" fill="#EB0000"/>
            <path d="M 340 40.2 V 43.3 M 338.4 41.75 H 341.6" stroke="#FFFFFF" stroke-width="1.05"/>
            <!-- 3 Tall Arched Parliament Windows + 4 Classical Pilasters -->
            <rect x="321" y="57" width="8" height="23" rx="4" fill="#CBD5E1" stroke="#475569" stroke-width="0.9"/>
            <rect x="336" y="57" width="8" height="23" rx="4" fill="#CBD5E1" stroke="#475569" stroke-width="0.9"/>
            <rect x="351" y="57" width="8" height="23" rx="4" fill="#CBD5E1" stroke="#475569" stroke-width="0.9"/>
            <line x1="317" y1="51" x2="317" y2="89" stroke="#64748B" stroke-width="1.3"/>
            <line x1="332.5" y1="51" x2="332.5" y2="89" stroke="#64748B" stroke-width="1.3"/>
            <line x1="347.5" y1="51" x2="347.5" y2="89" stroke="#64748B" stroke-width="1.3"/>
            <line x1="363" y1="51" x2="363" y2="89" stroke="#64748B" stroke-width="1.3"/>
            <text x="340" y="108" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="11.2" font-weight="700" letter-spacing="0.06em">${t('BUNDESHAUS · BERN', 'PALAIS FÉDÉRAL · BERNE', 'PALAZZO FEDERALE · BERNA')}</text>

            <!-- Parliament (Left inside Header Banner) -->
            <rect x="26" y="24" width="228" height="72" rx="4" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
            <text x="38" y="47" fill="#2D327D" font-family="${sans}" font-size="13.2" font-weight="700">${t('1998/99 · PARLAMENT', '1998/99 · PARLEMENT', '1998/99 · PARLAMENTO')}</text>
            <text x="38" y="66" fill="#151515" font-family="${sans}" font-size="11.6" font-weight="700">${t('Spezialgesetzliche SBB AG', 'CFF SA de droit spécial', 'FFS SA di diritto speciale')}</text>
            <text x="38" y="83" fill="#4A5568" font-family="${sans}" font-size="11.2">${t('100 % Bund · gesetzlicher Auftrag', '100 % Confédération · mandat légal', '100 % Confederazione · mandato')}</text>

            <!-- Federal Council (Right inside Header Banner) -->
            <rect x="426" y="24" width="228" height="72" rx="4" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
            <text x="438" y="47" fill="#2D327D" font-family="${sans}" font-size="12" font-weight="700">${t('EIGNERSTEUERUNG · BUNDESRAT', 'PILOTAGE · CONSEIL FÉDÉRAL', 'REGIA · CONSIGLIO FEDERALE')}</text>
            <text x="438" y="66" fill="#151515" font-family="${sans}" font-size="12" font-weight="700">${t('Vierjährige strategische Ziele', 'Objectifs stratégiques (4 ans)', 'Obiettivi strategici (4 anni)')}</text>
            <text x="438" y="83" fill="#4A5568" font-family="${sans}" font-size="11.2">${t('Entwicklung und Systembeiträge', 'Développement et apports au rail', 'Sviluppo e apporti al sistema')}</text>

            <!-- Anchored Callouts Linking Mandate Directly to On-Site Buildings & Ownership Perimeter -->
            <line x1="184" y1="185" x2="256" y2="216" stroke="#2D327D" stroke-width="1.6"/>
            <circle cx="256" cy="216" r="3.5" fill="#2D327D"/>
            <line x1="110" y1="185" x2="110" y2="448" stroke="#2D327D" stroke-width="1.4" stroke-dasharray="4 3"/>
            <circle cx="110" cy="448" r="3.5" fill="#2D327D"/>
            ${mapBadge(14, 162, 'building', t('Ab 2001 · SBB Immobilien', 'Dès 2001 · CFF Immobilier', 'Dal 2001 · FFS Immobili'), t('Eigene Einheit innerhalb der SBB AG', 'Unité propre au sein de CFF SA', 'Unità propria all’interno di FFS SA'), { accent: '#2D327D', align: 'left' })}

            <line x1="478" y1="185" x2="444" y2="204" stroke="#2D327D" stroke-width="1.6"/>
            <circle cx="444" cy="204" r="3.5" fill="#2D327D"/>
            ${mapBadge(654, 162, 'train', t('Wirtschaftlicher Auftrag', 'Mandat économique', 'Mandato economico'), t('Alle Erträge verbleiben im Bahnsystem', 'Tous les produits restent dans le rail', 'Tutti i ricavi restano nella ferrovia'), { accent: '#2D327D', align: 'right' })}

            <line x1="468" y1="520" x2="468" y2="476" stroke="#EB0000" stroke-width="1.8"/>
            <circle cx="468" cy="476" r="3.8" fill="#EB0000"/>
            ${mapBadge(634, 544, 'check', t('Langfristige Halteorientierung', 'Orientation de détention durable', 'Orientamento al mantenimento'), t('Boden bleibt im Eigentum der SBB AG', 'Le sol demeure propriété de CFF SA', 'Il suolo resta di proprietà di FFS SA'), { accent: '#EB0000', align: 'right' })}
          </g>

          <!-- =================================================================
               STAGE 6 LAYER: 2-TIER ACCOUNTING SCHEMA (Below docked 2.5D map!)
               ================================================================= -->
          <g class="pano-layer pano-layer-s6-finance">
            <!-- Prominent Anchor Badge: 100% im Bahnsystem -->
            <rect x="460" y="76" width="200" height="54" rx="6" fill="#FFFFFF" stroke="#2D327D" stroke-width="1.6"/>
            <rect x="460" y="76" width="200" height="5" rx="2" fill="#EB0000"/>
            <text x="560" y="100" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="13" font-weight="700">${t('100 % der Erträge', '100 % des produits', '100 % dei ricavi')}</text>
            <text x="560" y="119" text-anchor="middle" fill="#151515" font-family="${sans}" font-size="11.5" font-weight="700">${t('bleiben im Bahnsystem', 'restent dans le rail', 'restano nel sistema rail')}</text>

            <!-- EBENE A label tucked neatly left of mini-map -->
            <text x="20" y="196" fill="#2D327D" font-family="${sans}" font-size="11.5" font-weight="700">${t('EBENE A', 'NIVEAU A', 'LIVELLO A')}</text>
            <text x="20" y="212" fill="#4A5568" font-family="${sans}" font-size="11.5" font-weight="700">${t('Divisionsergebnis', 'Résultat de division', 'Risultato di divisione')}</text>

            <!-- Clean labeled curves from docked mini-map -->
            <path d="M 288 122 C 258 214, 150 226, 114 268" stroke="#2D327D" stroke-width="1.35" stroke-dasharray="4 3" fill="none"/>
            <text x="192" y="246" text-anchor="end" fill="#2D327D" stroke="#FFFFFF" stroke-width="4" paint-order="stroke" stroke-linejoin="round" font-family="${sans}" font-size="10.2" font-weight="700">${t('Mieten &amp; Baurecht', 'Loyers &amp; superficie', 'Affitti &amp; superficie')}</text>
            <path d="M 358 178 C 358 220, 340 232, 340 268" stroke="#64748B" stroke-width="1.35" stroke-dasharray="4 3" fill="none"/>
            <text x="364" y="246" text-anchor="start" fill="#4A5568" stroke="#FFFFFF" stroke-width="4" paint-order="stroke" stroke-linejoin="round" font-family="${sans}" font-size="10.2" font-weight="700">${t('Betrieb &amp; Unterhalt', 'Exploit. &amp; entretien', 'Esercizio &amp; manut.')}</text>
            <circle cx="114" cy="268" r="2.8" fill="#2D327D"/>
            <circle cx="340" cy="268" r="2.8" fill="#64748B"/>
            <rect x="20" y="268" width="188" height="106" fill="#FFFFFF" stroke="#444444" stroke-width="1.5"/>
            <text x="114" y="295" text-anchor="middle" fill="#151515" font-family="${sans}" font-size="15" font-weight="700">${t('Erträge', 'Produits', 'Ricavi')}</text>
            <text x="114" y="321" text-anchor="middle" fill="#334155" font-family="${sans}" font-size="12.2">${t('Mieterträge Dritter · intern', 'Loyers de tiers · internes', 'Affitti terzi · interni')}</text>
            <text x="114" y="342" text-anchor="middle" fill="#334155" font-family="${sans}" font-size="12.2">${t('Baurechtszinsen · weitere', 'Rentes de superficie · autres', 'Canoni di superficie · altri')}</text>

            <circle cx="227" cy="321" r="13" fill="#F6F6F6" stroke="#5A5A5A" stroke-width="1.35"/>
            <text x="227" y="326.5" text-anchor="middle" fill="#151515" font-family="${sans}" font-size="17" font-weight="700">−</text>

            <rect x="246" y="268" width="188" height="106" fill="#FFFFFF" stroke="#444444" stroke-width="1.5"/>
            <text x="340" y="295" text-anchor="middle" fill="#151515" font-family="${sans}" font-size="15" font-weight="700">${t('Aufwendungen', 'Charges', 'Oneri')}</text>
            <text x="340" y="318" text-anchor="middle" fill="#334155" font-family="${sans}" font-size="12.2">${t('Betrieb &amp; Unterhalt', 'Exploit. &amp; entretien', 'Esercizio &amp; manut.')}</text>
            <text x="340" y="336" text-anchor="middle" fill="#334155" font-family="${sans}" font-size="12.2">${t('Abschreibungen', 'Amortissements', 'Ammortamenti')}</text>
            <text x="340" y="354" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="12.2" font-weight="700">${t('Finanzierungskosten', 'Coûts de financement', 'Costi di finanziamento')}</text>

            <circle cx="453" cy="321" r="13" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.35"/>
            <text x="453" y="326.5" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="17" font-weight="700">=</text>

            <rect x="472" y="268" width="188" height="106" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.8"/>
            <text x="566" y="298" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="15" font-weight="700">${t('Divisionsergebnis', 'Résultat de division', 'Risultato di divisione')}</text>
            <text x="566" y="324" text-anchor="middle" fill="#334155" font-family="${sans}" font-size="12.2">${t('Teil Konzernergebnis', 'Partie résultat du groupe', 'Parte risultato del Gruppo')}</text>
            <text x="566" y="345" text-anchor="middle" fill="#151515" font-family="${sans}" font-size="12.2" font-weight="700">${t('Stabilität &amp; Schuldenabbau', 'Stabilité &amp; désendettement', 'Stabilità &amp; riduzione debito')}</text>

            <line x1="20" y1="394" x2="660" y2="394" stroke="#DCDCDC" stroke-width="1.2" stroke-dasharray="5 3"/>
            <text x="20" y="416" fill="#4A5568" font-family="${sans}" font-size="11.6" font-weight="700">${t('EBENE B · GETRENNTE MECHANISMEN', 'NIVEAU B · MÉCANISMES DISTINCTS', 'LIVELLO B · MECCANISMI DISTINTI')}</text>

            <rect x="20" y="428" width="200" height="86" fill="#FFFFFF" stroke="#2D327D" stroke-width="1.4" stroke-dasharray="4 3"/>
            <text x="120" y="458" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="13.5" font-weight="700">${t('Investitionen Portfolio', 'Investissements portefeuille', 'Investimenti portafoglio')}</text>
            <text x="120" y="484" text-anchor="middle" fill="#334155" font-family="${sans}" font-size="11.8">${t('Separat geplant &amp; finanziert', 'Planifiés &amp; financés à part', 'Pianificati &amp; finanziati a parte')}</text>

            <rect x="240" y="428" width="200" height="86" fill="#FFFFFF" stroke="#5A5A5A" stroke-width="1.4" stroke-dasharray="4 3"/>
            <text x="340" y="458" text-anchor="middle" fill="#151515" font-family="${sans}" font-size="13.5" font-weight="700">${t('Beitrag Bahninfrastruktur', 'Contribution Infrastructure', 'Contributo Infrastruttura')}</text>
            <text x="340" y="484" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="11.8" font-weight="700">${t('Gemäss Eignerzielen Bundesrat', 'Selon objectifs Conseil fédéral', 'Secondo obiettivi Consiglio fed.')}</text>

            <rect x="460" y="428" width="200" height="86" fill="#FFFFFF" stroke="#5A5A5A" stroke-width="1.4" stroke-dasharray="4 3"/>
            <text x="560" y="458" text-anchor="middle" fill="#151515" font-family="${sans}" font-size="13.5" font-weight="700">${t('PK-bezogene Beiträge', 'Contributions liées à la CP', 'Contributi legati alla CP')}</text>
            <text x="560" y="484" text-anchor="middle" fill="#4A5568" font-family="${sans}" font-size="11.8">${t('Zeitlich definierte Pflichten', 'Engagements définis', 'Impegni definiti nel tempo')}</text>

            <rect x="20" y="534" width="640" height="64" rx="4" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2"/>
            <text x="340" y="559" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="11.8" font-weight="700">${t('Abgrenzung zu öffentlichen Mitteln &amp; Bahninfrastrukturfonds (BIF)', 'Délimitation face aux fonds publics &amp; au fonds d’infrastructure ferroviaire (FIF)', 'Delimitazione rispetto ai fondi pubblici &amp; al Fondo infrastruttura (FIF)')}</text>
            <text x="340" y="581" text-anchor="middle" fill="#334155" font-family="${sans}" font-size="11.4">${t('BIF finanziert die Bundesinfrastruktur; Immobilien laufen über Konzernfinanzierung &amp; Partner.', 'Le FIF finance l’infrastructure fédérale ; l’immobilier passe par le groupe &amp; partenaires.', 'Il FIF finanzia l’infrastruttura federale; gli immobili passano per Gruppo &amp; partner.')}</text>
          </g>

          <!-- =================================================================
               STAGE 4 OPTIONAL 1:250 ZOOM SUB-VIEWS (Zero-Clipping Inward Callouts!)
               ================================================================= -->
          ${includeZooms ? `<g class="pano-zoom-view" data-pano-zoom-view="fn-mobility">
            ${zGround(150, 150, 18)}
            ${zPoly([[76, 38, 0.3], [118, 38, 0.3], [118, 150, 0.3], [76, 150, 0.3]], '#E5E5E5', '#BDBDBD', 0.9)}
            ${zChevron(134)}${zChevron(118)}${zChevron(102)}
            ${zRailSpine()}${zTrain(42, 13, 58)}
            ${zGable(18, 46, 56, 46, 24, 12, { stroke: '#2D327D' })}
            ${zPoly([[22, 92.2, 12], [32, 92.2, 12], [32, 92.2, 16.5], [22, 92.2, 16.5]], '#DCDCDC', '#5A5A5A', 0.7)}
            ${zPoly([[60, 92.2, 12], [70, 92.2, 12], [70, 92.2, 16.5], [60, 92.2, 16.5]], '#DCDCDC', '#5A5A5A', 0.7)}
            ${zPoly([[74.2, 52, 12], [74.2, 62, 12], [74.2, 62, 16.5], [74.2, 52, 16.5]], '#DCDCDC', '#5A5A5A', 0.7)}
            ${zPoly([[74.2, 72, 12], [74.2, 82, 12], [74.2, 82, 16.5], [74.2, 72, 16.5]], '#DCDCDC', '#5A5A5A', 0.7)}
            ${zPoly([[36, 92.2, 0], [56, 92.2, 0], [56, 92.2, 10], [36, 92.2, 10]], '#DCDCDC', '#2D327D', 1)}
            <circle cx="${clk1x}" cy="${clk1y}" r="5" fill="#FFFFFF" stroke="#151515" stroke-width="1.1"/>
            <path d="M${clk1x} ${clk1y - 3} V${clk1y} L${clk1x + 2} ${clk1y + 1}" stroke="#151515" stroke-width="1.1" stroke-linecap="round"/>
            <line x1="${zIso(116, 42, 0)[0]}" y1="${zIso(116, 42, 0)[1]}" x2="${zIso(116, 42, 12)[0]}" y2="${zIso(116, 42, 12)[1]}" stroke="#2D327D" stroke-width="1.1"/>
            <line x1="${zIso(116, 92, 0)[0]}" y1="${zIso(116, 92, 0)[1]}" x2="${zIso(116, 92, 12)[0]}" y2="${zIso(116, 92, 12)[1]}" stroke="#2D327D" stroke-width="1.1"/>
            <line x1="${zIso(78, 92, 0)[0]}" y1="${zIso(78, 92, 0)[1]}" x2="${zIso(78, 92, 12)[0]}" y2="${zIso(78, 92, 12)[1]}" stroke="#2D327D" stroke-width="1.1"/>
            ${zPoly([[78, 92, 12], [116, 92, 12], [116, 92, 14], [78, 92, 14]], '#E5E5E5', '#2D327D', 1.1)}
            ${zPoly([[116, 42, 12], [116, 92, 12], [116, 92, 14], [116, 42, 14]], '#DCDCDC', '#2D327D', 1.1)}
            ${zPoly([[78, 42, 14], [116, 42, 14], [116, 92, 14], [78, 92, 14]], '#FFFFFF', '#2D327D', 1.2)}
            ${zTree(34, 114)}${zTree(46, 128)}${zTree(128, 114)}
            ${zCallout(46, 68, 28, 24, 54, t('Gelebte Baukultur', 'Culture du bâti vécue', 'Cultura edilizia vissuta'), t('Denkmal, Neubau, Freiraum und Stadtklima', 'Patrimoine, neuf, espaces verts et climat', 'Tutela, nuovo, spazi verdi e clima'), '#2D327D', 'start')}
            ${zCallout(96, 68, 14, 656, 54, t('Zugänge und Quartierverbindung', 'Accès et lien entre quartiers', 'Accessi e legame tra quartieri'), t('Kurze Wege zu Bahn, Tram, Bus und Velo', 'Trajets courts entre train, tram, bus et vélo', 'Percorsi brevi tra treno, tram, bus e bici'), '#2D327D', 'end')}
          </g>

          <g class="pano-zoom-view" data-pano-zoom-view="fn-rail">
            ${zGround(150, 150, 18)}
            ${zRailSpine()}${zTrain(88, 13, 52)}
            ${zPoly([[80, 92, 0.2], [114, 92, 0.2], [126, 86, 0.2], [136, 70, 0.2], [142, 46, 0.2], [144, 24, 0.2], [132, 24, 0.2], [130, 44, 0.2], [124, 66, 0.2], [114, 80, 0.2], [104, 86, 0.2], [80, 86, 0.2]], '#E5E5E5', '#BDBDBD', 0.7)}
            <polyline points="${[zIso(80, 96, 0.5), zIso(106, 96, 0.5), zIso(118, 90, 0.5), zIso(128, 74, 0.5), zIso(134, 50, 0.5), zIso(136, 24, 0.5)].map((p) => p.join(',')).join(' ')}" fill="none" stroke="#2D327D" stroke-width="1.4"/>
            <polyline points="${[zIso(80, 104, 0.5), zIso(108, 104, 0.5), zIso(122, 96, 0.5), zIso(134, 78, 0.5), zIso(140, 52, 0.5), zIso(142, 24, 0.5)].map((p) => p.join(',')).join(' ')}" fill="none" stroke="#2D327D" stroke-width="1.4"/>
            ${zGable(16, 38, 44, 34, 15, 7, { wallL: '#F6F6F6', wallR: '#E5E5E5', roofL: '#FFFFFF', roofR: '#DCDCDC', stroke: '#5A5A5A' })}
            ${zBox(22, 48, 32, 14, 4.5, { top: '#FFFFFF', left: '#DCDCDC', right: '#CDCDCD', stroke: '#5A5A5A', sw: 1 }, 19)}
            ${zPoly([[22, 72.2, 0], [30, 72.2, 0], [30, 72.2, 10], [22, 72.2, 10]], '#DCDCDC', '#5A5A5A', 0.9)}
            ${zPoly([[34, 72.2, 0], [42, 72.2, 0], [42, 72.2, 10], [34, 72.2, 10]], '#DCDCDC', '#5A5A5A', 0.9)}
            ${zPoly([[46, 72.2, 0], [54, 72.2, 0], [54, 72.2, 10], [46, 72.2, 10]], '#DCDCDC', '#5A5A5A', 0.9)}
            <circle cx="${zIso(60.2, 55, 17)[0]}" cy="${zIso(60.2, 55, 17)[1]}" r="3.2" fill="#DCDCDC" stroke="#5A5A5A" stroke-width="0.9"/>
            ${zBox(74, 38, 38, 34, 22, { top: '#FFFFFF', left: '#F6F6F6', right: '#E5E5E5', stroke: '#2D327D' })}
            ${zWin(74, 38, 38, 34, 7, 2, 3, 3)}
            ${(() => {
              const wx = 16, wy = 84, ww = 64, wd = 44, wh = 19, bays = 3, rh = 9, bw = ww / bays;
              let out = '';
              for (let i = 0; i < bays; i++) {
                const bx = wx + i * bw;
                out += zPoly([[bx, wy + wd, 0], [bx + bw, wy + wd, 0], [bx + bw, wy + wd, wh + rh], [bx, wy + wd, wh]], '#F6F6F6', '#2D327D', 1.2);
                out += zPoly([[bx + 3.5, wy + wd + 0.2, 0], [bx + bw - 4, wy + wd + 0.2, 0], [bx + bw - 4, wy + wd + 0.2, 10], [bx + 3.5, wy + wd + 0.2, 10]], '#DCDCDC', '#2D327D', 0.9);
                out += zPoly([[bx, wy, wh], [bx + bw, wy, wh + rh], [bx + bw, wy + wd, wh + rh], [bx, wy + wd, wh]], '#FFFFFF', '#2D327D', 1.2);
                out += zPoly([[bx + bw, wy, wh], [bx + bw, wy + wd, wh], [bx + bw, wy + wd, wh + rh], [bx + bw, wy, wh + rh]], i === bays - 1 ? '#E5E5E5' : '#DCDCDC', '#2D327D', 1.2);
              }
              out += zPoly([[wx + ww, wy, 0], [wx + ww, wy + wd, 0], [wx + ww, wy + wd, wh + rh], [wx + ww, wy, wh + rh]], '#E5E5E5', '#2D327D', 1.3);
              out += zPoly([[wx + ww + 0.2, 93, 0], [wx + ww + 0.2, 107, 0], [wx + ww + 0.2, 107, 14], [wx + ww + 0.2, 93, 14]], '#444444', '#2D327D', 1.1);
              return out;
            })()}
            ${zCallout(38, 54, 24, 24, 54, t('Historischer Bahnbau', 'Bâtiment ferroviaire hist.', 'Edificio ferroviario storico'), t('Denkmalpflege im Bahnbetrieb', 'Patrimoine en exploitation', 'Tutela in esercizio'), '#5A5A5A', 'start')}
            ${zCallout(94, 54, 22, 656, 54, t('Technik- & Betriebsgebäude', 'Bâtiments techniques', 'Edifici tecnici'), t('Räume für den laufenden Betrieb', 'Espaces d’exploitation courante', 'Spazi per esercizio corrente'), '#2D327D', 'end')}
            ${zCallout(48, 120, 12, 24, 552, t('Werkstätte & Gleisanschluss', 'Atelier & raccordement', 'Officina & raccordo'), t('Räume für Fahrzeugunterhalt', 'Espaces pour l’entretien', 'Spazi per manutenzione'), '#2D327D', 'start')}
          </g>

          <g class="pano-zoom-view" data-pano-zoom-view="fn-portfolio">
            ${zGround(150, 150, 18)}
            ${zRailSpine()}${zTrain(84, 13, 52)}
            ${zBox(34, 44, 76, 58, 36, { top: '#FFFFFF', left: '#F6F6F6', right: '#E5E5E5', stroke: '#2D327D' })}
            ${zWin(34, 44, 76, 58, 17, 2, 4, 3)}
            ${zBox(42, 50, 60, 46, 11, { top: '#FFFFFF', left: '#F6F6F6', right: '#E5E5E5', stroke: '#444444', sw: 1.1 }, 36)}
            ${zWin(42, 50, 60, 46, 39, 1, 3, 2)}
            ${zPoly([[40, 102.2, 0.5], [58, 102.2, 0.5], [58, 102.2, 11], [40, 102.2, 11]], '#FFFFFF', '#2D327D', 1.1)}
            ${zPoly([[64, 102.2, 0.5], [82, 102.2, 0.5], [82, 102.2, 11], [64, 102.2, 11]], '#FFFFFF', '#2D327D', 1.1)}
            ${zPoly([[88, 102.2, 0.5], [104, 102.2, 0.5], [104, 102.2, 11], [88, 102.2, 11]], '#FFFFFF', '#2D327D', 1.1)}
            ${zPoly([[34, 102, 12.5], [110, 102, 12.5], [110, 108, 12.5], [34, 108, 12.5]], '#FFFFFF', '#2D327D', 1)}
            ${zCallout(72, 102, 6, 24, 552, t('Belebtes Erdgeschoss', 'Rez-de-chaussée animé', 'Piano terra animato'), t('Sichtbarkeit, Sicherheit & Aufenthalt', 'Visibilité, sécurité & séjour', 'Visibilità, sicurezza & sosta'), '#2D327D', 'start')}
            ${zCallout(72, 72, 47, 656, 54, t('Büros & Wohnungen', 'Bureaux & logements', 'Uffici & abitazioni'), t('Langfristig bewirtschaftet', 'Gérés à long terme', 'Gestiti a lungo termine'), '#444444', 'end')}
          </g>

          <g class="pano-zoom-view" data-pano-zoom-view="fn-development">
            ${zGround(150, 150, 18)}
            ${zRailSpine()}${zTrain(88, 13, 50)}
            ${zPoly([[14, 38, 0.4], [58, 38, 0.4], [58, 128, 0.4], [14, 128, 0.4]], `url(#soil-hatch-${uid})`, '#2D327D', 1.2)}
            ${zGable(68, 40, 32, 26, 14, 7, { stroke: '#5A5A5A' })}
            ${zWin(68, 40, 32, 26, 7, 1, 2, 2)}
            ${zPoly([[74, 66.2, 0], [82, 66.2, 0], [82, 66.2, 5.5], [74, 66.2, 5.5]], '#DCDCDC', '#5A5A5A', 0.8)}
            ${zTree(112, 44)}${zTree(124, 52)}${zTree(118, 62)}
            ${zPoly([[68, 76, 0.5], [136, 76, 0.5], [136, 134, 0.5], [68, 134, 0.5]], '#FFFFFF', '#5A5A5A', 1.5, '5 3')}
            ${zPoly([[74, 84, 0.7], [102, 84, 0.7], [102, 110, 0.7], [74, 110, 0.7]], '#F6F6F6', '#5A5A5A', 1)}
            ${zPoly([[108, 84, 0.7], [130, 84, 0.7], [130, 126, 0.7], [108, 126, 0.7]], '#F6F6F6', '#5A5A5A', 1, '3 2')}
            ${zCallout(36, 82, 1, 24, 54, t('Gesicherte Bahnreserve', 'Réserve ferroviaire', 'Riserva ferroviaria'), t('Vorrang für künftigen Bahnbedarf', 'Priorité aux besoins futurs', 'Priorità ai fabbisogni futuri'), '#2D327D', 'start')}
            ${zCallout(84, 52, 14, 656, 54, t('Baukultur & Freiräume', 'Bâti & espaces verts', 'Edifici & spazi verdi'), t('Entsiegelung, Bäume & Hitzeschutz', 'Désimperméabilisation, arbres & fraîcheur', 'Deimpermeabilizzazione, alberi & clima'), '#5A5A5A', 'end')}
            ${zCallout(104, 106, 1, 656, 552, t('Neuer Wohn- & Geschäftsraum', 'Nouveaux logements & activités', 'Nuove abitazioni & attività'), t('Auf bereits bebauten Bahnflächen', 'Sur des terrains ferroviaires déjà bâtis', 'Su superfici ferroviarie già edificate'), '#444444', 'end')}
          </g>` : ''}
        </svg>`;
    }
    default:
      return '';
  }
}

function escapeAttr(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
