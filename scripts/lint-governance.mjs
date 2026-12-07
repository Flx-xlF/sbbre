import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = path.resolve('src/data');
const DIST_DIR = path.resolve('dist');
const LANGUAGES = ['de', 'fr', 'it'];
const IS_STRICT = process.argv.includes('--strict');
const IS_POST_BUILD = process.argv.includes('--post-build');

const sources = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'sources.json'), 'utf8'));
const terminology = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'terminology.json'), 'utf8'));
const internalGovPath = path.join(DATA_DIR, 'internal-governance.json');
const internalGov = fs.existsSync(internalGovPath)
  ? JSON.parse(fs.readFileSync(internalGovPath, 'utf8'))
  : null;

let errors = 0;
let warnings = 0;

function fail(msg) {
  console.error(`❌ [FAIL] ${msg}`);
  errors++;
}

function warnOrFail(msg) {
  if (IS_STRICT) {
    fail(msg);
  } else {
    console.warn(`⚠️  [WARN] ${msg}`);
    warnings++;
  }
}

function countWords(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

// 1. Validate Glossary (>= 8 terms, DE/FR/IT present)
const termKeys = Object.keys(terminology);
if (termKeys.length < 8) {
  fail(`Expected at least 8 glossary terms, found ${termKeys.length}`);
}
for (const [tk, tobj] of Object.entries(terminology)) {
  for (const l of LANGUAGES) {
    if (!tobj[l]?.term || !tobj[l]?.definition) {
      fail(`Glossary term ${tk} missing ${l} term or definition`);
    }
  }
}

// 2. Validate Sources (valid categories)
const validCategories = new Set([
  'Recht',
  'Eignerziele',
  'Finanzberichterstattung',
  'Aufsicht und Prüfung',
  'Planung und Bewilligung',
  'Geschichte',
  'Fachgrundlagen von SBB Immobilien'
]);
for (const [sid, s] of Object.entries(sources)) {
  if (!validCategories.has(s.category)) {
    fail(`Source ${sid} has invalid category: ${s.category}`);
  }
}

// 3. Prohibited internal, cliché-echo, universal-claim, volatile & risky patterns in external content
const prohibitedPatterns = [
  /Schicht A/i,
  /Schicht B/i,
  /Schicht C/i,
  /GEO-Direktantwort/i,
  /GEO-Basis/i,
  /Brandmauer/i,
  /Fact-Token/i,
  /Faktenbaustein in Prüfung/i,
  /Stufe 1:/i,
  /Stufe 2:/i,
  /Stufe 4:/i,
  /Stufe 5:/i,
  /Stufe 6:/i,
  /Magnolia/i,
  /eCH-0059/i,
  /WCAG 2\.1/i,
  /Luxussegment-Spekulation/i,
  /Vorreiterrolle/i,
  /Direktzugang/i,
  /Direktzugänge/i,
  /gesetzlich vereinbarter Ausgleichsbeitrag/i,
  /streng zweckgebundene Einnahmen/i,
  /gewöhnliches Immobilienunternehmen/i,
  /Verdrängen Läden/i,
  /Bestimmt die SBB allein/i,
  /Entscheidet die SBB allein/i,
  /nur teure Wohnungen/i,
  /immer teuer/i,
  /Staatsland/i,
  /privaten? Profit/i,
  /Stand in Fachfreigabe/i,
  /en cours de validation/i,
  /in corso di approvazione/i,
  /Geprüfte Kennzahl/i,
  /finanziert den (Gebäude|anspruchsvollen )?unterhalt/i,
  /financent l[’']entretien/i,
  /finanziano la manutenzione/i,
  /Erträge für (den )?Unterhalt/i,
  /Steuerentlastung/i,
  /entlasten .{0,30}Steuerzahlende/i,
  /12['’]000 Wohnungen/i,
  /Jahr 2037/i,
  /CHF\s*150\s*Mio/i,
  /CHF\s*150\s*mio/i,
  /2024[–-]2027/,
  /umsatzabhängig/i,
  // v7.1 / v7.2 Cliché-echo & concession bans
  /Monopol/i,
  /monopole/i,
  /monopolio/i,
  /Renditemaximierung/i,
  /maximisation du rendement/i,
  /massimizzazione del rendimento/i,
  /hochpreisige[n]? Angebote/i,
  /offres ponctuelles chères/i,
  /singole offerte (costose|care)/i,
  /unentgeltlich/i,
  /gratuitement/i,
  /gratuitamente/i,
  /Sonderstatus/i,
  /statut spécial/i,
  /statuto speciale/i,
  /alleinige[r]? Gründungszweck/i,
  /unique but de création/i,
  /unico scopo fondativo/i,
  /private, unabhängige Entwicklerin/i,
  /promoteur immobilier indépendant/i,
  /promotore immobiliare indipendente/i,
  /für Immobilien(projekte)? freizumachen/i,
  /libérer .{0,30}pour (l[’']immobilier|des projets immobiliers)/i,
  /liberare .{0,30}per (l[’']immobiliare|progetti immobiliari)/i,
  /Déplacer nuisances ou risques/i,
  /Steuert NICHT/i,
  /NE pilote PAS/i,
  /NON gestisce/i,
  /Ertragskuchen/i,
  /gâteau (annuel )?des produits/i,
  /torta (annuale )?dei ricavi/i,
  /frei verfügbarer Gewinn/i,
  /bénéfice librement disponible/i,
  /utile liberamente disponibile/i,
  /Abgrenzung zu Steuergeldern/i,
  // Universal acquisition claims (A1)
  /sämtliche Parzellen/i,
  /nie unentgeltlich/i,
  /keine Parzelle/i,
  /toutes les parcelles/i,
  /aucune parcelle/i,
  /tutte le particelle/i,
  /nessuna particella/i,
  /\bCasual Story\b/i,
  // v16 Cliché-echo & defensive framing bans
  /höchste[n]? Rendite/i,
  /höchstmögliche[n]? Rendite/i,
  /rendement maximal/i,
  /massimo rendimento/i,
  /Rechtmässig erworbener Boden/i,
  /Politisch diskutiert/i
];

function walkStrings(node, nodePath, fn) {
  if (Array.isArray(node)) {
    node.forEach((v, idx) => walkStrings(v, `${nodePath}[${idx}]`, fn));
  } else if (node && typeof node === 'object') {
    for (const k of Object.keys(node)) {
      walkStrings(node[k], nodePath ? `${nodePath}.${k}` : k, fn);
    }
  } else if (typeof node === 'string') {
    fn(node, nodePath);
  }
}

// Check terminology.json & sources.json for prohibited patterns, scharfes S, and spaced dashes
for (const [label, obj] of [['terminology.json', terminology], ['sources.json', sources]]) {
  const txt = JSON.stringify(obj);
  for (const rx of prohibitedPatterns) {
    if (rx.test(txt)) {
      fail(`[${label}] Prohibited pattern found: ${rx}`);
    }
  }
  if (/\u00df/.test(txt)) {
    fail(`[${label}] Disallowed scharfes S found (use 'ss' in de-CH)`);
  }
  walkStrings(obj, label, (str, p) => {
    if (/\s[–—]\s/.test(str)) {
      fail(`[${label}] Spaced Gedankenstrich (' – ' / ' — ') found at ${p}: "${str.slice(0, 90)}"`);
    }
  });
}

const langDataMap = {};
for (const lang of LANGUAGES) {
  const filePath = path.join(DATA_DIR, `modules-${lang}.json`);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  langDataMap[lang] = data;

  if (!Array.isArray(data.modules) || data.modules.length !== 8) {
    fail(`[${lang}] Expected exactly 8 modules, found ${data.modules?.length}`);
    continue;
  }

  if (data.audit) fail(`[${lang}] Dead top-level 'audit' block must stay removed`);
  if (data.prologue || data.historyDeepDive) fail(`[${lang}] Dead 'prologue'/'historyDeepDive' blocks must stay removed`);
  if (data.casualStory?.finale) fail(`[${lang}] Dead 'casualStory.finale' block must stay removed`);

  const fullFileText = JSON.stringify(data);
  for (const rx of prohibitedPatterns) {
    if (rx.test(fullFileText)) {
      fail(`[${lang}] Prohibited pattern found in external JSON: ${rx}`);
    }
  }
  if (lang === 'de') {
    const sbbHyphenMatch = fullFileText.match(/\bSBB-[A-Za-zÄÖÜäöü]+/g);
    if (sbbHyphenMatch) {
      fail(`[de] Disallowed SBB- hyphenated compound found: ${[...new Set(sbbHyphenMatch)].join(', ')}`);
    }
    if (/\u00df/.test(fullFileText)) {
      fail(`[de] Disallowed scharfes S found in external JSON (use 'ss' in de-CH)`);
    }
  }

  // Enforce zero spaced Gedankenstriche (' – ' / ' — ') across external JSON
  walkStrings(data, '', (node, nodePath) => {
    if (/\s[–—]\s/.test(node)) {
      fail(`[${lang}] Spaced Gedankenstrich (' – ') found at ${nodePath}: "${node.slice(0, 90)}"`);
    }
  });

  // Duplicate sentence check (> 12 words identical in same language JSON -> warn)
  const seenSentences = new Map();
  walkStrings(data, '', (str, nodePath) => {
    if (/^(ui\.|modules\[\d+\]\.(slug|icon|id|number|instrumentId|relatedFaqIds|sourceIds|glossaryKeys|dependsOn|impacts)|.*href$|.*anchor$)/.test(nodePath)) {
      return;
    }
    const parts = str.split(/(?<=[.!?])\s+/);
    for (const part of parts) {
      const norm = part.trim().replace(/\s+/g, ' ');
      if (countWords(norm) > 12) {
        const key = norm.toLowerCase();
        if (seenSentences.has(key)) {
          console.warn(`⚠️  [DUP/${lang}] >12-word duplicate sentence in ${nodePath} & ${seenSentences.get(key)}: "${norm.slice(0, 90)}..."`);
        } else {
          seenSentences.set(key, nodePath);
        }
      }
    }
  });

  const moduleQuestionSet = new Set();
  for (const mod of data.modules) {
    const wc = countWords(mod.kurzantwort || '');
    if (wc < 45 || wc > 105) {
      fail(`[${lang}/${mod.id}] Kurzantwort word count is ${wc} (target 60–100 words)`);
    }

    if (!mod.h1.trim().endsWith('?')) {
      fail(`[${lang}/${mod.id}] H1 must be a question ending with '?': "${mod.h1}"`);
    }
    moduleQuestionSet.add(mod.h1.trim().toLowerCase());

    const hasSections = Array.isArray(mod.sections) && mod.sections.length >= 2;
    const hasParas = Array.isArray(mod.soFunktioniertEs?.paragraphs) && mod.soFunktioniertEs.paragraphs.length >= 2;
    if (!hasSections && !hasParas) {
      fail(`[${lang}/${mod.id}] Expected >= 2 sections or >= 2 paragraphs in soFunktioniertEs`);
    }

    const bwc = countWords(mod.bridgeSummary || '');
    if (bwc < 6 || bwc > 24) fail(`[${lang}/${mod.id}] bridgeSummary word count is ${bwc} (expected 6-24 words)`);
    if ('transitionToNext' in mod) fail(`[${lang}/${mod.id}] Dead 'transitionToNext' must stay removed`);
    if ('shortDesc' in mod) fail(`[${lang}/${mod.id}] Dead 'shortDesc' must stay removed`);
    if (mod.id === 'M08' && mod.timelinePhases) fail(`[${lang}/M08] Dead 'timelinePhases' must stay removed`);
    if (mod.id === 'M08' && mod.factBox) fail(`[${lang}/M08] Dead 'factBox' must stay removed`);

    if (!mod.haeufigeFrage?.question || !mod.haeufigeFrage?.einordnung) {
      fail(`[${lang}/${mod.id}] Incomplete haeufigeFrage (missing question or einordnung)`);
    } else {
      if (!mod.haeufigeFrage.question.trim().endsWith('?')) {
        fail(`[${lang}/${mod.id}] haeufigeFrage.question must end with '?': "${mod.haeufigeFrage.question}"`);
      }
      moduleQuestionSet.add(mod.haeufigeFrage.question.trim().toLowerCase());
      const val = (mod.haeufigeFrage.einordnung || '').trim();
      if (/^(Nein|Non|No)\./.test(val)) {
        fail(`[${lang}/${mod.id}] haeufigeFrage.einordnung must not start with a flat denial ('Nein./Non./No.')`);
      }
    }

    if (!Array.isArray(mod.sourceIds) || mod.sourceIds.length < 2 || mod.sourceIds.length > 5) {
      fail(`[${lang}/${mod.id}] Expected 2–5 sources, found ${mod.sourceIds?.length}`);
    } else {
      for (const sid of mod.sourceIds) {
        if (!sources[sid]) fail(`[${lang}/${mod.id}] Unknown sourceId: ${sid}`);
      }
    }

    if (mod.id === 'M02' && mod.instrumentId !== 'inst1-station') {
      fail(`[${lang}/${mod.id}] Expected inst1-station`);
    }
    if (mod.id === 'M03' && mod.instrumentId !== 'inst2-process') {
      fail(`[${lang}/${mod.id}] Expected inst2-process`);
    }
  }

  // Validate faqHub (mandatory for all languages)
  const hub = data.faqHub;
  if (!hub || !Array.isArray(hub.items) || !hub.items.length) {
    fail(`[${lang}] Missing faqHub.items`);
  } else {
    if (hub.items.length !== 12) {
      fail(`[${lang}] Expected 12 faqHub items, found ${hub.items.length}`);
    }
    const seenIds = new Set();
    const seenAnchors = new Set();
    for (const item of hub.items) {
      if (!item.id || !item.anchor || !item.question || !item.directAnswer || !item.deepening) {
        fail(`[${lang}] Incomplete faqHub item: ${JSON.stringify(item)}`);
        continue;
      }
      if (seenIds.has(item.id)) fail(`[${lang}] Duplicate faqHub id: ${item.id}`);
      if (seenAnchors.has(item.anchor)) fail(`[${lang}] Duplicate faqHub anchor: ${item.anchor}`);
      seenIds.add(item.id);
      seenAnchors.add(item.anchor);

      if (!item.question.trim().endsWith('?')) {
        fail(`[${lang}/${item.id}] faqHub question must end with '?': "${item.question}"`);
      }
      if (moduleQuestionSet.has(item.question.trim().toLowerCase())) {
        fail(`[${lang}/${item.id}] faqHub question duplicates a module question: "${item.question}"`);
      }
      if (/^(Nein|Non|No)\./.test(item.directAnswer.trim())) {
        fail(`[${lang}/${item.id}] directAnswer must start with a positive explanatory sentence, not 'Nein./Non./No.'`);
      }
      const dwc = countWords(item.directAnswer);
      if (dwc < 15 || dwc > 58) {
        fail(`[${lang}/${item.id}] directAnswer word count is ${dwc} (expected 15–58 words)`);
      }
      const deepWc = countWords(item.deepening);
      if (deepWc < 25 || deepWc > 70) {
        fail(`[${lang}/${item.id}] deepening word count is ${deepWc} (expected 25–70 words)`);
      }
      if (!data.modules.some(m => m.id === item.moduleId)) {
        fail(`[${lang}/${item.id}] Unknown moduleId: ${item.moduleId}`);
      }
      if (!Array.isArray(item.sourceIds) || !item.sourceIds.length) {
        fail(`[${lang}/${item.id}] Missing sourceIds`);
      } else {
        for (const sid of item.sourceIds) {
          if (!sources[sid]) fail(`[${lang}/${item.id}] Unknown sourceId: ${sid}`);
        }
      }
    }

    const cs = data.casualStory || {};
    const iconFiles = new Set(fs.readdirSync(path.resolve('src/assets/icons')).map(f => f.replace(/\.svg$/, '')));
    for (const mod of data.modules) {
      if (mod.icon && !iconFiles.has(mod.icon)) {
        fail(`[${lang}/${mod.id}] Unknown icon "${mod.icon}" (not found in src/assets/icons/)`);
      }
    }
    for (const fn of (cs.step2?.functions || [])) {
      if (fn.icon && !iconFiles.has(fn.icon)) {
        fail(`[${lang}] casualStory.step2.functions[${fn.id}] unknown icon "${fn.icon}"`);
      }
    }
    const linkedDeepDives = new Set();
    for (const stageKey of ['herkunft', 'wertwandel', 'entwicklung', 'step2', 'step3', 'step4']) {
      const stage = cs[stageKey];
      if (!stage) continue;
      if (Array.isArray(stage.questionsAnswered) && stage.questionsAnswered.length) {
        fail(`[${lang}] casualStory.${stageKey}.questionsAnswered must be empty/removed`);
      }
      for (const fid of (stage.faqRefs || [])) {
        if (!seenIds.has(fid)) fail(`[${lang}] casualStory.${stageKey}.faqRefs references unknown id: ${fid}`);
      }
      for (const dd of (stage.deepDives || [])) {
        if ('preview' in dd) fail(`[${lang}] Dead 'deepDives[].preview' must stay removed in ${stageKey}`);
        if (dd.id) linkedDeepDives.add(dd.id);
      }
    }
    for (let idx = 0; idx < data.modules.length; idx++) {
      const mod = data.modules[idx];
      const expectedNr = String(idx + 1).padStart(2, '0');
      if (mod.number !== expectedNr) {
        fail(`[${lang}] Module ${mod.id} has number "${mod.number}", expected sequential "${expectedNr}"`);
      }
      if (!linkedDeepDives.has(mod.id)) {
        fail(`[${lang}] Module ${mod.id} is not linked via any casualStory.*.deepDives`);
      }
    }

    // Reject dead/legacy duplicate blocks so they cannot creep back
    if (data.entry) fail(`[${lang}] Dead top-level 'entry' block must stay removed`);
    if (data.prologue?.states) fail(`[${lang}] Dead 'prologue.states' block must stay removed`);
    if (data.prologue?.cards) fail(`[${lang}] Redundant 'prologue.cards' block must stay removed`);
    if ('epistemicNotes' in (data.prologue || {})) fail(`[${lang}] Redundant 'prologue.epistemicNotes' must stay removed`);
    if ('badge' in (data.prologue || {})) fail(`[${lang}] Dead 'prologue.badge' must stay removed`);
    if ('h1' in (data.prologue || {})) fail(`[${lang}] Dead 'prologue.h1' must stay removed`);
    if ('lead' in (data.historyDeepDive || {})) fail(`[${lang}] Dead 'historyDeepDive.lead' must stay removed`);
    if ('badge' in (cs.entry || {})) fail(`[${lang}] Dead 'casualStory.entry.badge' must stay removed`);
    if ('arcTitle' in (cs.entry || {})) fail(`[${lang}] Dead 'casualStory.entry.arcTitle' must stay removed`);
    if (cs.step1) fail(`[${lang}] Dead 'casualStory.step1' block must stay removed`);
    if (cs.control) fail(`[${lang}] Dead 'casualStory.control' block must stay removed`);
    if (cs.step3?.housingDefinition) fail(`[${lang}] Redundant 'casualStory.step3.housingDefinition' box must stay removed`);
    if ('decisionPathNote' in (cs.step3 || {})) fail(`[${lang}] Dead 'casualStory.step3.decisionPathNote' must stay removed`);
    if (Array.isArray(cs.step4?.clarifications) && cs.step4.clarifications.length) fail(`[${lang}] Redundant 'casualStory.step4.clarifications' must stay removed`);
    if ('clarifications' in (cs.step4 || {})) fail(`[${lang}] Dead 'casualStory.step4.clarifications' key must stay removed`);
    if ('clarificationsTitle' in (cs.step4 || {})) fail(`[${lang}] Dead 'casualStory.step4.clarificationsTitle' must stay removed`);
    if ('criteriaSubnote' in (cs.step4 || {})) fail(`[${lang}] Dead 'casualStory.step4.criteriaSubnote' must stay removed`);
    if (cs.finale?.moreLinks) fail(`[${lang}] Dead 'casualStory.finale.moreLinks' must stay removed`);

    for (const mod of data.modules) {
      for (const fid of (mod.relatedFaqIds || [])) {
        if (!seenIds.has(fid)) fail(`[${lang}/${mod.id}] relatedFaqIds references unknown id: ${fid}`);
      }
    }
  }
}

// 4. Cross-language Parity Check (DE vs FR/IT)
const de = langDataMap.de;
if (de) {
  const deFaqIds = (de.faqHub?.items || []).map(x => x.id).join(',');
  const deUiKeys = Object.keys(de.ui || {}).sort().join(',');
  for (const lang of ['fr', 'it']) {
    const other = langDataMap[lang];
    if (!other) continue;
    const otherFaqIds = (other.faqHub?.items || []).map(x => x.id).join(',');
    if (deFaqIds !== otherFaqIds) {
      warnOrFail(`[parity/${lang}] faqHub.items IDs mismatch vs de`);
    }
    const otherUiKeys = Object.keys(other.ui || {}).sort().join(',');
    if (deUiKeys !== otherUiKeys) {
      warnOrFail(`[parity/${lang}] ui keys mismatch vs de`);
    }
    for (const modDe of de.modules) {
      const modO = other.modules.find(m => m.id === modDe.id);
      if (!modO) {
        warnOrFail(`[parity/${lang}] Missing module ${modDe.id}`);
        continue;
      }
      if ((modDe.sections?.length || 0) !== (modO.sections?.length || 0)) {
        warnOrFail(`[parity/${lang}/${modDe.id}] sections count (${modO.sections?.length || 0}) != de (${modDe.sections?.length || 0})`);
      }
      if ((modDe.sourceIds || []).join(',') !== (modO.sourceIds || []).join(',')) {
        warnOrFail(`[parity/${lang}/${modDe.id}] sourceIds mismatch vs de`);
      }
      if ((modDe.relatedFaqIds || []).join(',') !== (modO.relatedFaqIds || []).join(',')) {
        warnOrFail(`[parity/${lang}/${modDe.id}] relatedFaqIds mismatch vs de`);
      }
    }
  }
}

if (internalGov) {
  if (!Array.isArray(internalGov.modules) || internalGov.modules.length !== 8) {
    fail('internal-governance.json must cover all 8 modules');
  } else if (IS_STRICT) {
    for (const gm of internalGov.modules) {
      for (const l of LANGUAGES) {
        if ((gm.translationStatus?.[l] || '').includes('Ausstehend')) {
          fail(`[strict] internal-governance.json ${gm.moduleId} translationStatus.${l} is still pending`);
        }
      }
    }
  }
}

// 5. Post-Build Scan of dist/**/*.html & dist/llms.txt (closes A5 blind spots)
function collectDistFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectDistFiles(full, out);
    else if (entry.name.endsWith('.html') || entry.name === 'llms.txt' || entry.name === 'llms-full.txt') out.push(full);
  }
  return out;
}

function extractScannableText(html) {
  const chunks = [];
  // Extract JSON-LD verbatim
  html.replace(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi, (_, jsonText) => {
    chunks.push(jsonText);
    return '';
  });
  // Extract meta description / aria-label / title attributes
  html.replace(/\b(?:content|aria-label|title|alt)="([^"]*)"/gi, (_, attrVal) => {
    chunks.push(attrVal);
    return '';
  });
  // Strip <style>, <script>, HTML comments, and HTML/SVG tags to scan rendered text + SVG <text>
  const stripped = html
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
  chunks.push(stripped);
  return chunks.join('\n');
}

if (IS_POST_BUILD) {
  if (!fs.existsSync(DIST_DIR)) {
    fail('--post-build specified, but dist/ does not exist');
  } else {
    const files = collectDistFiles(DIST_DIR);
    if (!files.length) fail('--post-build found no HTML or llms.txt files in dist/');
    for (const f of files) {
      const rel = path.relative(DIST_DIR, f);
      const raw = fs.readFileSync(f, 'utf8');
      const scanText = f.endsWith('.html') ? extractScannableText(raw) : raw;
      for (const rx of prohibitedPatterns) {
        if (rx.test(scanText)) {
          fail(`[post-build:${rel}] Prohibited pattern found in built output: ${rx}`);
        }
      }
      if (/\u00df/.test(scanText)) {
        fail(`[post-build:${rel}] Disallowed scharfes S found in built output (use 'ss' in de-CH)`);
      }
      const dashLines = scanText.split('\n').filter(l => /\s[–—]\s/.test(l));
      for (const dl of dashLines) {
        fail(`[post-build:${rel}] Spaced Gedankenstrich (' – ' / ' — ') found: "${dl.trim().slice(0, 100)}"`);
      }
      if (f.endsWith('.html')) {
        // 1. Verify unique id attributes and that all internal href="#..." anchors resolve on the same page
        const ids = new Set();
        raw.replace(/\bid="([^"]+)"/g, (_, idVal) => {
          if (ids.has(idVal)) {
            fail(`[post-build:${rel}] Duplicate id="${idVal}" found on page`);
          }
          ids.add(idVal);
          return '';
        });
        raw.replace(/href="#([^"]+)"/g, (_, targetId) => {
          if (!ids.has(targetId)) {
            fail(`[post-build:${rel}] Broken internal anchor href="#${targetId}" (no id="${targetId}" on page)`);
          }
          return '';
        });

        // 1b. Verify no literal 'undefined' or 'null' leaked into title, meta tags, or JSON-LD strings
        const titleM = raw.match(/<title>([\s\S]*?)<\/title>/i);
        if (titleM && /\b(undefined|null)\b/i.test(titleM[1])) {
          fail(`[post-build:${rel}] Literal undefined/null in <title>: "${titleM[1].trim()}"`);
        }
        raw.replace(/<meta\b[^>]*\bcontent="([^"]*)"[^>]*>/gi, (_, contentVal) => {
          if (/\b(undefined|null)\b/i.test(contentVal)) {
            fail(`[post-build:${rel}] Literal undefined/null in <meta content="...">: "${contentVal.slice(0, 80)}"`);
          }
          return '';
        });
        raw.replace(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi, (_, jsonRaw) => {
          try {
            const parsed = JSON.parse(jsonRaw);
            walkStrings(parsed, 'jsonld', (val, np) => {
              if (/\b(undefined|null)\b/i.test(val)) {
                fail(`[post-build:${rel}] Literal undefined/null in JSON-LD (${np}): "${val.slice(0, 80)}"`);
              }
            });
          } catch (err) {
            fail(`[post-build:${rel}] Invalid JSON-LD block: ${err.message}`);
          }
          return '';
        });

        // 1c. Verify no skipped heading levels inside <main> (e.g. h1 -> h3 or h2 -> h4)
        const mainM = raw.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
        if (mainM) {
          let prevLvl = 0;
          mainM[1].replace(/<h([1-6])\b/gi, (_, lvlStr) => {
            const lvl = Number(lvlStr);
            if (prevLvl > 0 && lvl > prevLvl + 1) {
              fail(`[post-build:${rel}] Skipped heading level inside <main>: <h${prevLvl}> followed by <h${lvl}>`);
            }
            prevLvl = lvl;
            return '';
          });
        }

        // 2. Flag untransformed centered SVG <text> overflowing >95% of SVG viewBox width
        raw.replace(/<svg\b[^>]*viewBox="0 0 (\d+(?:\.\d+)?) \d+(?:\.\d+)?"[^>]*>([\s\S]*?)<\/svg>/gi, (_, vbWStr, svgBody) => {
          const vbW = parseFloat(vbWStr);
          const cleanBody = svgBody.replace(/<g\b[^>]*transform="translate\([^"]*\)[^"]*"[^>]*>[\s\S]*?<\/g>/g, '');
          cleanBody.replace(/<text\b([^>]*)>([\s\S]*?)<\/text>/gi, (__, attrs, txt) => {
            if (!/text-anchor="middle"/.test(attrs)) return '';
            const fsMatch = attrs.match(/font-size="([\d.]+)"/);
            const fontSize = fsMatch ? parseFloat(fsMatch[1]) : 11;
            const decoded = txt.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
            const estW = decoded.length * fontSize * 0.56;
            if (estW > vbW * 0.95) {
              fail(`[post-build:${rel}] SVG centered text overflows 95% of viewBox width (${Math.round(estW)}px > ${Math.round(vbW * 0.95)}px): "${decoded.slice(0, 80)}"`);
            }
            return '';
          });
          return '';
        });
        // 3. Verify og:image & twitter:card on every language page
        if (/^(de|fr|it)\//.test(rel)) {
          if (!/property="og:image"/.test(raw) || !/name="twitter:card"/.test(raw)) {
            fail(`[post-build:${rel}] Missing og:image or twitter:card`);
          }
        }
        // 4. Overview page AI-SEO & brevity guards (single SVG, byte size <= 300 KB, #fragen <= 240 KB, zero module kurzantwort duplication)
        const ovMatch = rel.match(/^(de|fr|it)\/index\.html$/);
        if (ovMatch) {
          const ovLang = ovMatch[1];
          const bytes = Buffer.byteLength(raw, 'utf8');
          if (bytes > 300 * 1024) fail(`[post-build:${rel}] Overview HTML exceeds 300 KB (${(bytes / 1024).toFixed(0)} KB)`);
          const faqIdx = raw.indexOf('id="fragen"');
          if (faqIdx === -1 || Buffer.byteLength(raw.slice(0, faqIdx), 'utf8') > 240 * 1024) {
            fail(`[post-build:${rel}] #fragen missing or beyond 240 KB`);
          }
          const panoSvgs = (raw.match(/<svg\b[^>]*iso-panorama-svg/g) || []).length;
          if (panoSvgs !== 1) fail(`[post-build:${rel}] Expected exactly 1 inline iso-panorama-svg, found ${panoSvgs}`);
          const panoNarrStart = raw.indexOf('<div class="panorama-narrative">');
          const panoStageStart = raw.indexOf('<div class="panorama-stage-col">');
          if (panoNarrStart === -1 || panoStageStart === -1 || panoStageStart < panoNarrStart) {
            fail(`[post-build:${rel}] Missing or misordered .panorama-narrative / .panorama-stage-col`);
          } else {
            const narrSlice = raw.slice(panoNarrStart, panoStageStart);
            const beatsInNarr = (narrSlice.match(/data-pano-beat="/g) || []).length;
            if (beatsInNarr !== 6) {
              fail(`[post-build:${rel}] Expected all 6 data-pano-beat articles inside .panorama-narrative, found ${beatsInNarr}`);
            }
          }
          for (const tag of ['div', 'section', 'article', 'nav', 'figure', 'details']) {
            const openCount = (raw.match(new RegExp(`<${tag}\\b`, 'gi')) || []).length;
            const closeCount = (raw.match(new RegExp(`</${tag}>`, 'gi')) || []).length;
            if (openCount !== closeCount) {
              fail(`[post-build:${rel}] Unbalanced <${tag}> tags: ${openCount} open vs ${closeCount} close`);
            }
          }
          for (const m of langDataMap[ovLang].modules) {
            if (raw.includes(m.kurzantwort.slice(0, 80))) {
              fail(`[post-build:${rel}] Module ${m.id} kurzantwort duplicated on overview`);
            }
          }
        }
      } else if (rel.endsWith('llms.txt') || rel.endsWith('llms-full.txt')) {
        if (/\b(undefined|null)\b/i.test(raw)) {
          fail(`[post-build:${rel}] Literal undefined/null found in llms.txt`);
        }
      }
    }
    console.log(`🔍 Post-build scan checked ${files.length} built file(s) in dist/.`);
  }
}

if (errors > 0) {
  console.error(`\nGovernance Linter finished with ${errors} error(s) and ${warnings} warning(s).`);
  process.exit(1);
} else {
  console.log(`✅ Governance Linter passed! (8 modules × 3 languages, 12 FAQs × 3, ${termKeys.length} glossary terms, ${Object.keys(sources).length} sources, ${warnings} parity warning(s), 0 errors)`);
}
