/**
 * Minimal progressive enhancement controller (no idle/decorative animations).
 */
document.addEventListener('DOMContentLoaded', () => {
  initMobilePanoramaClones();
  initCasualStep3Decision();
  initEvolvingPanorama();
  initDeepDiveHashAutoOpen();
  initFaqFilter();
  initInlineFaqChipDisclosure();
  initSceneSelector('[data-zone-btn]', 'data-zone-btn', 'data-zone', 'data-zone-summary', '[data-zone-readout]');
  initSceneSelector('[data-layer-btn]', 'data-layer-btn', 'data-layer', 'data-layer-summary', '[data-layer-readout]');
  initSceneSelector('[data-inst-btn]', 'data-inst-btn', 'data-inst', 'data-inst-summary', '[data-inst-readout]');
  initSceneSelector('[data-fin-btn]', 'data-fin-btn', 'data-fin', 'data-fin-summary', '[data-fin-readout]');
  initSceneSelector('[data-gov-btn]', 'data-gov-btn', 'data-gov', 'data-gov-summary', '[data-gov-readout]');
  initSceneSelector('[data-housing-btn]', 'data-housing-btn', 'data-housing', 'data-housing-summary', '[data-housing-readout]');
  initTabs('[data-arch-tab]', '[data-arch-panel]', 'data-arch-tab', 'data-arch-panel');
  initTimelineFilter();
  initScrollSpy();
  initReadingProgress();
  initTablistKeyboardNav();
  initChapterReadTracking();
  initChapterBackMemory();
  initChapterSwitcher();
  initFullReadMode();
  initPrintAutoExpand();
});

function initMobilePanoramaClones() {
  const master = document.querySelector('svg[data-panorama-scene]');
  const slots = document.querySelectorAll('[data-pano-mobile-slot]');
  if (!master || !slots.length) return;
  let hydrated = false;
  const hydrate = () => {
    if (hydrated) return;
    hydrated = true;
    slots.forEach(slot => {
      const stage = slot.getAttribute('data-pano-mobile-slot') || '1';
      const label = slot.getAttribute('data-pano-mobile-label') || '';
      const clone = master.cloneNode(true);
      clone.removeAttribute('data-panorama-scene');
      clone.setAttribute('data-story-stage', stage);
      clone.removeAttribute('data-step3-active');
      if (label) clone.setAttribute('aria-label', label);
      const uid = `mob-s${stage}`;
      clone.querySelectorAll('[id$="-pano"]').forEach(el => {
        el.id = el.id.replace(/-pano$/, `-${uid}`);
      });
      clone.querySelectorAll('[fill*="url(#"]').forEach(el => {
        const f = el.getAttribute('fill');
        if (f) el.setAttribute('fill', f.replace(/-pano\)/g, `-${uid})`));
      });
      slot.appendChild(clone);
    });
  };
  const mq = window.matchMedia('(max-width: 960px), (max-height: 580px), print');
  if (mq.matches) {
    hydrate();
  } else {
    const onTrigger = () => {
      if (mq.matches) {
        hydrate();
        initCasualStep3Decision();
      }
    };
    if (mq.addEventListener) mq.addEventListener('change', onTrigger);
    window.addEventListener('beforeprint', hydrate);
  }
}

function initSceneSelector(btnSelector, btnAttr, zoneAttr, summaryAttr, readoutSelector) {
  const buttons = document.querySelectorAll(btnSelector);
  const zones = document.querySelectorAll(`[${zoneAttr}]`);
  const readout = document.querySelector(readoutSelector);
  const parentSvg = zones.length ? zones[0].closest('svg') : null;
  if (!buttons.length) return;

  const defaultText = readout ? (readout.getAttribute('data-default-summary') || readout.textContent) : '';
  let activeId = null;

  const activate = (id) => {
    if (activeId === id) {
      activeId = null;
      if (parentSvg) parentSvg.classList.remove('has-selection');
      zones.forEach(z => z.classList.remove('is-selected'));
      buttons.forEach(b => b.setAttribute('aria-pressed', 'false'));
      if (readout && defaultText) readout.textContent = defaultText;
      return;
    }
    activeId = id;
    if (parentSvg) parentSvg.classList.add('has-selection');
    zones.forEach(z => z.classList.toggle('is-selected', z.getAttribute(zoneAttr) === id));
    buttons.forEach(b => {
      const match = b.getAttribute(btnAttr) === id;
      b.setAttribute('aria-pressed', String(match));
      if (match && readout) {
        const summary = b.getAttribute(summaryAttr);
        if (summary) readout.textContent = summary;
      }
    });
  };

  buttons.forEach(btn => btn.addEventListener('click', () => activate(btn.getAttribute(btnAttr))));
  zones.forEach(zone => {
    zone.addEventListener('click', () => activate(zone.getAttribute(zoneAttr)));
    zone.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        activate(zone.getAttribute(zoneAttr));
      }
    });
  });
}

function initReadoutButtons(btnSelector, summaryAttr, readoutSelector) {
  const buttons = document.querySelectorAll(btnSelector);
  const readout = document.querySelector(readoutSelector);
  const svgBadge = document.querySelector('[data-housing-svg-label]');
  if (!buttons.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      if (readout) readout.textContent = btn.getAttribute(summaryAttr) || '';
      if (svgBadge && btn.hasAttribute('data-housing-svg-text')) {
        svgBadge.textContent = btn.getAttribute('data-housing-svg-text');
      }
    });
  });
}

function initTabs(tabSelector, panelSelector, tabAttr, panelAttr) {
  const tabs = document.querySelectorAll(tabSelector);
  const panels = document.querySelectorAll(panelSelector);
  if (!tabs.length || !panels.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute(tabAttr);
      tabs.forEach(t => t.setAttribute('aria-selected', String(t === tab)));
      panels.forEach(p => {
        if (p.getAttribute(panelAttr) === target) p.removeAttribute('hidden');
        else p.setAttribute('hidden', '');
      });
    });
  });
}

function initTimelineFilter() {
  const buttons = document.querySelectorAll('[data-timeline-filter]');
  const items = document.querySelectorAll('[data-timeline-track]');
  const stage = buttons.length ? buttons[0].closest('[data-instrument="timeline-history"]') : null;
  const metroSvg = stage ? stage.querySelector('svg.sbb-scene') : null;
  if (!buttons.length || !items.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const track = btn.getAttribute('data-timeline-filter');
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      if (metroSvg) {
        if (track === 'all') metroSvg.removeAttribute('data-metro-filter');
        else metroSvg.setAttribute('data-metro-filter', track);
      }
      items.forEach(item => {
        if (track === 'all' || item.getAttribute('data-timeline-track') === track) {
          item.removeAttribute('hidden');
        } else {
          item.setAttribute('hidden', '');
        }
      });
    });
  });
}

function initScrollSpy() {
  const sections = document.querySelectorAll('section[id], article.module-section[id]');
  const railLinks = document.querySelectorAll('[data-rail-target]');
  if (!sections.length || !railLinks.length) return;

  const onScroll = () => {
    let currentId = '';
    sections.forEach(sec => {
      if (sec.getBoundingClientRect().top <= 160) currentId = sec.id;
    });
    railLinks.forEach(link => {
      link.classList.toggle('is-scroll-active', link.getAttribute('data-rail-target') === currentId);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initReadingProgress() {
  const bar = document.querySelector('[data-reading-progress]');
  if (!bar) return;

  const update = () => {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    bar.style.width = `${pct.toFixed(1)}%`;
  };

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}

function initTablistKeyboardNav() {
  const tablists = document.querySelectorAll('[role="tablist"]');
  tablists.forEach(list => {
    const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
    if (tabs.length < 2) return;
    list.addEventListener('keydown', (ev) => {
      const idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;
      let nextIdx = -1;
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') nextIdx = (idx + 1) % tabs.length;
      else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (ev.key === 'Home') nextIdx = 0;
      else if (ev.key === 'End') nextIdx = tabs.length - 1;
      if (nextIdx === -1) return;
      ev.preventDefault();
      tabs[nextIdx].focus();
    });
  });
}

function initEvolvingPanorama() {
  const panoSvg = document.querySelector('[data-panorama-scene]');
  const beats = Array.from(document.querySelectorAll('[data-pano-beat]'));
  const stageBtns = document.querySelectorAll('[data-pano-stage-btn]');
  const mobilePills = document.querySelectorAll('[data-pano-mob-pill]');
  const scrubber = document.querySelector('.panorama-scrubber');
  const captionEl = document.querySelector('[data-pano-stage-caption]');
  if (!panoSvg || !beats.length) return;

  let currentStage = null;
  let scrollLockUntil = 0;

  const setStage = (stageStr) => {
    const s = String(stageStr || '1');
    if (currentStage === s) return;
    currentStage = s;
    panoSvg.setAttribute('data-story-stage', s);
    if (scrubber) scrubber.style.setProperty('--pano-progress', s);
    beats.forEach(b => {
      const match = b.getAttribute('data-pano-beat') === s;
      b.classList.toggle('is-stage-active', match);
      if (match && captionEl) {
        captionEl.textContent = b.getAttribute('data-stage-caption') || '';
      }
    });
    stageBtns.forEach(btn => {
      const match = btn.getAttribute('data-pano-stage-btn') === s;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-selected', String(match));
    });
    mobilePills.forEach(pill => {
      pill.classList.toggle('is-active', pill.getAttribute('data-pano-mob-pill') === s);
    });
  };

  const updateActiveStageFromScroll = () => {
    if (Date.now() < scrollLockUntil) return;
    const focalY = window.innerHeight * 0.34;
    let bestBeat = beats[0];
    let bestDist = Infinity;

    for (const beat of beats) {
      const rect = beat.getBoundingClientRect();
      if (rect.top <= focalY && rect.bottom >= focalY) {
        bestBeat = beat;
        bestDist = 0;
        break;
      }
      const dist = rect.top > focalY ? rect.top - focalY : focalY - rect.bottom;
      if (dist < bestDist) {
        bestDist = dist;
        bestBeat = beat;
      }
    }

    const s = bestBeat ? bestBeat.getAttribute('data-pano-beat') : '1';
    if (s) setStage(s);
  };

  stageBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const s = btn.getAttribute('data-pano-stage-btn');
      const targetSel = btn.getAttribute('data-pano-target');
      scrollLockUntil = Date.now() + 750;
      setStage(s);
      if (targetSel) {
        const targetEl = document.querySelector(targetSel);
        if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  window.addEventListener('scroll', updateActiveStageFromScroll, { passive: true });
  window.addEventListener('resize', updateActiveStageFromScroll, { passive: true });
  updateActiveStageFromScroll();
}

function initCasualStep3Decision() {
  const steps = document.querySelectorAll('[data-step3-step]');
  const nodes = document.querySelectorAll('[data-step3-node]');
  const panoSvgs = document.querySelectorAll('[data-step3-host], [data-panorama-scene]');
  if (!steps.length || !nodes.length) return;

  let active = null;
  const select = (nr) => {
    active = active === nr ? null : nr;
    panoSvgs.forEach(s => {
      if (active) s.setAttribute('data-step3-active', active);
      else s.removeAttribute('data-step3-active');
    });
    steps.forEach(s => {
      const isMatch = s.getAttribute('data-step3-step') === active;
      s.classList.toggle('is-active', isMatch);
      s.setAttribute('aria-pressed', String(isMatch));
    });
    nodes.forEach(n => n.classList.toggle('is-active', n.getAttribute('data-step3-node') === active));
  };

  steps.forEach(s => {
    if (s.dataset.bound === '1') return;
    s.dataset.bound = '1';
    const nr = s.getAttribute('data-step3-step');
    s.addEventListener('click', () => select(nr));
    s.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        select(nr);
      }
    });
  });
  nodes.forEach(n => {
    if (n.dataset.bound === '1') return;
    n.dataset.bound = '1';
    const nr = n.getAttribute('data-step3-node');
    n.addEventListener('click', () => select(nr));
    n.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        select(nr);
      }
    });
  });
}

function initDeepDiveHashAutoOpen() {
  const openTargetById = (id) => {
    if (!id) return;
    const el = document.getElementById(id);
    if (!el) return;
    if (el.tagName === 'DETAILS') {
      el.setAttribute('open', '');
    } else {
      const parentDetails = el.closest('details[data-deep-dive]');
      if (parentDetails) parentDetails.setAttribute('open', '');
      const childDetails = el.querySelector('details.faq-deep-details');
      if (childDetails) childDetails.setAttribute('open', '');
    }
  };

  if (window.location.hash) openTargetById(window.location.hash.slice(1));

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    if (link.classList.contains('faq-stage-chip')) return;
    link.addEventListener('click', () => {
      const href = link.getAttribute('href');
      if (href && href.length > 1) openTargetById(href.slice(1));
    });
  });

  window.addEventListener('hashchange', () => {
    if (window.location.hash) openTargetById(window.location.hash.slice(1));
  });
}

function initFaqFilter() {
  const filterBtns = document.querySelectorAll('[data-faq-filter]');
  const cards = document.querySelectorAll('.faq-hub-card[data-faq-cat]');
  const countEl = document.querySelector('[data-faq-count]');
  const expandAllBtn = document.querySelector('[data-faq-expand-all]');
  if (!filterBtns.length || !cards.length) return;

  const syncExpandAllBtn = () => {
    if (!expandAllBtn) return;
    const visibleDetails = Array.from(cards)
      .filter(c => !c.hasAttribute('hidden'))
      .map(c => c.querySelector('details.faq-deep-details'))
      .filter(Boolean);
    const allOpen = visibleDetails.length > 0 && visibleDetails.every(d => d.hasAttribute('open'));
    expandAllBtn.setAttribute('aria-expanded', String(allOpen));
    expandAllBtn.classList.toggle('is-active', allOpen);
    expandAllBtn.textContent = allOpen
      ? (expandAllBtn.getAttribute('data-collapse-label') || 'Alle schliessen')
      : (expandAllBtn.getAttribute('data-expand-label') || 'Alle öffnen');
  };

  const totalCount = cards.length;
  const applyFilter = (cat) => {
    const nextCat = cat || 'all';
    let visibleCount = 0;
    filterBtns.forEach(btn => {
      const match = btn.getAttribute('data-faq-filter') === nextCat;
      btn.setAttribute('aria-pressed', String(match));
      btn.classList.toggle('is-active', match);
    });
    cards.forEach(card => {
      const show = nextCat === 'all' || card.getAttribute('data-faq-cat') === nextCat;
      if (show) {
        card.removeAttribute('hidden');
        visibleCount += 1;
      } else {
        card.setAttribute('hidden', '');
      }
    });
    if (countEl) {
      countEl.textContent = `${visibleCount}/${totalCount}`;
    }
    syncExpandAllBtn();
  };

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => applyFilter(btn.getAttribute('data-faq-filter')));
  });

  if (expandAllBtn) {
    expandAllBtn.addEventListener('click', () => {
      const willOpen = expandAllBtn.getAttribute('aria-expanded') !== 'true';
      cards.forEach(card => {
        if (card.hasAttribute('hidden')) return;
        const det = card.querySelector('details.faq-deep-details');
        if (!det) return;
        if (willOpen) det.setAttribute('open', '');
        else det.removeAttribute('open');
      });
      syncExpandAllBtn();
    });
  }

  cards.forEach(card => {
    const det = card.querySelector('details.faq-deep-details');
    if (det) det.addEventListener('toggle', syncExpandAllBtn);
  });

  const ensureHashVisible = (hashStr) => {
    if (!hashStr) return;
    const targetId = hashStr.replace(/^#/, '');
    if (!targetId.startsWith('frage-')) return;
    const targetCard = document.getElementById(targetId);
    if (targetCard && targetCard.hasAttribute('hidden')) {
      applyFilter('all');
    }
    const det = targetCard?.querySelector('.faq-deep-details');
    if (det && !det.open) det.open = true;
  };

  if (window.location.hash) ensureHashVisible(window.location.hash);
  window.addEventListener('hashchange', () => ensureHashVisible(window.location.hash));
  document.querySelectorAll('a[href^="#frage-"]').forEach(link => {
    if (link.classList.contains('faq-stage-chip')) return;
    link.addEventListener('click', () => ensureHashVisible(link.getAttribute('href')));
  });
}

function initInlineFaqChipDisclosure() {
  const rows = document.querySelectorAll('.faq-chip-row');
  if (!rows.length) return;

  rows.forEach(row => {
    const panel = row.nextElementSibling?.matches('[data-faq-inline-panel]')
      ? row.nextElementSibling
      : null;
    if (!panel) return;

    const chips = Array.from(row.querySelectorAll('.faq-stage-chip[href^="#frage-"]'));
    let activeAnchor = null;

    const closePanel = () => {
      activeAnchor = null;
      panel.setAttribute('hidden', '');
      panel.innerHTML = '';
      chips.forEach(c => {
        c.classList.remove('is-open');
        c.setAttribute('aria-expanded', 'false');
      });
    };

    chips.forEach(chip => {
      chip.addEventListener('click', (ev) => {
        const href = chip.getAttribute('href') || '';
        const anchorId = href.slice(1);
        const card = anchorId ? document.getElementById(anchorId) : null;
        if (!card) return;
        ev.preventDefault();

        if (activeAnchor === anchorId) {
          closePanel();
          return;
        }

        activeAnchor = anchorId;
        chips.forEach(c => {
          const isMatch = c === chip;
          c.classList.toggle('is-open', isMatch);
          c.setAttribute('aria-expanded', String(isMatch));
        });

        const title = card.querySelector('h3')?.textContent?.trim() || '';
        const direct = card.querySelector('.faq-direct-answer')?.textContent?.trim() || '';
        const deep = card.querySelector('.faq-deep-body p')?.textContent?.trim() || '';
        const linksHtml = card.querySelector('.faq-deep-links')?.innerHTML || '';

        panel.innerHTML = '';
        const head = document.createElement('div');
        head.className = 'faq-inline-head';
        const strong = document.createElement('strong');
        strong.textContent = title;
        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'faq-inline-close';
        closeBtn.setAttribute('aria-label', 'Close');
        closeBtn.textContent = '✕';
        closeBtn.addEventListener('click', () => {
          closePanel();
          chip.focus();
        });
        head.append(strong, closeBtn);
        panel.appendChild(head);

        if (direct) {
          const p1 = document.createElement('p');
          p1.className = 'faq-inline-direct';
          p1.textContent = direct;
          panel.appendChild(p1);
        }
        if (deep) {
          const p2 = document.createElement('p');
          p2.className = 'faq-inline-deep';
          p2.textContent = deep;
          panel.appendChild(p2);
        }
        if (linksHtml) {
          const linksDiv = document.createElement('div');
          linksDiv.className = 'faq-deep-links';
          linksDiv.innerHTML = linksHtml;
          panel.appendChild(linksDiv);
        }

        panel.removeAttribute('hidden');
      });
    });
  });
}


function initChapterReadTracking() {
  const STORAGE_KEY = 'sbb_erklaert_read_modules';
  const loadRead = () => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  };
  const saveRead = (list) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore storage errors
    }
  };

  let readList = loadRead();
  const currentArticle = document.querySelector('article.module-section[id^="M0"]');
  if (currentArticle) {
    const id = currentArticle.id;
    if (id && !readList.includes(id)) {
      readList = [...readList, id];
      saveRead(readList);
    }
  }

  const renderState = () => {
    const count = readList.length;
    document.querySelectorAll('[data-read-counter]').forEach(el => {
      el.textContent = `${count}/8`;
      if (count > 0) el.removeAttribute('hidden');
      else el.setAttribute('hidden', '');
    });
    document.querySelectorAll('[data-read-counter-inline]').forEach(el => {
      el.textContent = `(${count}/8)`;
    });
    document.querySelectorAll('[data-chapters-progress-label]').forEach(el => {
      const tpl = el.getAttribute('data-template') || '{n} / 8';
      el.textContent = tpl.replace('{n}', String(count));
    });
    document.querySelectorAll('[data-read-mark]').forEach(el => {
      const mid = el.getAttribute('data-read-mark');
      if (readList.includes(mid)) el.removeAttribute('hidden');
      else el.setAttribute('hidden', '');
    });
    document.querySelectorAll('[data-chapters-progress-wrap]').forEach(wrap => {
      wrap.removeAttribute('hidden');
    });
    document.querySelectorAll('[data-chapters-reset]').forEach(btn => {
      if (count > 0) btn.removeAttribute('hidden');
      else btn.setAttribute('hidden', '');
    });
  };

  document.querySelectorAll('[data-chapters-reset]').forEach(btn => {
    btn.addEventListener('click', () => {
      readList = [];
      saveRead(readList);
      renderState();
    });
  });

  renderState();
}

function initChapterBackMemory() {
  const RETURN_KEY = 'sbb_erklaert_return_anchor';
  document.querySelectorAll('[data-chapter-link]').forEach(link => {
    link.addEventListener('click', () => {
      const section = link.closest('[id]');
      if (section && section.id) {
        try {
          window.sessionStorage.setItem(RETURN_KEY, `#${section.id}`);
        } catch {
          // ignore
        }
      }
    });
  });

  const backLink = document.querySelector('[data-chapter-back-link]');
  if (backLink) {
    try {
      const saved = window.sessionStorage.getItem(RETURN_KEY);
      if (saved && saved.startsWith('#')) {
        const base = backLink.getAttribute('href').split('#')[0];
        backLink.setAttribute('href', `${base}${saved}`);
      }
    } catch {
      // ignore
    }
  }
}

function initChapterSwitcher() {
  const switcher = document.querySelector('[data-chapter-switcher]');
  if (!switcher) return;
  document.addEventListener('click', (ev) => {
    if (switcher.hasAttribute('open') && !switcher.contains(ev.target)) {
      switcher.removeAttribute('open');
    }
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && switcher.hasAttribute('open')) {
      switcher.removeAttribute('open');
      const sum = switcher.querySelector('summary');
      if (sum) sum.focus();
    }
  });
}

function initFullReadMode() {
  const EXPAND_KEY = 'sbb_erklaert_expand_all';
  const toggleBtn = document.querySelector('[data-full-read-toggle]');
  const faqExpandBtn = document.querySelector('[data-faq-expand-all]');

  const applyExpandState = (expanded) => {
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', String(expanded));
      toggleBtn.classList.toggle('is-active', expanded);
      toggleBtn.textContent = expanded
        ? (toggleBtn.getAttribute('data-collapse-label') || 'Details einklappen')
        : (toggleBtn.getAttribute('data-expand-label') || 'Alle Details ausklappen');
    }
    document.querySelectorAll('details.faq-deep-details, details[data-deep-dive]').forEach(det => {
      if (expanded) det.setAttribute('open', '');
      else if (det.classList.contains('faq-deep-details')) det.removeAttribute('open');
    });
    if (faqExpandBtn) {
      faqExpandBtn.setAttribute('aria-expanded', String(expanded));
      faqExpandBtn.classList.toggle('is-active', expanded);
      faqExpandBtn.textContent = expanded
        ? (faqExpandBtn.getAttribute('data-collapse-label') || 'Alle schliessen')
        : (faqExpandBtn.getAttribute('data-expand-label') || 'Alle öffnen');
    }
  };

  let isExpanded = false;
  try {
    isExpanded = window.localStorage.getItem(EXPAND_KEY) === '1';
  } catch {
    isExpanded = false;
  }
  if (isExpanded) applyExpandState(true);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      isExpanded = !isExpanded;
      try {
        window.localStorage.setItem(EXPAND_KEY, isExpanded ? '1' : '0');
      } catch {
        // ignore
      }
      applyExpandState(isExpanded);
    });
  }
}

function initPrintAutoExpand() {
  let openedForPrint = [];
  window.addEventListener('beforeprint', () => {
    openedForPrint = [];
    document.querySelectorAll('details.faq-deep-details, details[data-deep-dive]').forEach(det => {
      if (!det.hasAttribute('open')) {
        det.setAttribute('open', '');
        openedForPrint.push(det);
      }
    });
  });
  window.addEventListener('afterprint', () => {
    openedForPrint.forEach(det => det.removeAttribute('open'));
    openedForPrint = [];
  });
}
