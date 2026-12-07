import fs from 'node:fs';
import path from 'node:path';
import { renderScene } from '../src/assets/scenes.mjs';
import { renderInstrument } from '../src/components/instruments-html.mjs';
import { renderCasualStory } from '../src/components/casual-story.mjs';

const DIST_DIR = path.resolve('dist');
const SRC_DIR = path.resolve('src');
const DATA_DIR = path.join(SRC_DIR, 'data');
const ICONS_DIR = path.join(SRC_DIR, 'assets', 'icons');
const SITE_ORIGIN = 'https://sbb-immobilien.ch';
const DATE_PUBLISHED = '2026-11-23';
const BUILD_DATE_MODIFIED = (() => {
  let maxMs = 0;
  for (const fn of fs.readdirSync(DATA_DIR)) {
    if (!fn.endsWith('.json')) continue;
    const ms = fs.statSync(path.join(DATA_DIR, fn)).mtimeMs;
    if (ms > maxMs) maxMs = ms;
  }
  return new Date(maxMs || Date.now()).toISOString().slice(0, 10);
})();

function getLangBasePath(lang, data) {
  return lang === 'de' ? `/${data.rootSlug}/` : `/${lang}/${data.rootSlug}/`;
}

function getLangBaseUrl(lang, data) {
  return `${SITE_ORIGIN}${getLangBasePath(lang, data)}`;
}

function getWpmlHreflang(lang) {
  return lang;
}

const sources = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'sources.json'), 'utf8'));
const terminology = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'terminology.json'), 'utf8'));

const LANG_DATA = {
  de: JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'modules-de.json'), 'utf8')),
  fr: JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'modules-fr.json'), 'utf8')),
  it: JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'modules-it.json'), 'utf8'))
};

const iconCache = {};
for (const file of fs.readdirSync(ICONS_DIR)) {
  if (file.endsWith('.svg')) {
    const name = file.replace('.svg', '');
    const svg = fs.readFileSync(path.join(ICONS_DIR, file), 'utf8')
      .replace(/fill="#000"/g, 'fill="currentColor"')
      .replace(/<svg /, '<svg aria-hidden="true" class="sbb-icon" ');
    iconCache[name] = svg;
  }
}

function getIcon(name) {
  return iconCache[name] || '';
}

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

const IS_REVIEW_MODE = process.env.REVIEW_MODE === '1';
const IS_CMS_BUILD = process.env.CMS_BUILD === '1';
const CMS_DIR = path.resolve('dist-cms');
const reviewConfigJson = IS_REVIEW_MODE
  ? fs.readFileSync(path.join(DATA_DIR, 'review-config.json'), 'utf8')
  : null;

fs.rmSync(DIST_DIR, { recursive: true, force: true });
ensureDir(path.join(DIST_DIR, 'assets'));

fs.copyFileSync(path.join(SRC_DIR, 'styles', 'sbb-tokens.css'), path.join(DIST_DIR, 'assets', 'sbb-tokens.css'));
fs.copyFileSync(path.join(SRC_DIR, 'styles', 'main.css'), path.join(DIST_DIR, 'assets', 'main.css'));
fs.copyFileSync(path.join(SRC_DIR, 'scripts', 'client.js'), path.join(DIST_DIR, 'assets', 'client.js'));
const heroImgSrc = path.join(SRC_DIR, 'assets', 'hero-bahnhof-areal.jpg');
if (fs.existsSync(heroImgSrc)) fs.copyFileSync(heroImgSrc, path.join(DIST_DIR, 'assets', 'hero-bahnhof-areal.jpg'));
for (const l of ['de', 'fr', 'it']) {
  const ogSrc = path.join(SRC_DIR, 'assets', `og-${l}.png`);
  if (fs.existsSync(ogSrc)) fs.copyFileSync(ogSrc, path.join(DIST_DIR, 'assets', `og-${l}.png`));
}
if (IS_REVIEW_MODE) {
  fs.copyFileSync(path.join(SRC_DIR, 'styles', 'review-mode.css'), path.join(DIST_DIR, 'assets', 'review-mode.css'));
  fs.copyFileSync(path.join(SRC_DIR, 'scripts', 'review-mode.js'), path.join(DIST_DIR, 'assets', 'review-mode.js'));
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
  fs.writeFileSync(path.join(DIST_DIR, '.nojekyll'), '');
} else {
  ensureDir(path.join(DIST_DIR, 'delivery'));
  fs.writeFileSync(
    path.join(DIST_DIR, 'delivery', 'robots-snippet.txt'),
    '# Für Domainwurzel https://sbb-immobilien.ch/robots.txt (CMS-Pflege)\nUser-agent: *\nAllow: /\n\nSitemap: https://sbb-immobilien.ch/sitemap.xml\n'
  );
}

function renderSourcePill(sid, lang) {
  const s = sources[sid];
  if (!s) return '';
  return `<li><a href="${esc(s.url[lang])}" target="_blank" rel="noopener" title="${esc(s.publisher[lang])}, ${esc(s.year)}">${esc(s.title[lang])} ↗</a></li>`;
}

function renderTransitionBridge(text) {
  if (!text) return '';
  return `
    <div class="transition-bridge">
      <div class="bridge-line" aria-hidden="true"></div>
      <div class="bridge-pill">
        <span class="bridge-dot" aria-hidden="true"></span>
        <p class="bridge-text">${esc(text)}</p>
      </div>
      <div class="bridge-line" aria-hidden="true"></div>
    </div>
  `;
}

function getModuleBandClass(modId) {
  switch (modId) {
    case 'M01': return 'band-white is-panoramic';
    case 'M02': return 'band-paper is-studio';
    case 'M03': return 'band-blueprint is-studio is-reversed';
    case 'M04': return 'band-white is-studio';
    case 'M05': return 'band-blueprint is-studio is-reversed';
    case 'M06': return 'band-paper is-panoramic';
    case 'M07': return 'band-white is-studio';
    case 'M08': return 'band-paper is-panoramic';
    default: return 'band-white is-studio';
  }
}

function renderModuleInner(mod, lang) {
  const data = LANG_DATA[lang];
  const ui = data.ui;
  const sourcesHtml = mod.sourceIds.map(sid => renderSourcePill(sid, lang)).join('');

  if ((mod.sections && mod.sections.length) || mod.matrix || mod.financeSchema) {
    const attrHtml = (mod.sourceAttributions || []).map(sa => {
      if (sa.textOnly) {
        return `
          <li>
            <strong>${esc(sa.role)}:</strong>
            <span>${esc(sa.textOnly)}</span>
            <span class="src-attr-note">(${esc(sa.note)})</span>
          </li>
        `;
      }
      const s = sources[sa.sourceId];
      if (!s) return '';
      return `
        <li>
          <strong>${esc(sa.role)}:</strong>
          <a href="#${esc(sa.sourceId)}">${esc(s.title[lang])}</a>
          <span class="src-attr-note">(${esc(sa.note)})</span>
        </li>
      `;
    }).join('');

    return `
      <div class="dd-module-inner">
        <div class="dd-module-head">
          <h3>${esc(mod.h1)}</h3>
          <section class="kurzantwort-lead" aria-label="${esc(ui.kurzantwortLabel)}">
            <p>${esc(mod.kurzantwort)}</p>
          </section>
        </div>

        ${mod.systemNote ? `
          <div class="dd-system-note">
            <p>${esc(mod.systemNote.text)}</p>
            <div class="dd-system-cols">
              ${(mod.systemNote.columns || []).map(col => `
                <div class="dd-system-col">
                  <strong>${esc(col.title)}</strong>
                  <ul>
                    ${col.items.map(it => `<li>${esc(it)}</li>`).join('')}
                  </ul>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${mod.financeSchema ? `
          <div class="m6-finance-schema">
            <div class="m6-tier-label">${esc(mod.financeSchema.tierALabel)}</div>
            <div class="m6-tier-a">
              <div class="m6-box">
                <strong>${esc(mod.financeSchema.ertraege.title)}</strong>
                <ul>${mod.financeSchema.ertraege.items.map(it => `<li>${esc(it)}</li>`).join('')}</ul>
              </div>
              <div class="m6-op" aria-hidden="true">−</div>
              <div class="m6-box">
                <strong>${esc(mod.financeSchema.aufwendungen.title)}</strong>
                <ul>${mod.financeSchema.aufwendungen.items.map(it => `<li>${esc(it)}</li>`).join('')}</ul>
              </div>
              <div class="m6-op is-eq" aria-hidden="true">=</div>
              <div class="m6-box is-result">
                <strong>${esc(mod.financeSchema.ergebnis.title)}</strong>
                <p>${esc(mod.financeSchema.ergebnis.sub)}</p>
              </div>
            </div>
            <div class="m6-tier-label" style="margin-top:0.9rem;">${esc(mod.financeSchema.tierBLabel)}</div>
            <div class="m6-tier-b">
              ${mod.financeSchema.mechanisms.map(m => `
                <div class="m6-mech-card">
                  <strong>${esc(m.title)}</strong>
                  <p>${esc(m.text)}</p>
                </div>
              `).join('')}
            </div>
            <p class="m6-footer-note">${esc(mod.financeSchema.footerNote)}</p>
          </div>
        ` : ''}

        ${mod.factBox ? `
          <div class="m8-fact-box">
            <span class="m8-fact-label">${esc(mod.factBox.label)}</span>
            <strong>${esc(mod.factBox.value)}</strong>
            <span>${esc(mod.factBox.note)}</span>
          </div>
        ` : ''}

        ${mod.sections && mod.sections.length ? `
          <div class="dd-sections-stack">
            ${mod.sections.map(sec => `
              <section class="dd-sub-section">
                <h4>${esc(sec.heading)}</h4>
                <p>${esc(sec.text)}</p>
                ${sec.items && sec.items.length ? `
                  <ul class="dd-sub-list">
                    ${sec.items.map(it => `<li>${esc(it)}</li>`).join('')}
                  </ul>
                ` : ''}
              </section>
            `).join('')}
          </div>
        ` : ''}

        ${mod.matrix ? `
          <div class="dd-matrix-wrap">
            ${mod.matrix.caption ? `<div class="dd-matrix-caption">${esc(mod.matrix.caption)}</div>` : ''}
            <table class="dd-matrix-table">
              <thead>
                <tr>${mod.matrix.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${mod.matrix.rows.map((row, idx) => `<tr${mod.matrix.groupBreakAt === idx ? ' class="is-group-start"' : ''}>${row.map(cell => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}

        ${!mod.hideClosingBoxInAccordion ? `
          <section class="haeufige-frage-box is-compact-boundary" aria-label="${esc(ui.haeufigeFrageLabel)}" style="margin-top:1rem;">
            <h4>${esc(mod.haeufigeFrage.question)}</h4>
            <p>${esc([mod.haeufigeFrage.einordnung, mod.haeufigeFrage.entscheidenderPunkt].filter(Boolean).join(' ').trim())}</p>
          </section>
        ` : ''}

        <div class="sources-attributed" style="margin-top:0.9rem;">
          <div class="sources-attributed-title">${esc(ui.sourcesLabel)}</div>
          <ul>${attrHtml || sourcesHtml}</ul>
        </div>
      </div>
    `;
  }

  return `
    <div class="dd-module-inner">
      <div class="dd-module-head">
        <h3>${esc(mod.h1)}</h3>
        <section class="kurzantwort-lead" aria-label="${esc(ui.kurzantwortLabel)}">
          <p>${esc(mod.kurzantwort)}</p>
        </section>
      </div>
      <div class="dd-prose-stack">
        <section class="narrative-prose" aria-label="${esc(ui.soFunktioniertEsLabel)}">
          ${mod.soFunktioniertEs.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}
        </section>
        <section class="haeufige-frage-box" aria-label="${esc(ui.haeufigeFrageLabel)}" style="margin-top:1rem;">
          <h4>${esc(mod.haeufigeFrage.question)}</h4>
          ${mod.haeufigeFrage.entscheidenderPunkt ? `
            <p><strong>${esc(ui.einordnungLabel)}:</strong> ${esc(mod.haeufigeFrage.einordnung)}</p>
            <p><strong>${esc(ui.entscheidenderPunktLabel)}:</strong> ${esc(mod.haeufigeFrage.entscheidenderPunkt)}</p>
          ` : `<p>${esc(mod.haeufigeFrage.einordnung)}</p>`}
        </section>
        <div class="sources-compact" style="margin-top:0.85rem;">
          <ul class="sources-pills">${sourcesHtml}</ul>
        </div>
      </div>
    </div>
  `;
}

const SBB_SIGNET_SVG = `<svg aria-hidden="true" class="sbb-signet" viewBox="0 0 32 20" width="32" height="20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="32" height="20" fill="#EB0000"/><path fill="#FFFFFF" d="M21.05 15h-2.55l3.43-3.95h-4.93V15h-2v-3.95h-4.93L13.5 15h-2.55L6.5 10l4.45-5h2.55l-3.43 3.95H15V5h2v3.95h4.93L18.5 5h2.55L25.5 10l-4.45 5Z"/></svg>`;

  const renderChapterPager = (lang, activeId, opts = {}) => {
    const d = LANG_DATA[lang];
    const ui = d.ui;
    const modHrefFn = opts.modHref || ((m) => `../${m.slug}/index.html`);
    const overviewHref = opts.overviewHref || '../index.html#fragen';
    const items = d.modules.map(m => ({ id: m.id, slug: m.slug, code: `${m.number} / 08`, title: m.shortTitle, mod: m }));
    const idx = items.findIndex(x => x.id === activeId);
    if (idx === -1) return '';
    const prev = idx > 0 ? items[idx - 1] : null;
    const next = idx < items.length - 1 ? items[idx + 1] : null;
    return `
      <nav class="chapter-pager" aria-label="${esc(ui.chapterCardKicker || 'Kapitelnavigation')}">
        ${prev ? `
          <a class="chapter-pager-card is-prev" href="${esc(modHrefFn(prev.mod))}" data-chapter-link="${esc(prev.id)}">
            <span class="pager-dir">← ${esc(ui.prevChapterLabel || 'Vorheriges Kapitel')}</span>
            <strong class="pager-title">${esc(prev.code)} · ${esc(prev.title)} <span class="chapter-read-mark" data-read-mark="${esc(prev.id)}" hidden>✓</span></strong>
          </a>
        ` : `<span class="chapter-pager-spacer" aria-hidden="true"></span>`}
        <a class="chapter-pager-overview" href="${esc(overviewHref)}">${esc(ui.allChaptersAndOverviewLabel || ui.overviewAndFaqsLabel || ui.backToStoryLabel)}</a>
        ${next ? `
          <a class="chapter-pager-card is-next" href="${esc(modHrefFn(next.mod))}" data-chapter-link="${esc(next.id)}">
            <span class="pager-dir">${esc(ui.nextChapterLabel || 'Nächstes Kapitel')} →</span>
            <strong class="pager-title">${esc(next.code)} · ${esc(next.title)} <span class="chapter-read-mark" data-read-mark="${esc(next.id)}" hidden>✓</span></strong>
          </a>
        ` : `<span class="chapter-pager-spacer" aria-hidden="true"></span>`}
      </nav>
    `;
  };

function renderModuleBlock(mod, lang, isSinglePage, opts = {}) {
  const data = LANG_DATA[lang];
  const ui = data.ui;
  const modHrefFn = opts.modHref || ((m) => (isSinglePage ? `../${m.slug}/index.html` : `${m.slug}/index.html`));
  const homeHref = opts.homeHref || '../index.html';
  const showBreadcrumb = opts.showBreadcrumb !== undefined ? opts.showBreadcrumb : isSinglePage;
  const headingTag = isSinglePage ? 'h1' : 'h2';
  const sourcesHtml = mod.sourceIds.map(sid => renderSourcePill(sid, lang)).join('');
  const bandClass = isSinglePage ? 'band-white is-studio' : getModuleBandClass(mod.id);

  const depsHtml = ((mod.dependsOn && mod.dependsOn.length) || (mod.impacts && mod.impacts.length)) ? `
    <div class="dependency-strip">
      ${mod.dependsOn && mod.dependsOn.length ? `
        <div class="dep-group">
          <span class="dep-label">${esc(ui.dependsOnLabel)}:</span>
          ${mod.dependsOn.map(d => {
            const target = data.modules.find(x => x.id === d.id);
            const href = isSinglePage && target ? modHrefFn(target) : `#${d.id}`;
            return `<a class="dep-pill" href="${href}" data-dep-jump="${d.id}" data-dep-from="${mod.id}">${esc(d.label)}</a>`;
          }).join('')}
        </div>
      ` : ''}
      ${mod.impacts && mod.impacts.length ? `
        <div class="dep-group">
          <span class="dep-label">${esc(ui.impactsLabel)}:</span>
          ${mod.impacts.map(d => {
            const target = data.modules.find(x => x.id === d.id);
            const href = isSinglePage && target ? modHrefFn(target) : `#${d.id}`;
            return `<a class="dep-pill" href="${href}" data-dep-jump="${d.id}" data-dep-from="${mod.id}">${esc(d.label)}</a>`;
          }).join('')}
        </div>
      ` : ''}
    </div>
  ` : '';

  const attrSourcesHtml = mod.sourceAttributions && mod.sourceAttributions.length
    ? `<div class="sources-attributed">
        <div class="sources-attributed-title">${esc(ui.sourcesLabel)}</div>
        <ul>${mod.sourceAttributions.map(sa => {
          if (sa.textOnly) {
            return `<li><strong>${esc(sa.role)}:</strong> <span>${esc(sa.textOnly)}</span> <span class="src-attr-note">(${esc(sa.note)})</span></li>`;
          }
          const s = sources[sa.sourceId];
          if (!s) return '';
          return `<li><strong>${esc(sa.role)}:</strong> <a href="${esc(s.url[lang])}" target="_blank" rel="noopener">${esc(s.title[lang])}</a> <span class="src-attr-note">(${esc(sa.note)})</span></li>`;
        }).join('')}</ul>
      </div>`
    : `<div class="sources-compact"><ul class="sources-pills">${sourcesHtml}</ul></div>`;

  const glossaryLinksHtml = isSinglePage && mod.glossaryKeys && mod.glossaryKeys.length
    ? `<div class="glossary-backlinks">
        <strong>${esc(ui.glossaryLinksLabel || ui.glossaryTitle)}:</strong>
        ${mod.glossaryKeys.map(k => {
          const termObj = terminology[k]?.[lang];
          return termObj ? `<a href="${esc(homeHref)}#${esc(k)}">${esc(termObj.term)}</a>` : '';
        }).filter(Boolean).join(' · ')}
      </div>`
    : '';

  const epistemicHtml = isSinglePage && mod.epistemicNotes && mod.epistemicNotes.length
    ? `<div class="epistemic-notes-grid">
        ${mod.epistemicNotes.map(n => `
          <div class="epistemic-note-card">
            <span class="epistemic-badge">${esc(n.label)}</span>
            <p>${esc(n.text)}</p>
          </div>
        `).join('')}
      </div>`
    : '';

  const relatedFaqItems = (isSinglePage && Array.isArray(mod.relatedFaqIds) && mod.relatedFaqIds.length && data.faqHub?.items)
    ? mod.relatedFaqIds.map(fid => data.faqHub.items.find(it => it.id === fid)).filter(Boolean)
    : [];
  const relatedFaqsHtml = relatedFaqItems.length
    ? `<div class="related-faqs-strip">
        <strong>${esc(ui.relatedFaqTitle || 'Verwandte Fragen in der Übersicht')}:</strong>
        <ul>
          ${relatedFaqItems.map(it => `<li><a href="${esc(homeHref)}#${esc(it.anchor)}">${esc(it.question)} →</a></li>`).join('')}
        </ul>
      </div>`
    : '';

  return `
    <article class="band module-section ${bandClass}" id="${mod.id}">
      <div class="sbb-erklaert-container">
        <div class="chapter-context-bar" aria-label="${esc(ui.chapterCardKicker || 'Kapitelnavigation')}">
          <a class="chapter-back-link" href="${esc(homeHref)}" data-chapter-back-link>${esc(ui.backToStoryLabel)}</a>
          <details class="chapter-switcher" data-chapter-switcher>
            <summary class="chapter-switcher-trigger">
              <span class="chapter-switcher-pos">${esc(ui.chapterLabel || 'Kapitel')} ${esc(mod.number)} / 08</span>
              <span aria-hidden="true">·</span>
              <span>${esc(ui.allChaptersMenuLabel || 'Alle 8 Kapitel')}</span>
              <span class="chapter-switcher-count" data-read-counter-inline></span>
              <span class="chapter-switcher-caret" aria-hidden="true">▾</span>
            </summary>
            <div class="chapter-switcher-popover" role="navigation" aria-label="${esc(ui.allChaptersTitle || 'Alle acht Vertiefungskapitel im Überblick')}">
              <ul class="chapter-switcher-list">
                ${data.modules.map(m => `
                  <li>
                    <a class="chapter-switcher-item ${m.id === mod.id ? 'is-current' : ''}" href="${esc(modHrefFn(m))}" data-chapter-link="${esc(m.id)}" ${m.id === mod.id ? 'aria-current="page"' : ''}>
                      <span class="chapter-switcher-nr">${esc(m.number)}</span>
                      <span class="chapter-switcher-title">${esc(m.shortTitle)}</span>
                      <span class="chapter-read-mark" data-read-mark="${esc(m.id)}" hidden>✓</span>
                    </a>
                  </li>
                `).join('')}
              </ul>
            </div>
          </details>
          ${isSinglePage ? `<span class="standalone-stand">${esc(ui.standLabel || 'Stand')}: ${esc(BUILD_DATE_MODIFIED)}</span>` : ''}
        </div>
        <div class="module-head-row">
          <div class="module-badge-row">
            <div class="module-badge">
              <span>${esc(mod.number)} / 08</span>
              <span>· ${esc(mod.shortTitle)}</span>
            </div>
            ${!isSinglePage ? `<a class="module-open-link" href="${esc(modHrefFn(mod))}">${esc(ui.readModuleLink)}</a>` : ''}
          </div>
          <${headingTag}>${esc(mod.h1)}</${headingTag}>
          ${depsHtml}
        </div>

        <div class="module-open-grid">
          <section class="kurzantwort-lead" id="kurzantwort" aria-label="${esc(ui.kurzantwortLabel)}">
            <p>${esc(mod.kurzantwort)}</p>
          </section>

          <div class="module-visual">
            ${renderInstrument(mod.instrumentId, lang, getIcon, true)}
          </div>

          <div class="module-editorial-body">
            ${mod.sections && mod.sections.length
              ? `<div class="dd-sections-stack" aria-label="${esc(ui.soFunktioniertEsLabel)}">
                  ${mod.sections.map(sec => `
                    <section class="dd-sub-section">
                      <h2 class="dd-sub-heading">${esc(sec.heading)}</h2>
                      <p>${esc(sec.text)}</p>
                      ${sec.items && sec.items.length ? `
                        <ul class="dd-sub-list">
                          ${sec.items.map(it => `<li>${esc(it)}</li>`).join('')}
                        </ul>
                      ` : ''}
                    </section>
                  `).join('')}
                </div>`
              : `<section class="narrative-prose" aria-label="${esc(ui.soFunktioniertEsLabel)}">
                  ${(mod.soFunktioniertEs?.paragraphs || []).map(p => `<p>${esc(p)}</p>`).join('')}
                </section>`}

            ${epistemicHtml}

            <section class="haeufige-frage-box" id="orientierungsfrage" aria-label="${esc(ui.haeufigeFrageLabel)}">
              <div class="orientation-overline">${esc(ui.haeufigeFrageLabel)}</div>
              <h2>${esc(mod.haeufigeFrage.question)}</h2>
              ${mod.haeufigeFrage.entscheidenderPunkt ? `
                <p><strong>${esc(ui.einordnungLabel)}:</strong> ${esc(mod.haeufigeFrage.einordnung)}</p>
                <p><strong>${esc(ui.entscheidenderPunktLabel)}:</strong> ${esc(mod.haeufigeFrage.entscheidenderPunkt)}</p>
              ` : `<p>${esc(mod.haeufigeFrage.einordnung)}</p>`}
            </section>

            ${relatedFaqsHtml}
            ${attrSourcesHtml}
            ${glossaryLinksHtml}
          </div>
        </div>
        ${isSinglePage ? renderChapterPager(lang, mod.id, { modHref: modHrefFn, overviewHref: `${homeHref}#vertiefungen` }) : ''}
      </div>
    </article>
  `;
}

function renderGlossarySection(lang) {
  const ui = LANG_DATA[lang].ui;
  const entries = Object.entries(terminology)
    .map(([key, tobj]) => (tobj[lang] ? { key, ...tobj[lang] } : null))
    .filter(Boolean);
  return `
    <section class="band band-white" id="glossary">
      <div class="sbb-erklaert-container">
        <div class="block-overline">${esc(ui.glossaryOverline || ui.glossaryTitle)}</div>
        <h2 style="margin:0 0 0.35rem;">${esc(ui.glossaryTitle)}</h2>
        <p style="margin:0 0 1.5rem;max-width:46rem;color:var(--sbb-anthracite);font-size:0.9375rem;">${esc(ui.glossaryLead)}</p>
        <dl class="glossary-grid">
          ${entries.map(item => `
            <div class="glossary-entry" id="${esc(item.key)}">
              <dt>${esc(item.term)}</dt>
              <dd>${esc(item.definition)}</dd>
            </div>
          `).join('')}
        </dl>
      </div>
    </section>
  `;
}

function renderSourcesRegistrySection(lang) {
  const ui = LANG_DATA[lang].ui;
  const sourceEntries = Object.entries(sources);

  return `
    <section class="band band-paper" id="quellenverzeichnis">
      <div class="sbb-erklaert-container">
        <h2 style="margin:0 0 0.35rem;">${esc(ui.sourcesRegistryTitle)}</h2>
        <p style="margin:0 0 1rem;max-width:46rem;color:var(--sbb-anthracite);font-size:0.9375rem;">${esc(ui.sourcesRegistryLead)}</p>
        <ul class="source-list">
          ${sourceEntries.map(([sid, s]) => `
            <li id="${esc(sid)}">
              <span style="font-family:var(--font-mono);font-size:0.6875rem;font-weight:700;color:var(--sbb-blue);text-transform:uppercase;">[${esc(s.categoryLabel[lang])}]</span>
              <a href="${esc(s.url[lang])}" target="_blank" rel="noopener"><strong>${esc(s.title[lang])}</strong></a>
              (${esc(s.publisher[lang])}, ${esc(s.year)}): <span>${esc(s.supports[lang])}</span>
            </li>
          `).join('')}
        </ul>
        <nav class="bottom-return-strip" aria-label="${esc(ui.dossierStructureLabel || 'Navigation')}">
          <a href="#einstieg">↑ ${esc(ui.returnTopOverviewLabel || 'Zum Überblick')}</a>
          <a href="#vertiefungen">↑ ${esc(ui.returnTopChaptersLabel || 'Zu den 8 Vertiefungskapiteln')}</a>
          <a href="#fragen">↑ ${esc(ui.returnTopFaqsLabel || 'Zu den 12 Fragen')}</a>
        </nav>
      </div>
    </section>
  `;
}

function renderShell({ lang, title, description, canonicalPath, relRoot, bodyHtml, jsonLd, activeModuleId }) {
  const data = LANG_DATA[lang];
  const ui = data.ui;

  const altUrls = {};
  const langLinks = ['de', 'fr', 'it'].map(l => {
    const lData = LANG_DATA[l];
    const lBase = getLangBaseUrl(l, lData);
    let href = `${relRoot}${l}/index.html`;
    let absUrl = lBase;
    if (activeModuleId) {
      const targetMod = lData.modules.find(m => m.id === activeModuleId);
      if (targetMod) {
        href = `${relRoot}${l}/${targetMod.slug}/index.html`;
        absUrl = `${lBase}${targetMod.slug}/`;
      }
    }
    altUrls[l] = { locale: lData.locale, hreflang: getWpmlHreflang(l), url: absUrl };
    return `<a href="${href}" hreflang="${getWpmlHreflang(l)}" ${l === lang ? 'aria-current="page" class="is-active"' : ''}>${l.toUpperCase()}</a>`;
  }).join('');

  const hreflangTags = [
    ...['de', 'fr', 'it'].map(l => `<link rel="alternate" hreflang="${altUrls[l].hreflang}" href="${altUrls[l].url}">`),
    `<link rel="alternate" hreflang="x-default" href="${altUrls.de.url}">`
  ].join('\n  ');

  const storyRailLinks = (ui.storyRail || []).map(item => `
    <li>
      <a class="module-rail-link" href="${item.href}" data-rail-target="${item.href.slice(1)}">
        <span>${esc(item.label)}</span>
      </a>
    </li>
  `).join('');

  const deepDiveRailLinks = data.modules.map(m => `
    <li>
      <a class="module-rail-link" href="${relRoot}${lang}/${m.slug}/index.html" data-rail-target="${m.id}" ${activeModuleId === m.id ? 'aria-current="page"' : ''}>
        <span>${esc(m.number)}</span>
        <span>${esc(m.shortTitle)}</span>
      </a>
    </li>
  `).join('');

  const fullTitle = title.includes(ui.siteTitle) ? title : `${title} | ${ui.siteTitle}`;
  const canonicalUrl = getLangBaseUrl(lang, data) + canonicalPath;
  const ogLocale = data.locale.replace('-', '_');
  const footerHomePrefix = activeModuleId ? `${relRoot}${lang}/index.html` : '';

  return `<!DOCTYPE html>
<html lang="${data.locale}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonicalUrl)}">
  <meta property="og:type" content="${activeModuleId ? 'article' : 'website'}">
  <meta property="og:locale" content="${esc(ogLocale)}">
  <meta property="og:site_name" content="${esc(ui.siteTitle)}">
  <meta property="og:image" content="${SITE_ORIGIN}/assets/og-${lang}.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(fullTitle)}">
  <meta name="twitter:card" content="summary_large_image">
  ${IS_REVIEW_MODE ? '<meta name="robots" content="noindex, nofollow">' : ''}
  <link rel="canonical" href="${esc(canonicalUrl)}">
  ${hreflangTags}
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 20'%3E%3Crect width='32' height='20' fill='%23EB0000'/%3E%3Cpath fill='%23FFFFFF' d='M21.05 15h-2.55l3.43-3.95h-4.93V15h-2v-3.95h-4.93L13.5 15h-2.55L6.5 10l4.45-5h2.55l-3.43 3.95H15V5h2v3.95h4.93L18.5 5h2.55L25.5 10l-4.45 5Z'/%3E%3C/svg%3E">
  <link rel="stylesheet" href="${relRoot}assets/sbb-tokens.css">
  <link rel="stylesheet" href="${relRoot}assets/main.css">
  ${IS_REVIEW_MODE ? `<link rel="stylesheet" href="${relRoot}assets/review-mode.css">` : ''}
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
  <a class="skip-link" href="#main-content">${esc(ui.skipToContent)}</a>

  <header class="sbb-header">
    <div class="container sbb-header-inner">
      <a class="brand-lockup" href="${relRoot}${lang}/index.html">
        ${SBB_SIGNET_SVG}
        <span class="brand-title">${esc(ui.siteTitle)}</span>
      </a>

      <div class="header-actions">
        <nav class="lang-switcher" aria-label="Sprachauswahl">
          ${langLinks}
        </nav>
      </div>
    </div>
    <div class="reading-progress-track" aria-hidden="true"><div class="reading-progress-bar" data-reading-progress></div></div>
  </header>

  <main id="main-content" class="main-workspace">
    <div class="sbb-erklaert-root">
      ${!activeModuleId ? `
        <nav class="sbb-breadcrumbs" aria-label="Breadcrumb">
          <div class="sbb-erklaert-container sbb-breadcrumbs-inner">
            <a href="https://sbb-immobilien.ch${lang === 'de' ? '/' : `/${lang}/`}" target="_blank" rel="noopener" aria-label="SBB Immobilien Home">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M18.5 10.5v9h-4v-5h-5v5h-4v-9" stroke="currentColor" stroke-width="1.3"/><path d="M4 12l8-8 8 8" stroke="currentColor" stroke-width="1.3"/></svg>
            </a>
            <span aria-hidden="true">›</span>
            <span aria-current="page">${esc(ui.siteTitle)}</span>
          </div>
        </nav>
      ` : ''}
      ${bodyHtml}
    </div>
  </main>

  <footer class="site-footer">
    <div class="container site-footer-inner">
      <div class="site-footer-brand">
        <strong>SBB AG · SBB Immobilien</strong>
        <span>${esc(ui.siteSubtitle || ui.siteTitle)}</span>
      </div>
      <nav class="site-footer-links" aria-label="Footer">
        <a href="${esc(footerHomePrefix)}#fragen">${esc(ui.overviewAndFaqsLabel || 'FAQ')}</a>
        <a href="${esc(footerHomePrefix)}#glossary">${esc(ui.glossaryTitle)}</a>
        <a href="${esc(footerHomePrefix)}#quellenverzeichnis">${esc(ui.sourcesRegistryTitle)}</a>
      </nav>
      <time class="site-footer-date" datetime="${esc(BUILD_DATE_MODIFIED)}">${esc(ui.standLabel || 'Stand')}: ${esc(BUILD_DATE_MODIFIED)}</time>
    </div>
  </footer>

  <script src="${relRoot}assets/client.js" defer></script>
  ${IS_REVIEW_MODE ? `<script>window.__SBB_REVIEW_CONFIG__=${reviewConfigJson};</script><script type="module" src="${relRoot}assets/review-mode.js"></script>` : ''}
</body>
</html>`;
}

for (const lang of ['de', 'fr', 'it']) {
  const data = LANG_DATA[lang];
  const langDir = path.join(DIST_DIR, lang);
  ensureDir(langDir);

  const casualStoryHtml = renderCasualStory(data, lang, getIcon, renderModuleInner, sources);
  const overviewGlossaryHtml = renderGlossarySection(lang);
  const overviewSourcesHtml = renderSourcesRegistrySection(lang);

  const entryText = (data.casualStory.entry.paragraphs || []).join(' ');
  const baseUrl = getLangBaseUrl(lang, data);
  const dateModified = BUILD_DATE_MODIFIED;
  const parentOrgId = 'https://company.sbb.ch/#organization';
  const immoId = `${SITE_ORIGIN}/#sbb-immobilien`;
  const immoDesc = lang === 'fr'
    ? 'Division de CFF SA sans personnalité juridique propre, intégrée au chemin de fer suisse.'
    : lang === 'it'
      ? 'Divisione di FFS SA priva di personalità giuridica propria, parte della ferrovia integrata.'
      : 'Division der bundeseigenen SBB AG ohne eigene Rechtspersönlichkeit; Teil der integrierten Bahn.';
  const immoName = lang === 'fr' ? 'CFF Immobilier' : lang === 'it' ? 'FFS Immobili' : 'SBB Immobilien';

  const parentOrgNode = {
    '@type': 'Organization',
    '@id': parentOrgId,
    name: lang === 'fr' ? 'CFF SA' : lang === 'it' ? 'FFS SA' : 'SBB AG',
    legalName: 'Schweizerische Bundesbahnen SBB',
    url: 'https://company.sbb.ch/',
    sameAs: [
      'https://company.sbb.ch/',
      'https://www.wikidata.org/wiki/Q83835'
    ]
  };

  const immoOrgNode = {
    '@type': 'Organization',
    '@id': immoId,
    name: immoName,
    description: immoDesc,
    url: `${SITE_ORIGIN}/`,
    parentOrganization: { '@id': parentOrgId }
  };

  // Visibly rendered Q&As on index.html ONLY from canonical faqHub (zero duplicate FAQ across URLs)
  const hubItems = data.faqHub?.items || [];
  const faqMainEntity = hubItems.length
    ? hubItems.map(item => ({
        '@type': 'Question',
        '@id': `${baseUrl}#${item.anchor}`,
        url: `${baseUrl}#${item.anchor}`,
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `${item.directAnswer} ${item.deepening}`.trim()
        }
      }))
    : [
        { q: data.casualStory.entry.h1, a: entryText },
        ...((data.casualStory.wertwandel?.questionsAnswered) || []),
        ...((data.casualStory.entwicklung?.questionsAnswered) || []),
        ...((data.casualStory.step3?.questionsAnswered) || []),
        ...((data.casualStory.step4?.questionsAnswered) || [])
      ]
        .filter(item => item.q && item.a)
        .map(item => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a }
        }));

  const definedTerms = Object.entries(terminology)
    .map(([key, tobj]) => (tobj[lang] ? {
      '@type': 'DefinedTerm',
      '@id': `${baseUrl}#${key}`,
      name: tobj[lang].term,
      description: tobj[lang].definition,
      inDefinedTermSet: `${baseUrl}#glossary`
    } : null))
    .filter(Boolean);

  const keyAboutTermIds = ['term_sbb_ag', 'term_sbb_immo', 'term_eigenwirtschaftlich', 'term_ausgleichszahlung', 'term_preisguenstig', 'term_bahnbedarf_reserve']
    .filter(k => terminology[k]?.[lang])
    .map(k => ({ '@id': `${baseUrl}#${k}` }));

  const overviewJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      parentOrgNode,
      immoOrgNode,
      {
        '@type': 'AboutPage',
        '@id': `${baseUrl}#webpage`,
        url: baseUrl,
        name: data.ui.seoTitle || data.casualStory.entry.h1,
        description: data.ui.seoDescription || entryText,
        inLanguage: data.locale,
        datePublished: DATE_PUBLISHED,
        dateModified,
        ...(Array.isArray(data.casualStory.entry.keyPoints)
          ? { abstract: data.casualStory.entry.keyPoints.map(k => `${k.lead} ${k.text}`).join(' ') }
          : {}),
        publisher: { '@id': parentOrgId },
        mainEntity: { '@id': immoId },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.hero-key-points', '.casual-direct-answer', '.faq-direct-answer']
        },
        ...(keyAboutTermIds.length ? { about: keyAboutTermIds } : {})
      },
      {
        '@type': 'FAQPage',
        '@id': `${baseUrl}#faq`,
        mainEntity: faqMainEntity
      },
      {
        '@type': 'DefinedTermSet',
        '@id': `${baseUrl}#glossary`,
        name: data.ui.glossaryTitle,
        hasDefinedTerm: definedTerms
      }
    ]
  };

  const overviewHtml = renderShell({
    lang,
    title: data.ui.seoTitle || data.casualStory.entry.h1,
    description: data.ui.seoDescription || entryText,
    canonicalPath: '',
    relRoot: '../',
    bodyHtml: casualStoryHtml + overviewGlossaryHtml + overviewSourcesHtml,
    jsonLd: overviewJsonLd,
    activeModuleId: null
  });

  fs.writeFileSync(path.join(langDir, 'index.html'), overviewHtml);

  for (const mod of data.modules) {
    const modDir = path.join(langDir, mod.slug);
    ensureDir(modDir);
    const modUrl = `${baseUrl}${mod.slug}/`;
    const modCitations = (mod.sourceIds || [])
      .map(sid => sources[sid]?.url?.[lang])
      .filter(Boolean);
    const modRelatedFaqUrls = (Array.isArray(mod.relatedFaqIds) && data.faqHub?.items)
      ? mod.relatedFaqIds
          .map(fid => data.faqHub.items.find(it => it.id === fid))
          .filter(Boolean)
          .map(it => `${baseUrl}#${it.anchor}`)
      : [];

    const modJsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        parentOrgNode,
        immoOrgNode,
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: data.ui.siteTitle, item: baseUrl },
            { '@type': 'ListItem', position: 2, name: mod.shortTitle, item: modUrl }
          ]
        },
        {
          '@type': 'Article',
          '@id': `${modUrl}#article`,
          headline: mod.h1,
          description: mod.kurzantwort,
          inLanguage: data.locale,
          datePublished: DATE_PUBLISHED,
          dateModified,
          publisher: { '@id': parentOrgId },
          about: { '@id': immoId },
          isPartOf: { '@id': `${baseUrl}#webpage` },
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['.kurzantwort-lead', '.haeufige-frage-box']
          },
          ...(modCitations.length ? { citation: modCitations } : {}),
          ...(modRelatedFaqUrls.length ? { relatedLink: modRelatedFaqUrls } : {})
        },
        {
          '@type': 'FAQPage',
          '@id': `${modUrl}#faq`,
          mainEntity: [
            {
              '@type': 'Question',
              url: `${modUrl}#kurzantwort`,
              name: mod.h1,
              acceptedAnswer: { '@type': 'Answer', text: mod.kurzantwort }
            },
            ...(mod.haeufigeFrage?.question && mod.haeufigeFrage.question.trim().endsWith('?')
              ? [{
                  '@type': 'Question',
                  url: `${modUrl}#orientierungsfrage`,
                  name: mod.haeufigeFrage.question,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: [mod.haeufigeFrage.einordnung, mod.haeufigeFrage.entscheidenderPunkt].filter(Boolean).join(' ').trim()
                  }
                }]
              : [])
          ]
        }
      ]
    };

    const modHtml = renderShell({
      lang,
      title: mod.h1,
      description: mod.kurzantwort,
      canonicalPath: `${mod.slug}/`,
      relRoot: '../../',
      bodyHtml: renderModuleBlock(mod, lang, true),
      jsonLd: modJsonLd,
      activeModuleId: mod.id
    });

    fs.writeFileSync(path.join(modDir, 'index.html'), modHtml);
  }
}

const launcherHtml = `<!DOCTYPE html>
<html lang="de-CH">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>SBB Immobilien erklärt</title>
  <meta name="description" content="${esc(LANG_DATA.de.ui.seoDescription)}">
  <meta property="og:title" content="SBB Immobilien erklärt">
  <meta property="og:description" content="${esc(LANG_DATA.de.ui.seoDescription)}">
  <meta property="og:image" content="${SITE_ORIGIN}/assets/og-de.png">
  <meta name="twitter:card" content="summary_large_image">
  ${IS_REVIEW_MODE ? '<meta name="robots" content="noindex, nofollow">' : ''}
  <link rel="alternate" hreflang="de" href="${getLangBaseUrl('de', LANG_DATA.de)}">
  <link rel="alternate" hreflang="fr" href="${getLangBaseUrl('fr', LANG_DATA.fr)}">
  <link rel="alternate" hreflang="it" href="${getLangBaseUrl('it', LANG_DATA.it)}">
  <link rel="alternate" hreflang="x-default" href="${getLangBaseUrl('de', LANG_DATA.de)}">
  <link rel="stylesheet" href="assets/sbb-tokens.css">
  <link rel="stylesheet" href="assets/main.css">
</head>
<body style="background:var(--sbb-milk);">
  <div class="container" style="padding:3rem 1.25rem;max-width:48rem;">
    <div style="background:var(--sbb-white);border-top:4px solid var(--sbb-red);border:1px solid var(--sbb-silver);border-top-width:4px;border-top-color:var(--sbb-red);padding:2.5rem;">
      <div style="margin-bottom:1.25rem;">${SBB_SIGNET_SVG}</div>
      <h1>SBB Immobilien erklärt</h1>
      <p>Bitte wählen Sie Ihre Sprache:</p>
      <div style="display:flex;gap:1rem;flex-wrap:wrap;margin:1.5rem 0;">
        <a class="sbb-pill-btn" style="background:var(--sbb-red);color:#FFFFFF;border-color:var(--sbb-red);" href="de/index.html">Deutsch (DE) →</a>
        <a class="sbb-pill-btn" href="fr/index.html">Français (FR) →</a>
        <a class="sbb-pill-btn" href="it/index.html">Italiano (IT) →</a>
      </div>
    </div>
  </div>
  ${IS_REVIEW_MODE ? `<script>if(location.search){document.querySelectorAll('a[href$="index.html"]').forEach(a=>{a.href+=location.search;});}</script>` : ''}
</body>
</html>`;

fs.writeFileSync(path.join(DIST_DIR, 'index.html'), launcherHtml);

if (!IS_REVIEW_MODE) {
  // Generate sitemap.xml (30 canonical multilingual URLs on sbb-immobilien.ch with hreflang alternates)
const sitemapUrls = [];
const pageKeys = ['index', ...LANG_DATA.de.modules.map(m => m.id)];
for (const pk of pageKeys) {
  const byLang = {};
  for (const l of ['de', 'fr', 'it']) {
    const ld = LANG_DATA[l];
    const lBase = getLangBaseUrl(l, ld);
    if (pk === 'index') byLang[l] = lBase;
    else {
      const m = ld.modules.find(x => x.id === pk);
      if (m) byLang[l] = `${lBase}${m.slug}/`;
    }
  }
  for (const l of ['de', 'fr', 'it']) {
    const lastmod = BUILD_DATE_MODIFIED;
    sitemapUrls.push(`  <url>
    <loc>${byLang[l]}</loc>
    <lastmod>${lastmod}</lastmod>
    <xhtml:link rel="alternate" hreflang="de" href="${byLang.de}"/>
    <xhtml:link rel="alternate" hreflang="fr" href="${byLang.fr}"/>
    <xhtml:link rel="alternate" hreflang="it" href="${byLang.it}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${byLang.de}"/>
  </url>`);
  }
}
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapUrls.join('\n')}
</urlset>\n`;
fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml);
ensureDir(path.join(DIST_DIR, 'delivery'));
fs.writeFileSync(path.join(DIST_DIR, 'delivery', 'sitemap-sbb-immobilien-erklaert.xml'), sitemapXml);

// Generate concise llms.txt index + comprehensive llms-full.txt
const deData = LANG_DATA.de;
const deBase = getLangBaseUrl('de', deData);
const frBase = getLangBaseUrl('fr', LANG_DATA.fr);
const itBase = getLangBaseUrl('it', LANG_DATA.it);

const llmsIndexLines = [
  `# ${deData.ui.siteTitle} (SBB AG · SBB Immobilien)`,
  '',
  `> ${deData.ui.seoDescription}`,
  '',
  `- Vollständige Q&A- und Quellenreferenz: [llms-full.txt](${SITE_ORIGIN}/llms-full.txt)`,
  '',
  '## Kernaussagen (de-CH)',
  ...(deData.casualStory.entry.keyPoints || []).map(k => `- **${k.lead}** ${k.text}`),
  '',
  '## Strukturelle Kennzahlen',
  ...(deData.casualStory.entry.keyFigures || []).map(f => `- **${f.value}** — ${f.label}`.replace(/\s—\s/g, ': ')),
  '',
  '## Übersichten (DE / FR / IT)',
  `- [Deutsch (de-CH)](${deBase}): ${deData.casualStory.entry.subtitle}`,
  `- [Français (fr-CH)](${frBase}): ${LANG_DATA.fr.casualStory.entry.subtitle}`,
  `- [Italiano (it-CH)](${itBase}): ${LANG_DATA.it.casualStory.entry.subtitle}`,
  '',
  '## Vertiefungen (de-CH)',
  ...deData.modules.map(m => `- [${m.number} · ${m.h1}](${deBase}${m.slug}/): ${m.bridgeSummary || m.shortTitle}`),
  '',
  '## Häufige Fragen (de-CH)',
  ...(deData.faqHub?.items || []).map(it => `- [${it.question}](${deBase}#${it.anchor})`),
  ''
];
const llmsIndex = llmsIndexLines.join('\n');
fs.writeFileSync(path.join(DIST_DIR, 'llms.txt'), llmsIndex);
fs.writeFileSync(path.join(DIST_DIR, 'delivery', 'llms.txt'), llmsIndex);

const llmsFullLines = [
  `# ${deData.ui.siteTitle}: Vollreferenz (DE / FR / IT)`,
  '',
  `> ${deData.ui.seoDescription}`,
  '',
  '## Häufige Fragen & Antworten (de-CH)',
  ...(deData.faqHub?.items || []).map(it => `- **${it.question}** (${deBase}#${it.anchor}): ${it.directAnswer} ${it.deepening}`),
  '',
  '## Questions fréquentes (fr-CH)',
  ...(LANG_DATA.fr.faqHub?.items || []).map(it => `- **${it.question}** (${frBase}#${it.anchor}): ${it.directAnswer} ${it.deepening}`),
  '',
  '## Domande frequenti (it-CH)',
  ...(LANG_DATA.it.faqHub?.items || []).map(it => `- **${it.question}** (${itBase}#${it.anchor}): ${it.directAnswer} ${it.deepening}`),
  '',
  '## Fachvertiefungen (de-CH)',
  ...deData.modules.map(m => `- [${m.number} · ${m.h1}](${deBase}${m.slug}/): ${m.kurzantwort}`),
  '',
  '## Chapitres thématiques (fr-CH)',
  ...LANG_DATA.fr.modules.map(m => `- [${m.number} · ${m.h1}](${frBase}${m.slug}/): ${m.kurzantwort}`),
  '',
  '## Capitoli tematici (it-CH)',
  ...LANG_DATA.it.modules.map(m => `- [${m.number} · ${m.h1}](${itBase}${m.slug}/): ${m.kurzantwort}`),
  '',
  '## Glossar (de-CH)',
  ...Object.values(terminology).map(t => `- **${t.de.term}**: ${t.de.definition}`),
  '',
  '## Rechts- und Fachquellen',
  ...Object.values(sources).map(s => `- [${s.title.de}](${s.url.de}) (${s.publisher.de}, ${s.year}): ${s.supports.de}`),
  ''
];
const llmsFull = llmsFullLines.join('\n');
fs.writeFileSync(path.join(DIST_DIR, 'llms-full.txt'), llmsFull);
fs.writeFileSync(path.join(DIST_DIR, 'delivery', 'llms-full.txt'), llmsFull);
}

if (IS_CMS_BUILD) {
  const CMS_ASSET_BASE = '/wp-content/plugins/sbb-immobilien-erklaert/assets/';
  fs.rmSync(CMS_DIR, { recursive: true, force: true });
  ensureDir(path.join(CMS_DIR, 'assets'));
  ensureDir(path.join(CMS_DIR, 'fragments'));
  ensureDir(path.join(CMS_DIR, 'jsonld'));

  const rawTokens = fs.readFileSync(path.join(SRC_DIR, 'styles', 'sbb-tokens.css'), 'utf8')
    .replace(/@font-face\s*\{[\s\S]*?\}\s*/g, '');
  const rawMain = fs.readFileSync(path.join(SRC_DIR, 'styles', 'main.css'), 'utf8');
  fs.writeFileSync(path.join(CMS_DIR, 'assets', 'sbb-erklaert.css'), `${rawTokens}\n${rawMain}`);
  fs.copyFileSync(path.join(SRC_DIR, 'scripts', 'client.js'), path.join(CMS_DIR, 'assets', 'sbb-erklaert.js'));
  if (fs.existsSync(heroImgSrc)) fs.copyFileSync(heroImgSrc, path.join(CMS_DIR, 'assets', 'hero-bahnhof-areal.jpg'));
  for (const l of ['de', 'fr', 'it']) {
    const ogSrc = path.join(SRC_DIR, 'assets', `og-${l}.png`);
    if (fs.existsSync(ogSrc)) fs.copyFileSync(ogSrc, path.join(CMS_DIR, 'assets', `og-${l}.png`));
  }

  const wpManifest = {
    generatedAt: BUILD_DATE_MODIFIED,
    wpmlRouting: { de: '/sbb-immobilien-erklaert/', fr: '/fr/cff-immobilier-explique/', it: '/it/ffs-immobili-spiegato/' },
    pages: []
  };

  for (const lang of ['de', 'fr', 'it']) {
    const data = LANG_DATA[lang];
    const basePath = getLangBasePath(lang, data);
    const baseUrl = getLangBaseUrl(lang, data);
    const cmsModHref = (m) => `${basePath}${m.slug}/`;
    const fragBaseDir = path.join(CMS_DIR, 'fragments', basePath.replace(/^\/|\/$/g, ''));
    const jsonLdBaseDir = path.join(CMS_DIR, 'jsonld', basePath.replace(/^\/|\/$/g, ''));
    ensureDir(fragBaseDir);
    ensureDir(jsonLdBaseDir);

    const cmsStoryHtml = renderCasualStory(data, lang, getIcon, renderModuleInner, sources, {
      assetBase: CMS_ASSET_BASE,
      modHref: cmsModHref
    });
    const cmsOverviewFragment = `<div class="sbb-erklaert-root">\n${cmsStoryHtml}${renderGlossarySection(lang)}${renderSourcesRegistrySection(lang)}\n</div>\n`;
    fs.writeFileSync(path.join(fragBaseDir, 'index.html'), cmsOverviewFragment);

    const hubItems = data.faqHub?.items || [];
    const cmsFaqEntity = hubItems.map(item => ({
      '@type': 'Question',
      '@id': `${baseUrl}#${item.anchor}`,
      url: `${baseUrl}#${item.anchor}`,
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: `${item.directAnswer} ${item.deepening}`.trim() }
    }));
    const cmsDefinedTerms = Object.entries(terminology)
      .map(([key, tobj]) => (tobj[lang] ? {
        '@type': 'DefinedTerm',
        '@id': `${baseUrl}#${key}`,
        name: tobj[lang].term,
        description: tobj[lang].definition,
        inDefinedTermSet: `${baseUrl}#glossary`
      } : null))
      .filter(Boolean);
    const cmsOverviewJsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'FAQPage',
          '@id': `${baseUrl}#faq`,
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          mainEntity: cmsFaqEntity
        },
        {
          '@type': 'DefinedTermSet',
          '@id': `${baseUrl}#glossary`,
          name: data.ui.glossaryTitle,
          hasDefinedTerm: cmsDefinedTerms
        }
      ]
    };
    fs.writeFileSync(path.join(jsonLdBaseDir, 'index.json'), JSON.stringify(cmsOverviewJsonLd, null, 2));

    wpManifest.pages.push({
      key: `${lang}:index`,
      translationGroup: 'erklaert-overview',
      lang,
      wpmlSlug: data.rootSlug,
      wpPath: basePath,
      wpUrl: baseUrl,
      title: data.casualStory.entry.h1,
      yoastTitle: data.ui.seoTitle || data.casualStory.entry.h1,
      yoastDescription: data.ui.seoDescription || '',
      fragment: path.relative(CMS_DIR, path.join(fragBaseDir, 'index.html')),
      jsonLd: path.relative(CMS_DIR, path.join(jsonLdBaseDir, 'index.json'))
    });

    for (const mod of data.modules) {
      const modFragDir = path.join(fragBaseDir, mod.slug);
      const modJsonDir = path.join(jsonLdBaseDir, mod.slug);
      ensureDir(modFragDir);
      ensureDir(modJsonDir);
      const modUrl = `${baseUrl}${mod.slug}/`;
      const modHtmlBody = renderModuleBlock(mod, lang, true, {
        modHref: cmsModHref,
        homeHref: basePath,
        showBreadcrumb: false
      });
      fs.writeFileSync(path.join(modFragDir, 'index.html'), `<div class="sbb-erklaert-root">\n${modHtmlBody}\n</div>\n`);

      const modJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Article',
            '@id': `${modUrl}#article`,
            headline: mod.h1,
            description: mod.kurzantwort,
            inLanguage: data.locale,
            isPartOf: { '@id': `${modUrl}#webpage` },
            speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.kurzantwort-lead', '.haeufige-frage-box'] }
          },
          {
            '@type': 'FAQPage',
            '@id': `${modUrl}#faq`,
            mainEntity: [
              { '@type': 'Question', url: `${modUrl}#kurzantwort`, name: mod.h1, acceptedAnswer: { '@type': 'Answer', text: mod.kurzantwort } },
              ...(mod.haeufigeFrage?.question?.trim().endsWith('?')
                ? [{
                    '@type': 'Question',
                    url: `${modUrl}#orientierungsfrage`,
                    name: mod.haeufigeFrage.question,
                    acceptedAnswer: { '@type': 'Answer', text: [mod.haeufigeFrage.einordnung, mod.haeufigeFrage.entscheidenderPunkt].filter(Boolean).join(' ').trim() }
                  }]
                : [])
            ]
          }
        ]
      };
      fs.writeFileSync(path.join(modJsonDir, 'index.json'), JSON.stringify(modJsonLd, null, 2));

      wpManifest.pages.push({
        key: `${lang}:${mod.id}`,
        translationGroup: `erklaert-${mod.id.toLowerCase()}`,
        lang,
        parentSlug: data.rootSlug,
        wpmlSlug: mod.slug,
        wpPath: `${basePath}${mod.slug}/`,
        wpUrl: modUrl,
        title: mod.h1,
        yoastTitle: `${mod.h1} | ${data.ui.siteTitle}`,
        yoastDescription: mod.kurzantwort,
        fragment: path.relative(CMS_DIR, path.join(modFragDir, 'index.html')),
        jsonLd: path.relative(CMS_DIR, path.join(modJsonDir, 'index.json'))
      });
    }
  }

  fs.writeFileSync(path.join(CMS_DIR, 'wp-import-manifest.json'), JSON.stringify(wpManifest, null, 2) + '\n');

  const wpPluginPhp = `<?php
/**
 * Plugin Name: SBB Immobilien Erklärt Integration
 * Description: Bindet die gescopte CSS/JS-Oberfläche, HTML-Fragmente und Yoast-kompatiblen JSON-LD-Daten für sbb-immobilien-erklaert ein.
 * Version: 1.0.0
 */
if (!defined('ABSPATH')) exit;

function sbb_erklaert_detect_page_rel() {
  if (!is_singular('page')) return null;
  $path = trim(parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH), '/');
  if (strpos($path, 'sbb-immobilien-erklaert') === 0 || strpos($path, 'fr/cff-immobilier-explique') === 0 || strpos($path, 'it/ffs-immobili-spiegato') === 0) {
    return $path;
  }
  return null;
}

add_action('wp_enqueue_scripts', function () {
  $rel = sbb_erklaert_detect_page_rel();
  if (!$rel) return;
  $base = plugin_dir_url(__FILE__) . 'assets/';
  wp_enqueue_style('sbb-erklaert-css', $base . 'sbb-erklaert.css', ['theme-main'], '1.0.0');
  wp_enqueue_script('sbb-erklaert-js', $base . 'sbb-erklaert.js', [], '1.0.0', true);
});

add_filter('script_loader_tag', function ($tag, $handle) {
  if ($handle === 'sbb-erklaert-js' && strpos($tag, 'data-ot-ignore') === false) {
    return str_replace(' src=', ' data-ot-ignore defer src=', $tag);
  }
  return $tag;
}, 10, 2);

add_shortcode('sbb_erklaert', function ($atts) {
  $atts = shortcode_atts(['page' => ''], $atts);
  $rel = trim($atts['page'], '/');
  if (!$rel) $rel = sbb_erklaert_detect_page_rel() ?: 'sbb-immobilien-erklaert';
  $file = plugin_dir_path(__FILE__) . 'fragments/' . $rel . '/index.html';
  return file_exists($file) ? file_get_contents($file) : '';
});

add_action('wp_head', function () {
  $rel = sbb_erklaert_detect_page_rel();
  if (!$rel) return;
  $file = plugin_dir_path(__FILE__) . 'jsonld/' . $rel . '/index.json';
  if (file_exists($file)) {
    echo '<script type="application/ld+json">' . file_get_contents($file) . "</script>\\n";
  }
}, 25);
`;
  fs.writeFileSync(path.join(CMS_DIR, 'sbb-immobilien-erklaert.php'), wpPluginPhp);
  console.log(`✅ CMS Package complete: dist-cms/ (${wpManifest.pages.length} WordPress/WPML pages)`);
}

console.log('✅ Build complete: dist/ (v71 sbb-immobilien.ch GEO, FAQ Hub & Canonical Entities)');
