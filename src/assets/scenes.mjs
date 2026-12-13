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
          <text x="407" y="236" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9.5" font-weight="700">${t('Personenunterführung & Bahnhofzugang', 'Passage inférieur & accès à la gare', 'Sottopassaggio & accesso alla stazione')}</text>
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
        <text x="599" y="296" text-anchor="middle" fill="#444444" font-family="${sans}" font-size="8.8">${t('Versorgt, belebt & stärkt Ergebnis', 'Services, animation & résultat', 'Servizi, animazione & risultato')}</text>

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
          <text x="320" y="214" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="8.6">${t('Günstiger als 50 % im Umfeld', 'Moins chers que 50 % des environs', 'Meno cari del 50 % nei dintorni')}</text>
        </g>
        <g class="scene-zone" data-housing="coop" tabindex="0" role="button" style="cursor:pointer;">
          <rect x="428" y="180" width="196" height="46" rx="8" fill="#FFF8F8" stroke="#EB0000" stroke-width="1.2"/>
          <text x="526" y="199" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="9.8" font-weight="700">${t('Gemeinnützig (Baurecht)', 'Utilité publique (superficie)', 'Utilità pubblica (superficie)')}</text>
          <text x="526" y="214" text-anchor="middle" fill="#444444" font-family="${sans}" font-size="8.6">${t('Im Baurecht · eigene Statuten', 'Droit de superficie · statuts propres', 'Diritto di superficie · statuti propri')}</text>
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

        <!-- Top grouping: Regelfall (Halteorientierung) vs Seltene Ausnahmen -->
        <rect x="14" y="8" width="318" height="22" rx="4" fill="#EDF2FB" stroke="#2D327D" stroke-width="1.1"/>
        <text x="173" y="22.5" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9.6" font-weight="700">${t('Regelfall: Halteorientierung (Boden bei SBB AG)', 'Règle : détention (sol chez CFF SA)', 'Regola: mantenimento (suolo FFS SA)')}</text>
        <rect x="346" y="8" width="318" height="22" rx="4" fill="#F6F6F6" stroke="#5A5A5A" stroke-width="1.1" stroke-dasharray="4 2"/>
        <text x="505" y="22.5" text-anchor="middle" fill="#444444" font-family="${sans}" font-size="9.6" font-weight="700">${t('Seltene Ausnahmen', 'Rares exceptions', 'Rare eccezioni')}</text>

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

        <!-- 2. Baurecht (ZGB Art. 779) -->
        <g class="scene-zone" data-inst="baurecht" tabindex="0" role="button" style="cursor:pointer;" transform="translate(180, 40)">
          <rect width="152" height="186" rx="8" fill="#F6F6F6" stroke="#DCDCDC" stroke-width="1.1"/>
          <text x="76" y="23" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="10.8" font-weight="700">${t('2. Baurecht (ZGB)', '2. Superficie (CC)', '2. Superficie (CC)')}</text>
          <rect x="26" y="38" width="100" height="65" fill="#FFFFFF" stroke="#212121" stroke-width="1.6"/>
          ${windowGrid(38, 46, 3, 2, 18, 11, 11, 5)}
          <text x="76" y="96" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="8.8" font-weight="700">${t('Gebäude: Dritte', 'Bâtiment : tiers', 'Edificio: terzi')}</text>
          <path d="M12 108.5H140" stroke="#EB0000" stroke-width="2.2" stroke-dasharray="5 3"/>
          <rect x="14" y="114" width="124" height="26" fill="#2D327D"/>
          <text x="76" y="131" text-anchor="middle" fill="#FFFFFF" font-family="${sans}" font-size="10" font-weight="700">${t('Boden bleibt SBB AG', 'Sol reste CFF SA', 'Suolo resta FFS SA')}</text>
          <text x="76" y="166" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="10.2" font-weight="700">${t('→ Baurechtszins', '→ Rente superficie', '→ Canone superficie')}</text>
        </g>

        <!-- 3. Partnerschaft (Seltene Ausnahme bei Fremdbesitz) -->
        <g class="scene-zone" data-inst="partner" tabindex="0" role="button" style="cursor:pointer;" transform="translate(346, 40)">
          <rect width="152" height="186" rx="8" fill="#F6F6F6" stroke="#DCDCDC" stroke-width="1.1"/>
          <text x="76" y="23" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="10.2" font-weight="700">${t('3. Partnerschaft (Ausn.)', '3. Partenariat (exc.)', '3. Partenariato (ecc.)')}</text>
          <rect x="26" y="40" width="50" height="68" fill="#FFFFFF" stroke="#2D327D" stroke-width="1.5"/>
          <rect x="76" y="40" width="50" height="68" fill="#E9ECEF" stroke="#212121" stroke-width="1.5"/>
          <line x1="76" y1="40" x2="76" y2="108" stroke="#2D327D" stroke-width="1.4" stroke-dasharray="3 2"/>
          ${windowGrid(33, 48, 2, 2, 14, 11, 8, 5)}
          ${windowGrid(83, 48, 2, 2, 14, 11, 8, 5)}
          <text x="51" y="99" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="8.6" font-weight="700">${t('SBB', 'CFF', 'FFS')}</text>
          <text x="101" y="99" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="8.6" font-weight="700">${t('Partner', 'Part.', 'Partner')}</text>
          <rect x="14" y="114" width="124" height="26" fill="#5A5A5A"/>
          <text x="76" y="131" text-anchor="middle" fill="#FFFFFF" font-family="${sans}" font-size="9.2" font-weight="700">${t('Vertragliche Partnerschaft', 'Partenariat contractuel', 'Partenariato contrattuale')}</text>
          <text x="76" y="166" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="10.2" font-weight="700">${t('→ Anteilige Erträge', '→ Revenus partagés', '→ Ricavi ripartiti')}</text>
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
    // SZENE 8: T-Konto Erfolgsrechnung (ER) & Investitionsrechnung (IR) (Modul 06 / Kap. 08)
    // =========================================================================
    case 'scene-8-finance-circuit':
      return wrap('0 0 680 264', `
        <rect width="680" height="264" fill="#FFFFFF"/>

        <!-- Eyebrow & T-Konto Spaltenköpfe -->
        <text x="14" y="26.5" fill="#2D327D" font-family="${sans}" font-size="9.4" font-weight="700">${t('Erfolgsrechnung (ER)', 'Compte de résultat (CR)', 'Conto economico (CE)')}</text>
        <rect x="134" y="12" width="260" height="22" fill="#FFFFFF" stroke="#8C8C8C" stroke-width="1.2"/>
        <text x="264" y="26.5" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="10.5" font-weight="700">${t('Aufwand', 'Charges', 'Costi')}</text>
        <rect x="404" y="12" width="260" height="22" fill="#FFFFFF" stroke="#8C8C8C" stroke-width="1.2"/>
        <text x="534" y="26.5" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="10.5" font-weight="700">${t('Ertrag', 'Produits', 'Ricavi')}</text>

        <!-- 1. Erfolgsrechnung: Betriebsaufwand, Zinsen, Ergebnis (links) + Erträge (rechts) -->
        <g class="scene-zone" data-fin="revenue" tabindex="0" role="button" style="cursor:pointer;">
          <!-- Aufwand oben -->
          <rect x="134" y="38" width="260" height="68" fill="#E6E6E6"/>
          <text x="264" y="68" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="9.4" font-weight="700">${t('Betriebsaufwand & übriger Aufwand', 'Charges d’exploitation & autres charges', 'Costi d’esercizio & altri costi')}</text>
          <text x="264" y="82" text-anchor="middle" fill="#555555" font-family="${sans}" font-size="8.3">${t('inkl. Unterhalt & Abschreibungen', 'incl. entretien & amortissements', 'incl. manutenzione & ammortamenti')}</text>

          <!-- Zinsen -->
          <rect x="134" y="146" width="260" height="19" fill="#E6E6E6"/>
          <text x="264" y="159" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="9.2" font-weight="700">${t('Zinsen', 'Intérêts', 'Interessi')}</text>

          <!-- Ergebnis -->
          <rect x="134" y="168" width="260" height="22" fill="#C2C7D6"/>
          <text x="264" y="182.5" text-anchor="middle" fill="#151515" font-family="${sans}" font-size="9.2" font-weight="700">${t('Ergebnis', 'Résultat', 'Risultato')}</text>
          <text x="60" y="176" text-anchor="middle" fill="#EB0000" font-family="${sans}" font-size="9.2" font-weight="700">${t('100 %', '100 %', '100 %')}</text>
          <text x="60" y="188" text-anchor="middle" fill="#EB0000" font-family="${sans}" font-size="9.2" font-weight="700">${t('im Bahnsystem', 'dans le rail', 'nella ferrovia')}</text>
          <path d="M108 179H129M125 175.5L129.5 179L125 182.5" fill="none" stroke="#EB0000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- Ertrag: Mieterträge + Nebenerträge -->
          <rect x="404" y="38" width="260" height="118" fill="#E6E6E6"/>
          <text x="534" y="93" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="9.8" font-weight="700">${t('Mieterträge Liegenschaften', 'Revenus locatifs immeubles', 'Ricavi locativi immobili')}</text>
          <text x="534" y="108" text-anchor="middle" fill="#555555" font-family="${sans}" font-size="8.3">${t('Läden, Wohnungen, Büros & interne Mieten', 'Commerces, logements, bureaux & internes', 'Negozi, abitazioni, uffici & affitti interni')}</text>

          <rect x="404" y="159" width="260" height="31" fill="#E6E6E6"/>
          <text x="534" y="172" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="9.4" font-weight="700">${t('Nebenerträge', 'Produits accessoires', 'Ricavi accessori')}</text>
          <text x="534" y="184" text-anchor="middle" fill="#555555" font-family="${sans}" font-size="8.2">${t('Baurechtszinsen & Übrige', 'Rentes de superficie & autres', 'Canoni di superficie & altri')}</text>
        </g>

        <!-- 3. Systembeiträge -->
        <g class="scene-zone" data-fin="result" tabindex="0" role="button" style="cursor:pointer;">
          <rect x="134" y="109" width="260" height="34" fill="#E6E6E6"/>
          <text x="264" y="123" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="9.2" font-weight="700">${t('Ausgleichszahlung & PK-Beiträge', 'Paiement compensatoire & CP', 'Pagamento compensativo & CP')}</text>
          <text x="264" y="136" text-anchor="middle" fill="#444444" font-family="${sans}" font-size="8.2">${t('Gemäss Vorgaben des Bundesrates', 'Selon directives du Conseil fédéral', 'Secondo direttive del Consiglio federale')}</text>
        </g>

        <!-- Trennlinie & Reihe 2: Investitionsrechnung (IR) + BIF -->
        <line x1="14" y1="199" x2="664" y2="199" stroke="#DCDCDC" stroke-width="1"/>
        <text x="14" y="224" fill="#2D327D" font-family="${sans}" font-size="8.8" font-weight="700">${t('Investitionen', 'Investissements', 'Investimenti')}</text>
        <text x="14" y="236" fill="#5A5A5A" font-family="${sans}" font-size="8.4">${t('& BIF-Grenze', '& limite FIF', '& limite FIF')}</text>

        <g class="scene-zone" data-fin="costs" tabindex="0" role="button" style="cursor:pointer;">
          <rect x="134" y="208" width="322" height="44" rx="6" fill="#EDF2FB" stroke="#2D327D" stroke-width="1.3"/>
          <text x="295" y="224" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9.2" font-weight="700">${t('Investitionsrechnung (IR): Bahnhöfe, Anlagen & Areale', 'Compte d’investissements (CI) : gares, dépôts & aires', 'Conto investimenti (CI): stazioni, impianti & aree')}</text>
          <text x="295" y="240" text-anchor="middle" fill="#333333" font-family="${sans}" font-size="8.1">${t('Eigene Mittel & Konzernfinanzierung → über Abschreibungen & Zinsen in ER', 'Fonds propres & financement groupe → amortissements & intérêts dans CR', 'Mezzi propri & finanziamento Gruppo → ammortamenti & interessi nel CE')}</text>
        </g>

        <g class="scene-zone" data-fin="bif" tabindex="0" role="button" style="cursor:pointer;">
          <rect x="466" y="208" width="198" height="44" rx="6" fill="#FFF8F8" stroke="#EB0000" stroke-width="1.2" stroke-dasharray="4 3"/>
          <text x="565" y="224" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="9" font-weight="700">${t('Getrennt vom BIF', 'Séparé du FIF', 'Separato dal FIF')}</text>
          <text x="565" y="240" text-anchor="middle" fill="#444444" font-family="${sans}" font-size="8.1">${t('Schienennetz läuft über Bund & BIF', 'Réseau ferré via Confédération & FIF', 'Rete ferroviaria via Confederazione & FIF')}</text>
        </g>
      `);

    // =========================================================================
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
        <text x="478" y="19.5" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="8.6" font-weight="700">${t('Ab 2007 · Fixbeitrag, PK & Division', 'Dès 2007 · Montant fixe, CP & division', 'Dal 2007 · Contributo fisso, CP & divisione')}</text>

        <!-- Rechter Zielpunkt: Heute -->
        <rect x="586" y="34" width="82" height="154" rx="8" fill="#EDF2FB" stroke="#2D327D" stroke-width="1.4"/>
        <text x="627" y="64" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9.8" font-weight="700">${t('Heute', 'Aujourd’hui', 'Oggi')}</text>
        <text x="627" y="92" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="9.5" font-weight="700">${t('Halten &amp;', 'Détenir &amp;', 'Mantenere &amp;')}</text>
        <text x="627" y="106" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="9.5" font-weight="700">${t('Entwickeln', 'développer', 'sviluppare')}</text>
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
          <circle cx="312" cy="112" r="5.5" fill="#EB0000"/><text x="304" y="130" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="9" font-weight="700">${t('2003–06 Bereinigung & AZ', '2003–06 Apurement & PC', '2003–06 Rettifica & PC')}</text>
          <circle cx="436" cy="112" r="5.5" fill="#EB0000"/><text x="444" y="130" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="9" font-weight="700">${t('ab 2007 PK & 150 Mio. Infra', 'dès 2007 CP & 150 mio Infra', 'dal 2007 CP & 150 mio Infra')}</text>
        </g>

        <!-- Spur Strategie -->
        <g data-metro-track="strategy">
          <path d="M114 164H586" stroke="#212121" stroke-width="3"/>
          <text x="124" y="152" fill="#212121" font-family="${sans}" font-size="9.6" font-weight="700">${t('Strategie', 'Stratégie', 'Strategia')}</text>
          <circle cx="218" cy="164" r="5.5" fill="#212121"/><text x="218" y="182" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="9" font-weight="700">${t('2001 Strategie', '2001 Stratégie', '2001 Strategia')}</text>
          <circle cx="442" cy="164" r="5.5" fill="#212121"/><text x="438" y="182" text-anchor="middle" fill="#212121" font-family="${sans}" font-size="9" font-weight="700">${t('Eigeninvestitionen', 'Invest. propres', 'Invest. propri')}</text>
          <circle cx="538" cy="164" r="6.5" fill="#EB0000"/><text x="538" y="182" text-anchor="middle" fill="#A20013" font-family="${sans}" font-size="9" font-weight="700">${t('2019 Halten', '2019 Détenir', '2019 Mantenere')}</text>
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
            const rdx = rh * 0.28;
            const rdy = -rh * 0.56;
            const px1 = rx1 + dx + rdx, py1 = ry1 + dy + rdy;
            const px2 = rx2 + dx + rdx, py2 = ry2 + dy + rdy;
            const isVertical = Math.abs(ry2 - ry1) > Math.abs(rx2 - rx1);
            if (isVertical) {
              const [topP, botP] = py1 <= py2 ? [[px1, py1], [px2, py2]] : [[px2, py2], [px1, py1]];
              out += `<polygon points="${toPts([topP, roofPts[1], roofPts[2], botP])}" fill="#2D327D" opacity="0.07"/>`;
              out += `<polygon points="${toPts([botP, roofPts[2], roofPts[3]])}" fill="#151515" opacity="0.09"/>`;
              out += `<line x1="${roofPts[0][0].toFixed(1)}" y1="${roofPts[0][1].toFixed(1)}" x2="${topP[0].toFixed(1)}" y2="${topP[1].toFixed(1)}" stroke="${stroke}" stroke-width="0.75" opacity="0.6"/>`;
              out += `<line x1="${roofPts[1][0].toFixed(1)}" y1="${roofPts[1][1].toFixed(1)}" x2="${topP[0].toFixed(1)}" y2="${topP[1].toFixed(1)}" stroke="${stroke}" stroke-width="0.75" opacity="0.6"/>`;
              out += `<line x1="${roofPts[3][0].toFixed(1)}" y1="${roofPts[3][1].toFixed(1)}" x2="${botP[0].toFixed(1)}" y2="${botP[1].toFixed(1)}" stroke="${stroke}" stroke-width="0.75" opacity="0.6"/>`;
              out += `<line x1="${roofPts[2][0].toFixed(1)}" y1="${roofPts[2][1].toFixed(1)}" x2="${botP[0].toFixed(1)}" y2="${botP[1].toFixed(1)}" stroke="${stroke}" stroke-width="0.75" opacity="0.6"/>`;
              out += `<line x1="${topP[0].toFixed(1)}" y1="${topP[1].toFixed(1)}" x2="${botP[0].toFixed(1)}" y2="${botP[1].toFixed(1)}" stroke="${stroke}" stroke-width="1.05"/>`;
            } else {
              const [leftP, rightP] = px1 <= px2 ? [[px1, py1], [px2, py2]] : [[px2, py2], [px1, py1]];
              out += `<polygon points="${toPts([leftP, rightP, roofPts[2], roofPts[3]])}" fill="#151515" opacity="0.07"/>`;
              out += `<polygon points="${toPts([rightP, roofPts[1], roofPts[2]])}" fill="#151515" opacity="0.04"/>`;
              out += `<line x1="${roofPts[0][0].toFixed(1)}" y1="${roofPts[0][1].toFixed(1)}" x2="${leftP[0].toFixed(1)}" y2="${leftP[1].toFixed(1)}" stroke="${stroke}" stroke-width="0.7" opacity="0.55"/>`;
              out += `<line x1="${roofPts[3][0].toFixed(1)}" y1="${roofPts[3][1].toFixed(1)}" x2="${leftP[0].toFixed(1)}" y2="${leftP[1].toFixed(1)}" stroke="${stroke}" stroke-width="0.7" opacity="0.55"/>`;
              out += `<line x1="${roofPts[1][0].toFixed(1)}" y1="${roofPts[1][1].toFixed(1)}" x2="${rightP[0].toFixed(1)}" y2="${rightP[1].toFixed(1)}" stroke="${stroke}" stroke-width="0.7" opacity="0.55"/>`;
              out += `<line x1="${roofPts[2][0].toFixed(1)}" y1="${roofPts[2][1].toFixed(1)}" x2="${rightP[0].toFixed(1)}" y2="${rightP[1].toFixed(1)}" stroke="${stroke}" stroke-width="0.7" opacity="0.55"/>`;
              out += `<line x1="${leftP[0].toFixed(1)}" y1="${leftP[1].toFixed(1)}" x2="${rightP[0].toFixed(1)}" y2="${rightP[1].toFixed(1)}" stroke="${stroke}" stroke-width="1"/>`;
            }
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
        const mapBadge = (x, y, glyph, title, sub = '', { accent = '#2D327D', align = 'left', w = 0, zone = '', nr = '' } = {}) => {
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
          const cls = zone ? 'map-poi-badge is-interactive' : 'map-poi-badge';
          const zoneAttrs = zone ? ` data-zone="${zone}" data-fn-target="${zone}" tabindex="0" role="button"` : '';
          const cx = iconX + iconBox / 2;
          const cy = iconY + iconBox / 2;
          const iconInner = nr
            ? `<text x="0" y="${sub ? 5.2 : 4.4}" text-anchor="middle" fill="#FFFFFF" font-family="${sans}" font-size="${sub ? 15 : 13}" font-weight="800">${nr}</text>`
            : (glyphs[glyph] || glyphs.pin);
          return `
            <g class="${cls}"${zoneAttrs} transform="translate(${bx.toFixed(1)}, ${by.toFixed(1)})">
              <rect x="1.5" y="2.2" width="${finalW}" height="${h}" rx="8" fill="#151515" opacity="0.09"/>
              <rect class="map-poi-pill-bg" width="${finalW}" height="${h}" rx="8" fill="#FFFFFF" stroke="${accent}" stroke-width="1.4"/>
              <rect x="${iconX}" y="${iconY.toFixed(1)}" width="${iconBox}" height="${iconBox}" rx="5.5" fill="${accent}"/>
              <g transform="translate(${cx.toFixed(1)}, ${cy.toFixed(1)})">${iconInner}</g>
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

        const uid = opts.uid || 'pano';
        const initialStage = String(opts.initialStage || '1');
        const isMain = opts.main !== false;
        return `<svg class="sbb-scene iso-panorama-svg" width="680" height="640" viewBox="0 0 680 640" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeAttr(ariaLabel)}" ${isMain ? 'data-panorama-scene ' : ''}data-step3-host data-story-stage="${escapeAttr(initialStage)}">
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
              <!-- Acquired Railway Corridor (warm cadastral survey tint + Grenzsteine) -->
              <polygon points="282,18 352,18 352,472 276,472" fill="#F2ECE1" stroke="#8B7355" stroke-width="1.2" stroke-dasharray="4 2"/>
              <polygon points="372,332 590,332 590,468 372,468" fill="#F2ECE1" stroke="#8B7355" stroke-width="1.2" stroke-dasharray="4 2"/>
              <polygon points="372,332 590,332 590,468 372,468" fill="url(#soil-grey-${uid})" opacity="0.45"/>
              <polygon points="24,438 264,438 256,604 24,604" fill="#E1EAE1" stroke="#BFD0C0" stroke-width="1"/>
              <!-- Grenzsteine (cadastral corner markers) & Land-swap symbol -->
              <circle cx="282" cy="18" r="2.6" fill="#FFFFFF" stroke="#8B7355" stroke-width="1.3"/>
              <circle cx="352" cy="18" r="2.6" fill="#FFFFFF" stroke="#8B7355" stroke-width="1.3"/>
              <circle cx="372" cy="332" r="2.8" fill="#FFFFFF" stroke="#8B7355" stroke-width="1.4"/>
              <circle cx="590" cy="332" r="2.8" fill="#FFFFFF" stroke="#8B7355" stroke-width="1.4"/>
              <circle cx="590" cy="468" r="2.8" fill="#FFFFFF" stroke="#8B7355" stroke-width="1.4"/>
              <circle cx="372" cy="468" r="2.8" fill="#FFFFFF" stroke="#8B7355" stroke-width="1.4"/>
              <g transform="translate(362, 266)">
                <rect x="-11" y="-9" width="22" height="18" rx="4" fill="#FFFFFF" stroke="#8B7355" stroke-width="1.1"/>
                <text x="0" y="4" text-anchor="middle" fill="#8B7355" font-family="${sans}" font-size="11" font-weight="700">⇄</text>
              </g>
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
              ${mapBox(82, 104, 20, 18, 18, { roof: '#F3EFEA', wallS: '#C4CCD8', wallW: '#DCE2EB', stroke: '#4A5568', ridge: [[85, 113], [98, 113], 7] })}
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

            <!-- BALLAST GRAVEL BED (Ground-level below 2.5D buildings; expands from 1 track -> 4 parallel tracks) -->
            <path class="pano-layer pano-layer-track-1-bed" d="M 320 0 C 318 78, 306 126, 306 184 V 426 C 306 492, 294 550, 290 640" stroke="#D5DBE5" stroke-width="20" fill="none"/>
            <path class="pano-layer pano-layer-tracks-multi-bed" d="M 347 0 C 345 78, 333 126, 333 184 V 426 C 333 492, 321 550, 317 640" stroke="#D5DBE5" stroke-width="68" fill="none"/>

            <!-- STAGES 2–6: CORE 2.5D CITY CENTER WEST (Growing town advancing toward the railway) -->
            <g class="pano-layer pano-layer-s2-city-west">
              ${mapExtrude([[28, 38], [110, 38], [110, 146], [82, 146], [82, 70], [28, 70]], 24, { roof: '#F8FAFC', wallS: '#C5CEDC', wallW: '#DEE4EE', stroke: '#5A6577' })}
              ${mapBox(176, 50, 32, 56, 28, { roof: '#F8FAFC', wallS: '#C5CEDC', wallW: '#DEE4EE', stroke: '#5A6577' })}
              ${mapBox(236, 58, 34, 58, 22, { roof: '#FFFFFF', wallS: '#C5CEDC', wallW: '#DEE4EE', stroke: '#5A6577' })}
              ${mapExtrude([[34, 208], [146, 208], [146, 298], [34, 298]], 26, {
                roof: '#FFFFFF', wallS: '#C4CDDC', wallW: '#DCE3EE', stroke: '#5A6577',
                courtyard: [[62, 232], [118, 232], [118, 274], [62, 274]]
              })}
              ${mapTree(178, 156, 6)}${mapTree(182, 432, 6)}${mapTree(236, 154, 6)}
            </g>

            <!-- STAGES 2–6: CORE CITY CENTER EAST (Zone 3: Bewirtschaftung & Erträge) -->
            <g class="pano-layer pano-layer-s2-city-east">
              ${mapExtrude([[392, 34], [472, 34], [472, 162], [392, 162]], 26, {
                roof: '#FFFFFF', wallS: '#C5CEDC', wallW: '#DEE4EE', stroke: '#4A5568',
                courtyard: [[414, 62], [450, 62], [450, 134], [414, 134]]
              })}
              ${mapExtrude([[380, 204], [472, 204], [472, 298], [380, 298]], 32, {
                roof: '#FFFFFF', wallS: '#BFC9DB', wallW: '#DCE3EF', stroke: '#1E293B', sw: 1.25,
                courtyard: [[406, 230], [446, 230], [446, 272], [406, 272]]
              })}
              ${mapTree(526, 276, 6.5)}${mapTree(542, 282, 6)}
            </g>

            <!-- STAGES 3–6: URBAN DENSIFICATION & INFILL (City fills remaining pockets around railway) -->
            <g class="pano-layer pano-layer-s3-city-infill">
              ${mapExtrude([[124, 40], [150, 40], [150, 162], [124, 162]], 26, { roof: '#FFFFFF', wallS: '#C5CEDC', wallW: '#DEE4EE', stroke: '#5A6577' })}
              ${mapExtrude([[174, 212], [202, 212], [202, 300], [174, 300]], 22, { roof: '#F8FAFC', wallS: '#C4CDDC', wallW: '#DCE3EE', stroke: '#5A6577' })}
              ${mapBox(38, 342, 108, 52, 24, { roof: '#FFFFFF', wallS: '#C5CEDC', wallW: '#DEE4EE', stroke: '#5A6577' })}
              ${mapBox(502, 50, 48, 104, 22, { roof: '#F8FAFC', wallS: '#C5CEDC', wallW: '#DEE4EE', stroke: '#5A6577' })}
              ${mapExtrude([[502, 206], [588, 206], [588, 298], [550, 298], [550, 248], [502, 248]], 28, {
                roof: '#F8FAFC', wallS: '#C5CEDC', wallW: '#DEE4EE', stroke: '#4A5568'
              })}
            </g>

            <!-- SINGLE CONTINUOUS PIONEER TRACK (Always visible across Stages 1–6!) -->
            <g class="pano-layer pano-layer-track-1">
              ${mapTrackPath(track1D, { ballastW: 0 })}
            </g>

            <!-- STAGE 1 PIONEER STATION & HISTORIC TRAIN (Locomotive + Tender + Coaches) -->
            <g class="pano-layer pano-layer-s1-train">
              ${mapBox(290, 242, 10, 68, 2, { roof: '#E2E8F0', wallS: '#CBD5E1', wallW: '#E2E8F0', stroke: '#94A3B8', shadow: false })}
              ${mapBox(264, 248, 26, 56, 17, { roof: '#EDF2FB', wallS: '#B6C5E2', wallW: '#D5DFF2', stroke: '#2D327D', sw: 1.3, ridge: [[277, 258], [277, 294], 5] })}
              ${mapBox(301, 232, 10, 22, 9, { roof: '#1E293B', wallS: '#0F172A', wallW: '#334155', stroke: '#151515' })}
              <circle cx="306" cy="237" r="2.6" fill="#0F172A" stroke="#CBD5E1" stroke-width="0.8"/>
              ${mapBox(301, 257, 10, 14, 7, { roof: '#334155', wallS: '#1E293B', wallW: '#475569', stroke: '#151515' })}
              ${mapBox(301, 274, 10, 24, 8, { roof: '#FFFFFF', wallS: '#CBD5E1', wallW: '#E2E8F0', stroke: '#2D327D' })}
              ${mapBox(301, 301, 10, 24, 8, { roof: '#FFFFFF', wallS: '#CBD5E1', wallW: '#E2E8F0', stroke: '#2D327D' })}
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
            <g class="pano-layer pano-layer-workshop">
              ${mapTrackPath(sidingD, { ballastW: 11, sleeperW: 7 })}
              <!-- 3 parallel entry spurs + dark rolling-stock bay doors on workshop halls -->
              <path d="M 158 482 V 508 M 122 482 V 508 M 86 482 V 508" stroke="#475569" stroke-width="2" fill="none"/>
              ${mapBox(68, 456, 36, 52, 16, { roof: '#EDF2FB', wallS: '#B6C5E2', wallW: '#D4DEF0', stroke: '#2D327D', sw: 1.2, ridge: [[72, 482], [100, 482], 5] })}
              ${mapBox(104, 456, 36, 52, 16, { roof: '#EDF2FB', wallS: '#B6C5E2', wallW: '#D4DEF0', stroke: '#2D327D', sw: 1.2, ridge: [[108, 482], [136, 482], 5] })}
              ${mapBox(140, 456, 36, 52, 16, { roof: '#EDF2FB', wallS: '#B6C5E2', wallW: '#D4DEF0', stroke: '#2D327D', sw: 1.2, ridge: [[144, 482], [172, 482], 5] })}
              <rect x="78" y="504" width="16" height="5" rx="1" fill="#1E293B"/>
              <rect x="114" y="504" width="16" height="5" rx="1" fill="#1E293B"/>
              <rect x="150" y="504" width="16" height="5" rx="1" fill="#1E293B"/>
              ${mapBox(152, 518, 42, 28, 15, { roof: '#FFFFFF', wallS: '#BAC8E3', wallW: '#D8E1F2', stroke: '#2D327D', sw: 1.15 })}
              <!-- 2.5D Signaling mast on Stellwerk roof (aligned to +0.28h / -0.56h extrusion & shadow vector) -->
              <line x1="186.2" y1="517.6" x2="193.0" y2="522.0" stroke="#151515" stroke-width="1.3" stroke-linecap="round" opacity="0.16"/>
              <ellipse cx="186.2" cy="517.6" rx="2.6" ry="1.6" fill="#CBD5E1" stroke="#2D327D" stroke-width="0.8"/>
              <line x1="186.2" y1="517.6" x2="191.8" y2="506.4" stroke="#1E293B" stroke-width="1.6" stroke-linecap="round"/>
              <line x1="188.6" y1="509.6" x2="192.6" y2="509.6" stroke="#1E293B" stroke-width="1.05" stroke-linecap="round"/>
              <circle cx="191.8" cy="505.8" r="2.1" fill="#16A34A" stroke="#1E293B" stroke-width="0.75"/>
            </g>

            <!-- MULTIMODAL STATION HUB & VERKEHRSDREHSCHEIBE (Zone 1: Zugang zur Bahn) -->
            <g class="pano-layer">
              <g class="pano-layer pano-layer-s2-station-wings">
                <rect x="208" y="194" width="90" height="206" rx="4" fill="#F1F4F8" stroke="#B6C2D4" stroke-width="0.9"/>
                <rect x="242" y="280" width="138" height="26" fill="#2D327D" opacity="0.16" stroke="#2D327D" stroke-width="1.3" stroke-dasharray="4 2"/>
                <path d="M 244 284 V 302 M 248 284 V 302 M 252 284 V 302 M 370 284 V 302 M 374 284 V 302 M 378 284 V 302" stroke="#2D327D" stroke-width="1"/>
                <path d="M 264 293 H 362" stroke="#2D327D" stroke-width="1.4" stroke-dasharray="5 3"/>
                <!-- Bidirectional pedestrian flow arrows through Personenunterführung -->
                <path d="M 264 293 L 270 289.5 M 264 293 L 270 296.5 M 362 293 L 356 289.5 M 362 293 L 356 296.5" stroke="#2D327D" stroke-width="1.4" stroke-linecap="round" fill="none"/>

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

                ${mapBox(228, 202, 26, 24, 8, { roof: '#FFFFFF', wallS: '#CBD5E1', wallW: '#E2E8F0', stroke: '#4A5568', sw: 1, roofGrid: true })}
                <!-- Permeable green public square & Schwammstadt planting islands on Bahnhofplatz -->
                <rect x="228" y="238" width="28" height="32" rx="4" fill="#DDEADF" stroke="#8EB197" stroke-width="1"/>
                ${mapTree(236, 250, 6)}${mapTree(249, 262, 5.5)}
                <rect x="228" y="390" width="60" height="8" rx="4" fill="#DDEADF" stroke="#8EB197" stroke-width="0.9"/>
                ${mapTree(246, 394, 5)}${mapTree(274, 394, 5)}
              </g>

              <!-- Historic Station Aufnahmegebäude (fades in Stage 3 via pano-layer-s2-station-core) -->
              <g class="pano-layer pano-layer-s2-station-core">
                ${mapBox(264, 248, 26, 56, 17, { roof: '#EDF2FB', wallS: '#B6C5E2', wallW: '#D5DFF2', stroke: '#2D327D', sw: 1.3, ridge: [[277, 258], [277, 294], 5] })}
              </g>

              <g class="pano-layer pano-layer-s2-station-wings">
                ${mapBox(266, 204, 22, 40, 14, { roof: '#FFFFFF', wallS: '#B8C7E3', wallW: '#D9E3F4', stroke: '#2D327D', sw: 1.15, roofGrid: true })}
                ${mapBox(266, 310, 22, 36, 13, { roof: '#FFFFFF', wallS: '#B8C7E3', wallW: '#D9E3F4', stroke: '#2D327D', sw: 1.15, roofGrid: true })}
                <circle cx="283.2" cy="264" r="5" fill="#FFFFFF" stroke="#151515" stroke-width="1.15"/>
                <path d="M 283.2 261 V 264 L 285.2 265.2" stroke="#151515" stroke-width="1" stroke-linecap="round"/>
              </g>
            </g>

            <!-- ZONE 4: BAHNRESERVE (EBG) & FREED DEVELOPMENT PARCEL (RPG) -->
            <g class="pano-layer pano-layer-s2-reserve">
              <rect x="372" y="332" width="44" height="136" fill="url(#soil-hatch-${uid})" stroke="#2D327D" stroke-width="1.35"/>
              <rect x="383" y="346" width="22" height="108" rx="4" fill="#FFFFFF" fill-opacity="0.92"/>
              <text x="394" y="400" text-anchor="middle" transform="rotate(-90 394 400)" fill="#2D327D" font-family="${sans}" font-size="12.2" font-weight="700" letter-spacing="0.06em">${t('BAHNRESERVE', 'RÉSERVE RAIL', 'RISERVA RAIL')}</text>

              <!-- Stage 2: dashed contour of the freeing former freight parcel -->
              <rect class="pano-layer pano-layer-s2-freed-outline" x="424" y="332" width="166" height="136" rx="3" fill="#FEF3C7" fill-opacity="0.35" stroke="#B45309" stroke-width="1.5" stroke-dasharray="5 3"/>

              <g class="pano-layer pano-layer-s3-freed-parcel">
                <rect class="pano-freed-ground-slab" x="424" y="332" width="166" height="136" rx="3" fill="#F4F6F5" stroke="#475569" stroke-width="1.4" stroke-dasharray="5 3"/>
                <!-- Full-length track-side barrier building (Büro / Gewerbe) shielding the entire parcel as Lärmpuffer -->
                ${mapBox(434, 348, 32, 98, 24, { roof: '#EDF2FB', wallS: '#B6C5E2', wallW: '#D5DFF2', stroke: '#2D327D', sw: 1.15 })}
                <!-- Quiet planted green pocket park sheltered directly behind the Lärmpuffer -->
                ${mapTree(486, 374, 6)}${mapTree(486, 406, 6.5)}${mapTree(486, 436, 6)}
                <!-- Lower shielded courtyard block: Wohnen & Freiraum fully behind the Lärmpuffer -->
                ${mapExtrude([[502, 352], [578, 352], [578, 442], [502, 442]], 18, {
                  roof: '#FFFFFF', wallS: '#CBD5E1', wallW: '#E2E8F0', stroke: '#475569', sw: 1,
                  courtyard: [[522, 374], [558, 374], [558, 420], [522, 420]]
                })}
              </g>

              <!-- Stage 5 Use-Mix & Noise-Buffer Visual + Labels on Freed Parcel -->
              <g class="pano-layer pano-layer-s5-parcel-labels">
                <!-- Acoustic wave arcs radiating east across the reserve and stopping at the continuous Lärmpuffer wall -->
                <path d="M 412 390 A 18 18 0 0 1 412 406 M 418 385 A 22 22 0 0 1 418 411 M 424 380 A 26 26 0 0 1 424 416" fill="none" stroke="#EB0000" stroke-width="1.55" stroke-linecap="round" opacity="0.85"/>
                <rect x="424" y="334" width="82" height="16" rx="4" fill="#FFFFFF" fill-opacity="0.94" stroke="#2D327D" stroke-width="0.85"/>
                <text x="465" y="345.5" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="9.5" font-weight="700">${t('Lärmpuffer', 'Tampon bruit', 'Filtro rumore')}</text>
                <rect x="486" y="445" width="104" height="16" rx="4" fill="#FFFFFF" fill-opacity="0.94" stroke="#6E9472" stroke-width="0.85"/>
                <text x="538" y="456.5" text-anchor="middle" fill="#1E293B" font-family="${sans}" font-size="9.5" font-weight="700">${t('Wohnen & Freiraum', 'Logement & parc', 'Abitare & verde')}</text>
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
              ${mapBadge(324, 530, 'layers', t('Grundstücke im Eigentum der Bahn', 'Terrains propriété du rail', 'Terreni di proprietà della ferrovia'), t('Erworben oder getauscht', 'Acquis ou échangés', 'Acquisiti o permutati'), { accent: '#475569', align: 'left' })}
            </g>

            <!-- STAGE 2 BADGES -->
            <g class="pano-layer pano-callouts-s2">
              <!-- Operational rail perimeters showing clearly what belongs to "Für den Bahnbetrieb benötigt" -->
              <rect x="256" y="192" width="114" height="224" rx="6" fill="#2D327D" fill-opacity="0.06" stroke="#2D327D" stroke-width="1.6" stroke-dasharray="5 3"/>
              <rect x="60" y="448" width="142" height="104" rx="6" fill="#2D327D" fill-opacity="0.06" stroke="#2D327D" stroke-width="1.6" stroke-dasharray="5 3"/>
              <!-- Subtle inward urban-growth chevrons toward the station spine -->
              <path d="M 212 184 L 222 184 M 218 180 L 223 184 L 218 188" stroke="#64748B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
              <path d="M 412 184 L 402 184 M 406 180 L 401 184 L 406 188" stroke="#64748B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
              <line x1="137" y1="85" x2="137" y2="134" stroke="#475569" stroke-width="1.4" stroke-dasharray="3 2"/>
              <circle cx="137" cy="134" r="3.2" fill="#475569"/>
              ${mapBadge(14, 62, 'village', t('Die Stadt wächst an die Bahn', 'La ville rejoint la gare', 'La città raggiunge la ferrovia'), t('Zentrale Lagen gewinnen an Bedeutung', 'Les sites centraux gagnent en importance', 'Le posizioni centrali acquistano importanza'), { accent: '#475569', align: 'left' })}
              <line x1="344" y1="139" x2="344" y2="192" stroke="#2D327D" stroke-width="1.5" stroke-dasharray="3 2"/>
              <circle cx="344" cy="192" r="3.4" fill="#2D327D"/>
              ${mapBadge(326, 116, 'train', t('Für den Bahnbetrieb benötigt', 'Surfaces nécessaires au rail', 'Superfici necessarie ai treni'), t('Gleise, Bahnhof und Unterhaltsanlagen', 'Voies, gare et installations d’entretien', 'Binari, stazione e impianti tecnici'), { accent: '#2D327D', align: 'left' })}
              <line x1="394" y1="468" x2="394" y2="553" stroke="#2D327D" stroke-width="1.4" stroke-dasharray="3 2"/>
              <circle cx="394" cy="468" r="3.2" fill="#2D327D"/>
              ${mapBadge(373, 576, 'switch', t('Reserve für Bahnausbauten', 'Réserve pour futurs besoins', 'Riserva per futuri ampliamenti'), t('Freigehalten für künftige Gleise und Technik', 'Gardée libre pour extensions et technique', 'Tenuta libera per nuovi binari e tecnica'), { accent: '#2D327D', align: 'left' })}
              <line x1="498" y1="468" x2="498" y2="492" stroke="#B45309" stroke-width="1.4" stroke-dasharray="3 2"/>
              <circle cx="498" cy="468" r="3.2" fill="#B45309"/>
              ${mapBadge(403, 515, 'layers', t('Nicht mehr benötigte Flächen', 'Surfaces plus nécessaires', 'Superfici non più necessarie'), t('Kein dauerhafter Bahnbedarf mehr', 'Sans besoin ferroviaire durable', 'Nessun fabbisogno ferroviario'), { accent: '#B45309', align: 'left' })}
            </g>

            <!-- STAGE 4 CALLOUTS & CLICKABLE VERKEHRSDREHSCHEIBE BADGES (4 Primary Tasks + 3 Compact Feeders) -->
            <g class="pano-layer pano-callouts-s4">
              <line x1="240" y1="119" x2="277" y2="204" stroke="#2D327D" stroke-width="1.4" stroke-dasharray="3 2"/>
              <circle cx="277" cy="204" r="3.2" fill="#2D327D"/>
              ${mapBadge(14, 96, 'train', t('Zugang zur Bahn', 'Accès au train', 'Accesso alla ferrovia'), t('Bahnhof, Durchgänge und öffentlicher Raum', 'Gare, passages et espace public', 'Stazione, sottopassi e spazio pubblico'), { accent: '#2D327D', align: 'left', zone: 'fn-mobility', nr: '1' })}
              ${mapBadge(204, 182, 'bike', t('Velostation', 'Vélostation', 'Velostazione'), '', { accent: '#475569', align: 'right', zone: 'fn-mobility' })}
              ${mapBadge(204, 258, 'tram', t('Tram', 'Tram', 'Tram'), '', { accent: '#475569', align: 'right', zone: 'fn-mobility' })}
              ${mapBadge(204, 360, 'bus', t('Bushof', 'Gare routière', 'Autostazione'), '', { accent: '#475569', align: 'right', zone: 'fn-mobility' })}
              <line x1="160" y1="551" x2="160" y2="542" stroke="#2D327D" stroke-width="1.4" stroke-dasharray="3 2"/>
              <circle cx="160" cy="542" r="3.2" fill="#2D327D"/>
              ${mapBadge(14, 574, 'layers', t('Betriebliche Gebäude', 'Bâtiments d’exploitation', 'Edifici d’esercizio'), t('Werkstätten, Stellwerke und Technikräume', 'Ateliers, enclenchements et locaux techniques', 'Officine, apparati centrali e tecnica'), { accent: '#2D327D', align: 'left', zone: 'fn-rail', nr: '2' })}
              <line x1="430" y1="187" x2="430" y2="198" stroke="#334155" stroke-width="1.4" stroke-dasharray="3 2"/>
              <circle cx="430" cy="198" r="3.2" fill="#334155"/>
              ${mapBadge(350, 164, 'building', t('Bewirtschaftung und Erträge', 'Gestion et produits', 'Gestione e ricavi'), t('Läden am Bahnhof, Büros und Wohnungen', 'Commerces en gare, bureaux et logements', 'Negozi in stazione, uffici e abitazioni'), { accent: '#334155', align: 'left', zone: 'fn-portfolio', nr: '3' })}
              <path d="M 426 483 V 474 H 394 V 468 M 426 474 H 480 V 468" stroke="#475569" stroke-width="1.4" stroke-dasharray="3 2" fill="none"/>
              <circle cx="394" cy="468" r="3.2" fill="#475569"/>
              <circle cx="480" cy="468" r="3.2" fill="#475569"/>
              ${mapBadge(340, 506, 'switch', t('Entwicklung und Reserve', 'Développement et réserve', 'Sviluppo e riserva'), t('Bahnreserve sichern, Areale mit Gemeinden planen', 'Réserve assurée, aires planifiées avec les communes', 'Riserva garantita, aree pianificate con i Comuni'), { accent: '#475569', align: 'left', zone: 'fn-development', nr: '4' })}
            </g>

            <!-- STAGE 5 CALLOUTS (Clean EBG/RPG Split Line + Side-by-side Badges + 5-Step Rail) -->
            <g class="pano-layer pano-callouts-s5">
              <line class="pano-s5-jurisdiction-line" x1="420" y1="328" x2="420" y2="470" stroke="#EB0000" stroke-width="1.6" stroke-dasharray="4 3"/>
              <line x1="394" y1="454" x2="318" y2="470" stroke="#2D327D" stroke-width="1.6"/>
              <circle cx="394" cy="454" r="3.2" fill="#2D327D"/>
              ${mapBadge(328, 492, 'switch', t('Eisenbahnrecht · Bund/BAV', 'Droit rail · Conféd./OFT', 'Diritto rail · Confed./UFT'), t('Sichert Bahnbedarf & Reserven', 'Garantit besoins & réserves', 'Garantisce fabbisogno & riserve'), { accent: '#2D327D', align: 'right' })}

              <line x1="510" y1="464" x2="510" y2="470" stroke="#334155" stroke-width="1.6"/>
              <circle cx="510" cy="464" r="3.2" fill="#334155"/>
              ${mapBadge(342, 492, 'building', t('Raumplanung · Kanton/Gem.', 'Aménagement · Canton/Com.', 'Pianificazione · Cant./Com.'), t('Regelt Nutzung, Dichte & Grün', 'Règle usages, densité & vert', 'Regola usi, densità & verde'), { accent: '#334155', align: 'left' })}

              <rect x="14" y="532" width="652" height="96" rx="6" fill="#FFFFFF" opacity="0.96" stroke="#CBD5E1" stroke-width="1"/>
              <line x1="${n1x}" y1="${n1y}" x2="${n5x}" y2="${n5y}" stroke="#BDBDBD" stroke-width="2.5"/>
              <!-- Directional flow chevrons between the 5 stepper nodes -->
              <path d="M 140 562 L 146 566 L 140 570 M 266 562 L 272 566 L 266 570 M 392 562 L 398 566 L 392 570 M 518 562 L 524 566 L 518 570" fill="none" stroke="#94A3B8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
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
            <rect x="26" y="24" width="234" height="72" rx="4" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
            <text x="36" y="46" fill="#2D327D" font-family="${sans}" font-size="12" font-weight="700">${t('1998/99 · PARLAMENT', '1998/99 · PARLEMENT', '1998/99 · PARLAMENTO')}</text>
            <text x="36" y="65" fill="#151515" font-family="${sans}" font-size="11" font-weight="700">${t('Spezialgesetzliche SBB AG', 'CFF SA de droit spécial', 'FFS SA di diritto speciale')}</text>
            <text x="36" y="82" fill="#4A5568" font-family="${sans}" font-size="10.5">${t('100 % Bund · Auftrag nach SBBG', '100 % Confédération · LCFF', '100 % Confederazione · LFFS')}</text>

            <!-- Federal Council (Right inside Header Banner) -->
            <rect x="420" y="24" width="234" height="72" rx="4" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
            <text x="430" y="46" fill="#2D327D" font-family="${sans}" font-size="12" font-weight="700">${t('EIGNERSTEUERUNG · BUNDESRAT', 'PILOTAGE · CONSEIL FÉDÉRAL', 'REGIA · CONSIGLIO FEDERALE')}</text>
            <text x="430" y="65" fill="#151515" font-family="${sans}" font-size="11" font-weight="700">${t('Strategische Ziele Bundesrat', 'Objectifs du Conseil fédéral', 'Obiettivi Consiglio federale')}</text>
            <text x="430" y="82" fill="#4A5568" font-family="${sans}" font-size="10.5">${t('Bahnhöfe, Erträge & Ausgleich', 'Gares, produits & compensation', 'Stazioni, ricavi & compensazione')}</text>

            <!-- Compact On-Track Key: Gleise = SBB Infrastruktur -->
            <g transform="translate(333, 382)">
              <rect x="-74" y="-11" width="148" height="22" rx="11" fill="#FFFFFF" fill-opacity="0.95" stroke="#475569" stroke-width="1.2"/>
              <text x="0" y="3.8" text-anchor="middle" fill="#1E293B" font-family="${sans}" font-size="10" font-weight="700">${t('Gleise = SBB Infrastruktur', 'Voies = CFF Infrastructure', 'Binari = FFS Infrastruttura')}</text>
            </g>

            <!-- Anchored Callouts Linking Mandate Directly to On-Site Buildings & Ownership Perimeter -->
            <line x1="184" y1="165" x2="256" y2="216" stroke="#2D327D" stroke-width="1.6"/>
            <circle cx="256" cy="216" r="3.5" fill="#2D327D"/>
            ${mapBadge(14, 142, 'building', t('SBB Immobilien', 'CFF Immobilier', 'FFS Immobili'), t('Eigene Division seit 2009', 'Division propre depuis 2009', 'Divisione propria dal 2009'), { accent: '#2D327D', align: 'left' })}

            <line x1="478" y1="165" x2="444" y2="204" stroke="#2D327D" stroke-width="1.6"/>
            <circle cx="444" cy="204" r="3.5" fill="#2D327D"/>
            ${mapBadge(666, 142, 'train', t('Wirtschaftlicher Auftrag', 'Mandat économique', 'Mandato economico'), t('Alle Erträge verbleiben im Bahnsystem', 'Tous les produits restent dans le rail', 'Tutti i ricavi restano nella ferrovia'), { accent: '#2D327D', align: 'right' })}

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

            <!-- ERFOLGSRECHNUNG label tucked neatly left of mini-map -->
            <text x="20" y="196" fill="#2D327D" font-family="${sans}" font-size="11.5" font-weight="700">${t('ERFOLGSRECHNUNG', 'COMPTE DE RÉSULTAT', 'CONTO ECONOMICO')}</text>
            <text x="20" y="212" fill="#4A5568" font-family="${sans}" font-size="11.5" font-weight="700">${t('Divisionsergebnis', 'Résultat de division', 'Risultato di divisione')}</text>

            <!-- Clean labeled curves from docked mini-map -->
            <path d="M 288 122 C 258 214, 150 226, 114 268" stroke="#2D327D" stroke-width="1.35" stroke-dasharray="4 3" fill="none"/>
            <text x="192" y="246" text-anchor="end" fill="#2D327D" stroke="#FFFFFF" stroke-width="4" paint-order="stroke" stroke-linejoin="round" font-family="${sans}" font-size="10.2" font-weight="700">${t('Mieten &amp; Baurecht', 'Loyers &amp; superficie', 'Affitti &amp; superficie')}</text>
            <path d="M 358 178 C 358 220, 340 232, 340 268" stroke="#64748B" stroke-width="1.35" stroke-dasharray="4 3" fill="none"/>
            <text x="364" y="246" text-anchor="start" fill="#4A5568" stroke="#FFFFFF" stroke-width="4" paint-order="stroke" stroke-linejoin="round" font-family="${sans}" font-size="10.2" font-weight="700">${t('Betrieb &amp; Unterhalt', 'Exploit. &amp; entretien', 'Esercizio &amp; manut.')}</text>
            <circle cx="114" cy="268" r="2.8" fill="#2D327D"/>
            <circle cx="340" cy="268" r="2.8" fill="#64748B"/>
            <rect x="20" y="268" width="188" height="106" fill="#FFFFFF" stroke="#444444" stroke-width="1.5"/>
            <rect x="24" y="274" width="6" height="94" rx="2" fill="#2D327D" opacity="0.85"/>
            <text x="114" y="295" text-anchor="middle" fill="#151515" font-family="${sans}" font-size="15" font-weight="700">${t('Erträge', 'Produits', 'Ricavi')}</text>
            <text x="114" y="318" text-anchor="middle" fill="#334155" font-family="${sans}" font-size="12.2">${t('Mieten (Dritte &amp; intern)', 'Loyers (tiers &amp; internes)', 'Affitti (terzi &amp; interni)')}</text>
            <text x="114" y="336" text-anchor="middle" fill="#334155" font-family="${sans}" font-size="12.2">${t('Baurechtszinsen', 'Rentes de superficie', 'Canoni di superficie')}</text>
            <text x="114" y="354" text-anchor="middle" fill="#334155" font-family="${sans}" font-size="12.2">${t('Weitere Erträge', 'Autres produits', 'Altri ricavi')}</text>

            <circle cx="227" cy="321" r="13" fill="#F6F6F6" stroke="#5A5A5A" stroke-width="1.35"/>
            <text x="227" y="326.5" text-anchor="middle" fill="#151515" font-family="${sans}" font-size="17" font-weight="700">−</text>

            <rect x="246" y="268" width="188" height="106" fill="#FFFFFF" stroke="#444444" stroke-width="1.5"/>
            <rect x="250" y="307" width="6" height="61" rx="2" fill="#64748B" opacity="0.85"/>
            <text x="340" y="295" text-anchor="middle" fill="#151515" font-family="${sans}" font-size="15" font-weight="700">${t('Aufwendungen', 'Charges', 'Oneri')}</text>
            <text x="340" y="318" text-anchor="middle" fill="#334155" font-family="${sans}" font-size="12.2">${t('Betrieb &amp; Unterhalt', 'Exploit. &amp; entretien', 'Esercizio &amp; manut.')}</text>
            <text x="340" y="336" text-anchor="middle" fill="#334155" font-family="${sans}" font-size="12.2">${t('Abschreibungen', 'Amortissements', 'Ammortamenti')}</text>
            <text x="340" y="354" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="12.2" font-weight="700">${t('Finanzierungskosten', 'Coûts de financement', 'Costi di finanziamento')}</text>

            <circle cx="453" cy="321" r="13" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.35"/>
            <text x="453" y="326.5" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="17" font-weight="700">=</text>

            <rect x="472" y="268" width="188" height="106" fill="#F6F6F6" stroke="#2D327D" stroke-width="1.8"/>
            <rect x="476" y="335" width="6" height="33" rx="2" fill="#EB0000"/>
            <text x="566" y="298" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="15" font-weight="700">${t('Divisionsergebnis', 'Résultat de division', 'Risultato di divisione')}</text>
            <text x="566" y="324" text-anchor="middle" fill="#334155" font-family="${sans}" font-size="12.2">${t('Teil Konzernergebnis', 'Partie résultat du groupe', 'Parte risultato del Gruppo')}</text>
            <text x="566" y="345" text-anchor="middle" fill="#151515" font-family="${sans}" font-size="12.2" font-weight="700">${t('Stabilität &amp; Schuldenabbau', 'Stabilité &amp; désendettement', 'Stabilità &amp; riduzione debito')}</text>

            <!-- Flow arrows: Divisionsergebnis -> System outputs & Investment feedback loop -> Aufwendungen -->
            <path d="M 560 374 V 424 M 556 419 L 560 425 L 564 419" stroke="#2D327D" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M 560 398 H 340 V 424 M 336 419 L 340 425 L 344 419" stroke="#2D327D" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M 120 428 V 398 H 294 V 376 M 290 381 L 294 375 L 298 381" stroke="#64748B" stroke-width="1.4" stroke-dasharray="3 2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>

            <line x1="20" y1="394" x2="660" y2="394" stroke="#DCDCDC" stroke-width="1.2" stroke-dasharray="5 3"/>
            <text x="20" y="416" fill="#4A5568" font-family="${sans}" font-size="11.6" font-weight="700">${t('INVESTITIONEN &amp; BEITRÄGE · EIGENE REGELN', 'INVESTISSEMENTS &amp; CONTRIBUTIONS · RÈGLES PROPRES', 'INVESTIMENTI &amp; CONTRIBUTI · REGOLE PROPRIE')}</text>

            <rect x="20" y="428" width="200" height="86" fill="#FFFFFF" stroke="#2D327D" stroke-width="1.4" stroke-dasharray="4 3"/>
            <text x="120" y="458" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="13.5" font-weight="700">${t('Investitionen Portfolio', 'Investissements portefeuille', 'Investimenti portafoglio')}</text>
            <text x="120" y="484" text-anchor="middle" fill="#334155" font-family="${sans}" font-size="11.8">${t('Separat geplant &amp; finanziert', 'Planifiés &amp; financés à part', 'Pianificati &amp; finanziati a parte')}</text>

            <rect x="240" y="428" width="200" height="86" fill="#FFFFFF" stroke="#5A5A5A" stroke-width="1.4" stroke-dasharray="4 3"/>
            <text x="340" y="458" text-anchor="middle" fill="#151515" font-family="${sans}" font-size="13.5" font-weight="700">${t('Beitrag Bahninfrastruktur', 'Contribution Infrastructure', 'Contributo Infrastruttura')}</text>
            <text x="340" y="484" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="11.8" font-weight="700">${t('Gemäss Eignerzielen Bundesrat', 'Selon objectifs Conseil fédéral', 'Secondo obiettivi Consiglio fed.')}</text>

            <rect x="460" y="428" width="200" height="86" fill="#FFFFFF" stroke="#5A5A5A" stroke-width="1.4" stroke-dasharray="4 3"/>
            <text x="560" y="458" text-anchor="middle" fill="#151515" font-family="${sans}" font-size="13.5" font-weight="700">${t('PK-bezogene Beiträge', 'Contributions liées à la CP', 'Contributi legati alla CP')}</text>
            <text x="560" y="484" text-anchor="middle" fill="#4A5568" font-family="${sans}" font-size="11.8">${t('Zeitlich definierte Pflichten', 'Engagements définis', 'Impegni definiti nel tempo')}</text>

            <!-- Split Visual Firewall Bar: Bund/BIF || SBB Immobilien -->
            <rect x="20" y="534" width="276" height="64" rx="4" fill="#F8FAFC" stroke="#475569" stroke-width="1.3"/>
            <text x="158" y="558" text-anchor="middle" fill="#1E293B" font-family="${sans}" font-size="11.8" font-weight="700">${t('Bund / BIF → Schienennetz', 'Confédération / FIF → Réseau', 'Confederazione / FIF → Rete')}</text>
            <text x="158" y="579" text-anchor="middle" fill="#475569" font-family="${sans}" font-size="10.8">${t('Öffentliche Mittel · SBB Infrastruktur', 'Fonds publics · CFF Infrastructure', 'Fondi pubblici · FFS Infrastruttura')}</text>

            <line x1="336" y1="530" x2="336" y2="602" stroke="#EB0000" stroke-width="2.2"/>
            <line x1="344" y1="530" x2="344" y2="602" stroke="#EB0000" stroke-width="2.2"/>
            <rect x="302" y="553" width="76" height="22" rx="11" fill="#EB0000"/>
            <text x="340" y="567.5" text-anchor="middle" fill="#FFFFFF" font-family="${sans}" font-size="9.5" font-weight="700">${t('TRENNUNG', 'SÉPARÉ', 'SEPARATI')}</text>

            <rect x="384" y="534" width="276" height="64" rx="4" fill="#FFFFFF" stroke="#2D327D" stroke-width="1.4"/>
            <text x="522" y="558" text-anchor="middle" fill="#2D327D" font-family="${sans}" font-size="11.8" font-weight="700">${t('Eigene Erträge → SBB Immobilien', 'Produits propres → CFF Immobilier', 'Ricavi propri → FFS Immobili')}</text>
            <text x="522" y="579" text-anchor="middle" fill="#334155" font-family="${sans}" font-size="10.8">${t('Verzinsliche Konzernfinanzierung', 'Financement du groupe rémunéré', 'Finanziamento di Gruppo remunerato')}</text>
          </g>

        </svg>`;
    }
    default:
      return '';
  }
}

function escapeAttr(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
