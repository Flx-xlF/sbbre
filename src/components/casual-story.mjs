import { renderScene } from '../assets/scenes.mjs';

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderCasualStory(data, lang, getIcon, renderModuleInnerFn, sources = {}, opts = {}) {
  const cs = data.casualStory;
  const ui = data.ui;
  const assetBase = opts.assetBase || '../assets/';
  const modHrefFn = opts.modHref || ((m) => `${m.slug}/index.html`);
  const findMod = (id) => data.modules.find(m => m.id === id);

  const renderInlineSources = (refIds) => {
    if (!Array.isArray(refIds) || !refIds.length) return '';
    const pills = refIds
      .map(sid => {
        const s = sources?.[sid];
        if (!s) return '';
        const title = s.title?.[lang] || s.title?.de || sid;
        const shortLabel = s.shortTitle?.[lang] || s.shortTitle?.de || (title.length > 34 ? `${title.slice(0, 32).trim()}…` : title);
        return `<a class="pano-source-pill" href="#${esc(sid)}" title="${esc(title)}">${esc(shortLabel)} ↓</a>`;
      })
      .filter(Boolean)
      .join('');
    if (!pills) return '';
    return `<div class="pano-inline-sources"><span class="pano-sources-label">${esc(ui.sourcesLabel || 'Quellen')}:</span>${pills}</div>`;
  };

  const renderChapterBridgeCards = (items) => {
    if (!items || !items.length) return '';
    const links = items
      .map(item => {
        const mod = findMod(item.id);
        if (!mod) return '';
        return `<a class="chapter-bridge-link" href="${esc(modHrefFn(mod))}" data-chapter-link="${esc(mod.id)}"><span class="chapter-bridge-nr">${esc(mod.number)}</span> <span class="chapter-bridge-q">${esc(mod.shortTitle)}</span> <span class="chapter-bridge-arrow" aria-hidden="true">→</span></a>`;
      })
      .filter(Boolean)
      .join('');
    if (!links) return '';
    return `
      <div class="chapter-bridge-list">
        <span class="chapter-bridge-label">${esc(ui.chapterCardKicker || 'Vertiefung')}:</span>
        <span class="chapter-bridge-links">${links}</span>
      </div>
    `;
  };

  const stageCounter = (n) => {
    const tpl = ui.stageCounterLabel || 'Etappe {n} von 6';
    return `<span class="beat-step-count">${esc(tpl.replace('{n}', String(n)))}</span>`;
  };

  // 1. INTRODUCTION (SBB Lyne editorial opener + aerial hero + Key Takeaways + Timeless Key Figures)
  const e = cs.entry;
  const entryHtml = `
    <section class="band band-white casual-hero-band" id="einstieg">
      <div class="sbb-erklaert-container">
        <div class="hero-top-split">
          <div class="casual-intro-header">
            <div class="hero-meta-row">
              ${e.introEyebrow ? `<div class="intro-eyebrow"><span class="intro-eyebrow-mark" aria-hidden="true"></span>${esc(e.introEyebrow)}</div>` : ''}
              ${ui.dateModified ? `<time class="hero-updated-badge" datetime="${esc(ui.dateModified)}">${esc(ui.standLabel || 'Stand')}: ${esc(ui.dateModified)}</time>` : ''}
            </div>
            <h1 class="casual-h1">${esc(e.h1)}</h1>
            <p class="casual-subtitle">${esc(e.subtitle)}</p>
            <div class="casual-direct-answer">
              ${e.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}
            </div>
          </div>
          <figure class="hero-media-frame">
            <img src="${esc(assetBase)}hero-bahnhof-areal.jpg" alt="${esc(e.heroImageAlt || e.h1)}" width="1024" height="775" loading="eager" decoding="async">
            ${e.heroImageCaption ? `<figcaption class="hero-media-caption">${esc(e.heroImageCaption)}</figcaption>` : ''}
          </figure>
        </div>
        ${Array.isArray(e.keyPoints) && e.keyPoints.length ? `
          <div class="hero-key-points-wrap">
            ${e.keyPointsTitle ? `<h2 class="hero-key-points-title">${esc(e.keyPointsTitle)}</h2>` : ''}
            <ul class="hero-key-points">
              ${e.keyPoints.map(kp => `<li><strong>${esc(kp.lead)}</strong> ${esc(kp.text)}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
        ${Array.isArray(e.keyFigures) && e.keyFigures.length ? `
          <dl class="hero-key-figures">
            ${e.keyFigures.map(kf => `
              <div class="hero-figure-item">
                <dt>${esc(kf.value)}</dt>
                <dd>${esc(kf.label)}</dd>
              </div>
            `).join('')}
          </dl>
          ${e.keyFiguresNote ? `<p class="hero-figures-note">${esc(e.keyFiguresNote)
            .replace(/(Geschäftsberichten der SBB AG|rapports de gestion de CFF SA|rapporti di gestione di FFS SA)/, '<a href="https://company.sbb.ch/de/unternehmen/ueber-uns/geschaeftsbericht/downloads.html" target="_blank" rel="noopener">$1 ↗</a>')
            .replace('reporting.sbb.ch', `<a href="https://reporting.sbb.ch${lang === 'de' ? '/' : `/${lang}`}" target="_blank" rel="noopener">reporting.sbb.ch ↗</a>`)}</p>` : ''}
        ` : ''}
        ${ui.arc1Title && ui.arc2Title ? `
          <div class="dossier-guide" aria-label="${esc(ui.dossierStructureLabel || 'Aufbau dieser Übersicht')}">
            <div class="dossier-guide-label">${esc(ui.dossierStructureLabel || 'Aufbau dieser Übersicht')}</div>
            <div class="dossier-guide-grid">
              <div class="dossier-guide-col">
                <div class="dossier-guide-kicker">${esc(ui.arc1Kicker || '')}</div>
                <h2 class="dossier-guide-title">${esc(ui.arc1Title)}</h2>
                <p class="dossier-guide-lead">${esc(ui.arc1Lead || '')}</p>
                <a class="dossier-guide-cta" href="#panorama">${esc(ui.arc1Cta || 'Mit Etappe 1 starten ↓')}</a>
              </div>
              <div class="dossier-guide-col">
                <div class="dossier-guide-kicker">${esc(ui.arc2Kicker || '')}</div>
                <h2 class="dossier-guide-title">${esc(ui.arc2Title)}</h2>
                <p class="dossier-guide-lead">${esc(ui.arc2Lead || '')}</p>
                <a class="dossier-guide-cta" href="#vertiefungen">${esc(ui.arc2Cta || 'Zu den 8 Kapiteln ↓')}</a>
              </div>
            </div>
            ${ui.arcReferenceNote ? `
              <p class="dossier-guide-ref">
                ${esc(ui.arcReferenceNote)}
                <span class="dossier-guide-ref-links">
                  <a href="#fragen">${esc(ui.dossierFaqsLabel || '12 Häufige Fragen')} ↓</a>
                  <a href="#glossary">${esc(ui.dossierGlossaryLabel || 'Glossar & Quellen')} ↓</a>
                </span>
              </p>
            ` : ''}
          </div>
        ` : ''}
      </div>
    </section>
  `;

  // 2. CONTINUOUS 6-STAGE CHRONOLOGICAL PANORAMA (Sticky Evolving Site Right | 6 Chronological Beats Left)
  const s1 = cs.herkunft;
  const s2w = cs.wertwandel;
  const s3e = cs.entwicklung;
  const s4a = cs.step2;
  const s5d = cs.step3;
  const s6f = cs.step4;
  const scrubber = cs.panoramaScrubber || [];

  const renderMobileInlineStage = (stageNum, caption) => {
    const figCaption = caption || '';
    return `
      <figure class="pano-mobile-inline-stage" aria-label="${esc(figCaption)}">
        <div class="casual-scene-frame pano-mobile-svg-wrap" data-pano-mobile-slot="${stageNum}" data-pano-mobile-label="${esc(figCaption)}"></div>
        ${figCaption ? `<figcaption class="pano-mobile-caption">${esc(figCaption)}</figcaption>` : ''}
      </figure>
    `;
  };

  const renderFaqChips = (faqRefs) => {
    const hubItems = data.faqHub?.items || [];
    if (!Array.isArray(faqRefs) || !faqRefs.length || !hubItems.length) return '';
    const chips = faqRefs
      .map(fid => hubItems.find(it => it.id === fid))
      .filter(Boolean)
      .map(it => `<a class="faq-stage-chip" href="#${esc(it.anchor)}" aria-expanded="false">${esc(it.question)}</a>`)
      .join('');
    if (!chips) return '';
    return `
      <div class="faq-chips-block">
        <div class="faq-chips-heading">${esc(ui.faqChipsHeading || 'Passende Fragen aus den 12 häufigen Fragen (Vorschau):')}</div>
        <div class="faq-chip-row">${chips}</div>
        <div class="faq-inline-panel" data-faq-inline-panel hidden></div>
      </div>
    `;
  };

  // Stage 1: Herkunft (1850er–1950er)
  const beat1Html = `
    <article class="panorama-beat is-stage-active" id="herkunft" data-pano-beat="1" data-stage-caption="${esc(s1.stageCaption || s1.overline)}">
      <div class="step-header">
        <div class="beat-meta-row">
          <div class="block-overline">${esc(s1.overline)}</div>
          ${stageCounter(1)}
        </div>
        <h2>${esc(s1.title)}</h2>
        ${(s1.paragraphs || []).map(p => `<p class="step-lead">${esc(p)}</p>`).join('')}
      </div>
      ${renderMobileInlineStage(1, s1.stageCaption || s1.overline)}
      ${Array.isArray(s1.highlights) && s1.highlights.length ? `
        <div class="pano-mini-grid">
          ${s1.highlights.map(h => `
            <div class="pano-mini-card">
              <strong>${esc(h.title)}</strong>
              <p>${esc(h.text)}</p>
            </div>
          `).join('')}
        </div>
      ` : ''}
      ${renderInlineSources(s1.sourceRefs)}
    </article>
  `;

  // Stage 2: Wertwandel (1960er–1990er)
  const beat2Html = s2w ? `
    <article class="panorama-beat" id="wertwandel" data-pano-beat="2" data-stage-caption="${esc(s2w.stageCaption || s2w.overline)}">
      <div class="step-header">
        <div class="beat-meta-row">
          <div class="block-overline">${esc(s2w.overline)}</div>
          ${stageCounter(2)}
        </div>
        <h2>${esc(s2w.title)}</h2>
        ${(s2w.paragraphs || []).map(p => `<p class="step-lead">${esc(p)}</p>`).join('')}
      </div>
      ${renderMobileInlineStage(2, s2w.stageCaption || s2w.overline)}
      ${Array.isArray(s2w.roles) && s2w.roles.length ? `
        <div class="pano-mini-grid is-3col">
          ${s2w.roles.map(r => `
            <div class="pano-mini-card">
              <strong>${esc(r.title)}</strong>
              <p>${esc(r.text)}</p>
            </div>
          `).join('')}
        </div>
      ` : ''}
      ${renderInlineSources(s2w.sourceRefs)}
    </article>
  ` : '';

  // Stage 3: Auftrag & Entwicklung (1998–Heute: Parliament, Bundesrat & SBB Strategy)
  const beat3Html = s3e ? `
    <article class="panorama-beat" id="entwicklung" data-pano-beat="3" data-stage-caption="${esc(s3e.stageCaption || s3e.overline)}">
      <div class="step-header">
        <div class="beat-meta-row">
          <div class="block-overline">${esc(s3e.overline)}</div>
          ${stageCounter(3)}
        </div>
        <h2>${esc(s3e.title)}</h2>
        ${(s3e.paragraphs || []).map(p => `<p class="step-lead">${esc(p)}</p>`).join('')}
      </div>
      ${renderMobileInlineStage(3, s3e.stageCaption || s3e.overline)}

      ${Array.isArray(s3e.milestones) && s3e.milestones.length ? `
        <div class="pano-milestone-strip">
          ${s3e.milestones.map(ms => `
            <div class="pano-milestone-item">
              <span class="pano-ms-period">${esc(ms.period)}</span>
              <div>
                <strong>${esc(ms.title)}</strong>
                <p>${esc(ms.text)}</p>
              </div>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${renderInlineSources(s3e.sourceRefs)}
    </article>
  ` : '';

  // Stage 4: Operative Rolle heute (Vier Aufgaben am selben Standort)
  const beat4Html = `
    <article class="panorama-beat" id="aufgaben" data-pano-beat="4" data-stage-caption="${esc(s4a.stageCaption || s4a.overviewLabel || s4a.overline)}">
      <div class="step-header">
        <div class="beat-meta-row">
          <div class="block-overline">${esc(s4a.overline)}</div>
          ${stageCounter(4)}
        </div>
        <h2>${esc(s4a.title)}</h2>
        ${(s4a.paragraphs || []).map(p => `<p class="step-lead">${esc(p)}</p>`).join('')}
      </div>
      ${renderMobileInlineStage(4, s4a.stageCaption || s4a.overviewLabel || s4a.overline)}

      <div class="step2-open-wrap">
        ${s4a.overviewText ? `<p class="step2-overview-lead">${esc(s4a.overviewText)}</p>` : ''}
        <div class="step2-open-list">
          ${s4a.functions.map(fn => `
              <article class="step2-open-card">
                <div class="step2-open-head">
                  <span class="fn-icon" aria-hidden="true">${fn.icon ? getIcon(fn.icon) : esc(fn.nr)}</span>
                  <div class="step2-open-titles">
                    <h3>${esc(fn.title)}</h3>
                    ${fn.sub ? `<div class="step2-open-sub">${esc(fn.sub)}</div>` : ''}
                  </div>
                </div>
                <p class="step2-open-text">${esc(fn.text)}</p>
                ${fn.boundary ? `<p class="step2-detail-boundary">${esc(fn.boundary)}</p>` : ''}
              </article>
            `).join('')}
        </div>
      </div>

      ${renderInlineSources(s4a.sourceRefs)}
    </article>
  `;

  // Stage 5: Arealentwicklung & Wohnen (Entscheidungsweg am frei werdenden Areal)
  const beat5Html = `
    <article class="panorama-beat" id="entscheide" data-pano-beat="5" data-stage-caption="${esc(s5d.stageCaption || s5d.overline)}">
      <div class="step-header">
        <div class="beat-meta-row">
          <div class="block-overline">${esc(s5d.overline)}</div>
          ${stageCounter(5)}
        </div>
        <h2>${esc(s5d.title)}</h2>
        ${(s5d.paragraphs || []).map(p => `<p class="step-lead">${esc(p)}</p>`).join('')}
      </div>
      ${renderMobileInlineStage(5, s5d.stageCaption || s5d.overline)}

      <div class="casual-subblock" style="margin-top:1.1rem;">
        <h3>${esc(s5d.decisionPathTitle)}</h3>
        <ol class="decision-compact-list">
          ${s5d.decisionPath.map(dp => `
            <li data-step3-step="${esc(dp.nr)}" tabindex="0" role="button" aria-pressed="false">
              <div><strong>${esc(dp.title)}:</strong> ${esc(dp.text)}</div>
            </li>
          `).join('')}
        </ol>
      </div>

      <p class="criteria-note">${esc(s5d.criteriaNote)}</p>
    </article>
  `;

  // Stage 6: Finanzielle Rolle heute (Wirtschaftlichkeit & Zahlungsmechanismen)
  const beat6Html = `
    <article class="panorama-beat" id="finanzen" data-pano-beat="6" data-stage-caption="${esc(s6f.stageCaption || s6f.overline)}">
      <div class="step-header">
        <div class="beat-meta-row">
          <div class="block-overline">${esc(s6f.overline)}</div>
          ${stageCounter(6)}
        </div>
        <h2>${esc(s6f.title)}</h2>
        ${(s6f.paragraphs || []).map(p => `<p class="step-lead">${esc(p)}</p>`).join('')}
      </div>
      ${renderMobileInlineStage(6, s6f.stageCaption || s6f.overline)}

      <div class="casual-subblock" style="margin-top:1.1rem;">
        <h3>${esc(s6f.levelsTitle)}</h3>
        <div class="pano-levels-stack">
          ${s6f.levels.map(lv => `
            <article class="realization-card">
              <h4>${esc(lv.title)}</h4>
              <p>${esc(lv.text)}</p>
            </article>
          `).join('')}
        </div>
      </div>

      ${renderInlineSources(s6f.sourceRefs)}
    </article>
  `;

  const panoramaHtml = `
    <section class="band band-white panorama-band" id="panorama">
      <div class="sbb-erklaert-container">
        ${cs.panoramaTitle ? `
          <div class="panorama-section-head">
            <div class="block-overline">${esc(ui.panoramaOverline || 'Teil 1 · Gesamtüberblick in 6 Etappen')}</div>
            <h2>${esc(cs.panoramaTitle)}</h2>
          </div>
        ` : ''}
        <div class="panorama-grid">
          <div class="panorama-narrative">
            ${beat1Html}
            ${beat2Html}
            ${beat3Html}
            ${beat4Html}
            ${beat5Html}
            ${beat6Html}
          </div>

          <div class="panorama-stage-col">
            <div class="panorama-stage-sticky">
              <div class="panorama-stage-main">
                <div class="casual-scene-frame panorama-scene-frame">
                  ${renderScene('scene-evolving-panorama', cs.panoramaLegend || s1.schematicNote, lang)}
                </div>
                <p class="step1-figure-legend">ⓘ ${esc(cs.panoramaLegend || s1.schematicLegend || '')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  // 2b. DEDICATED 8-CHAPTER DIRECTORY (#vertiefungen)
  const chapterDirectoryHtml = `
    <section class="band band-white chapter-directory-band" id="vertiefungen">
      <div class="sbb-erklaert-container">
        <div class="chapter-dir-header">
          <div>
            <div class="block-overline">${esc(ui.allChaptersOverline || 'VERTIEFUNGEN · ACHT KAPITEL')}</div>
            <h2>${esc(ui.allChaptersTitle || 'Alle acht Vertiefungskapitel im Überblick')}</h2>
            <p class="chapter-dir-lead">${esc(ui.allChaptersLead || '')}</p>
          </div>
          <div class="chapter-dir-progress" data-chapters-progress-wrap>
            <span class="chapter-progress-pill" data-chapters-progress-label data-template="${esc(ui.chaptersReadStatusLabel || '{n} von 8 Kapiteln gelesen')}">0 / 8</span>
            <button type="button" class="chapter-progress-reset" data-chapters-reset hidden>${esc(ui.chaptersResetLabel || 'Lesestatus zurücksetzen')}</button>
          </div>
        </div>
        <div class="chapter-dir-grid">
          ${data.modules.map(m => `
            <a class="chapter-dir-card" href="${esc(modHrefFn(m))}" data-chapter-link="${esc(m.id)}">
              <div class="chapter-dir-head">
                <span class="chapter-dir-nr">${esc(m.number)}</span>
                <h3>${esc(m.shortTitle)}</h3>
                <span class="chapter-read-pill" data-read-mark="${esc(m.id)}" hidden>✓ ${esc(ui.chapterReadBadge || 'Gelesen')}</span>
                <span class="chapter-dir-arrow" aria-hidden="true">→</span>
              </div>
              <p class="chapter-dir-summary">${esc(m.h1)}</p>
            </a>
          `).join('')}
        </div>
      </div>
    </section>
  `;

  // 6b. CENTRAL CANONICAL FAQ HUB (#fragen)
  const fh = data.faqHub;
  const faqFilters = Array.isArray(ui.faqFilters) ? ui.faqFilters : [];
  const catForFaqId = (fid) => faqFilters.find(f => Array.isArray(f.ids) && f.ids.includes(fid))?.id || 'other';
  const faqHubHtml = fh && Array.isArray(fh.items) && fh.items.length ? `
    <section class="band band-white faq-hub-band" id="fragen">
      <div class="sbb-erklaert-container">
        <div class="faq-hub-header">
          ${fh.overline ? `<div class="block-overline">${esc(fh.overline)}</div>` : ''}
          <h2>${esc(fh.title)}</h2>
          ${fh.intro ? `<p class="faq-hub-intro">${esc(fh.intro)}</p>` : ''}
          ${faqFilters.length ? `
            <div class="faq-filter-bar" role="group" aria-label="${esc(fh.title)}">
              ${faqFilters.map((f, idx) => `<button type="button" class="sbb-pill-btn faq-filter-btn ${idx === 0 ? 'is-active' : ''}" data-faq-filter="${esc(f.id)}" aria-pressed="${idx === 0 ? 'true' : 'false'}">${esc(f.label)}</button>`).join('')}
              <span class="faq-filter-meta">
                <span class="faq-filter-count" data-faq-count>${fh.items.length}/${fh.items.length}</span>
                <button type="button" class="sbb-pill-btn faq-expand-all-btn" data-faq-expand-all aria-expanded="false" data-expand-label="${esc(ui.expandAllFaqsLabel || 'Alle öffnen')}" data-collapse-label="${esc(ui.collapseAllFaqsLabel || 'Alle schliessen')}">${esc(ui.expandAllFaqsLabel || 'Alle öffnen')}</button>
              </span>
            </div>
          ` : ''}
        </div>
        <div class="faq-hub-grid">
          ${fh.items.map(item => {
            const targetMod = findMod(item.moduleId);
            const modHref = targetMod ? modHrefFn(targetMod) : `#${item.moduleId}`;
            const modLabel = targetMod ? `${targetMod.number} · ${targetMod.shortTitle}` : item.moduleId;
            const srcLinks = (item.sourceIds || [])
              .map(sid => {
                const s = sources?.[sid];
                if (!s) return '';
                const sTitle = s.title?.[lang] || s.title?.de || sid;
                const sLabel = s.shortTitle?.[lang] || s.shortTitle?.de || sTitle;
                return `<a class="faq-source-ref" href="#${esc(sid)}" title="${esc(sTitle)}">${esc(sLabel)} ↓</a>`;
              })
              .filter(Boolean)
              .join(' ');
            return `
              <article class="faq-hub-card" id="${esc(item.anchor)}" data-faq-cat="${esc(catForFaqId(item.id))}">
                ${item.stageLabel ? `<div class="faq-hub-meta"><span class="faq-hub-stage">${esc(item.stageLabel)}</span></div>` : ''}
                <h3>${esc(item.question)}</h3>
                <p class="faq-direct-answer">${esc(item.directAnswer)}</p>
                <details class="faq-deep-details">
                  <summary>${esc(ui.faqDetailsLabel || 'Einordnung & Quellen')}</summary>
                  <div class="faq-deep-body">
                    <p>${esc(item.deepening)}</p>
                    <div class="faq-deep-links">
                      ${targetMod ? `<a class="deep-dive-inline-jump" href="${esc(modHref)}">${esc(modLabel)} →</a>` : ''}
                      ${srcLinks}
                    </div>
                  </div>
                </details>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  ` : '';

  return entryHtml + panoramaHtml + chapterDirectoryHtml + faqHubHtml;
}
