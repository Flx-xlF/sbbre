/**
 * Minimal progressive enhancement controller (no idle/decorative animations).
 */
document.addEventListener('DOMContentLoaded', () => {
  initMobilePanoramaClones();
  initCasualStep2Zones();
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
      const keepZooms = slot.getAttribute('data-pano-mobile-zooms') === '1';
      const label = slot.getAttribute('data-pano-mobile-label') || '';
      const clone = master.cloneNode(true);
      clone.removeAttribute('data-panorama-scene');
      clone.setAttribute('data-story-stage', stage);
      clone.setAttribute('data-step2-zoom', '');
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
      if (!keepZooms) {
        clone.querySelectorAll('.pano-zoom-view').forEach(z => z.remove());
      }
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
        initCasualStep2Zones();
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

function initCasualStep2Zones() {
  const btns = document.querySelectorAll('[data-casual-zone-btn]');
  const overviewZones = document.querySelectorAll('[data-step2-overview-zone]');
  const views = document.querySelectorAll('[data-step2-view]');
  const panels = document.querySelectorAll('[data-step2-detail]');
  const stageLabels = document.querySelectorAll('[data-step2-stage-label], [data-pano-stage-caption]');
  const resetBtns = document.querySelectorAll('[data-step2-overview-btn]');
  const panoSvgs = document.querySelectorAll('[data-pano-zoom-host], [data-panorama-scene]');
  if (!btns.length) return;

  let activeId = 'overview';

  const setHoverZone = (id) => {
    if (!panoSvgs.length || activeId !== 'overview') {
      panoSvgs.forEach(s => s.classList.remove('has-hover-zone'));
      overviewZones.forEach(z => z.classList.remove('is-hovered'));
      btns.forEach(b => b.classList.remove('is-zone-hovered'));
      return;
    }
    panoSvgs.forEach(s => s.classList.toggle('has-hover-zone', Boolean(id)));
    overviewZones.forEach(z => z.classList.toggle('is-hovered', z.getAttribute('data-step2-overview-zone') === id));
    btns.forEach(b => b.classList.toggle('is-zone-hovered', b.getAttribute('data-casual-zone-btn') === id));
  };

  const selectZone = (id) => {
    const nextId = id || 'overview';
    activeId = nextId;
    setHoverZone(null);
    panoSvgs.forEach(s => {
      if (nextId !== 'overview' && s.hasAttribute('data-panorama-scene')) {
        s.setAttribute('data-story-stage', '4');
      }
      s.setAttribute('data-step2-zoom', nextId === 'overview' ? '' : nextId);
    });
    views.forEach(v => v.classList.toggle('is-active', v.getAttribute('data-step2-view') === nextId));
    btns.forEach(b => {
      const match = b.getAttribute('data-casual-zone-btn') === nextId;
      b.classList.toggle('is-selected', match);
      b.setAttribute('aria-pressed', String(match));
      b.setAttribute('aria-selected', String(match));
    });
    panels.forEach(p => {
      const match = p.getAttribute('data-step2-detail') === nextId;
      p.classList.toggle('is-active', match);
      if (match) p.removeAttribute('hidden');
      else p.setAttribute('hidden', '');
    });
    const beat4 = document.querySelector('[data-pano-beat="4"]');
    const activeBtn = nextId === 'overview'
      ? null
      : Array.from(btns).find(b => b.getAttribute('data-casual-zone-btn') === nextId);
    const activeTitle = activeBtn?.querySelector('h3')?.textContent?.trim() || '';
    stageLabels.forEach(el => {
      if (nextId === 'overview') {
        el.textContent = beat4?.getAttribute('data-stage-caption') || el.getAttribute('data-overview-label') || el.getAttribute('data-default-caption') || '';
      } else {
        el.textContent = activeTitle;
      }
    });
    resetBtns.forEach(btn => {
      if (nextId === 'overview') btn.setAttribute('hidden', '');
      else btn.removeAttribute('hidden');
    });
  };

  window.__resetStep2Zoom = () => {
    if (activeId !== 'overview') selectZone('overview');
  };

  btns.forEach(b => {
    if (b.dataset.bound === '1') return;
    b.dataset.bound = '1';
    const id = b.getAttribute('data-casual-zone-btn');
    b.addEventListener('click', () => selectZone(activeId === id ? 'overview' : id));
    b.addEventListener('mouseenter', () => setHoverZone(id));
    b.addEventListener('mouseleave', () => setHoverZone(null));
    b.addEventListener('focus', () => setHoverZone(id));
    b.addEventListener('blur', () => setHoverZone(null));
  });

  overviewZones.forEach(z => {
    if (z.dataset.bound === '1') return;
    z.dataset.bound = '1';
    const id = z.getAttribute('data-step2-overview-zone');
    z.addEventListener('click', () => {
      const hostSvg = z.closest('svg');
      if (hostSvg && hostSvg.getAttribute('data-story-stage') !== '4') return;
      selectZone(id);
    });
    z.addEventListener('mouseenter', () => {
      const hostSvg = z.closest('svg');
      if (hostSvg && hostSvg.getAttribute('data-story-stage') !== '4') return;
      setHoverZone(id);
    });
    z.addEventListener('mouseleave', () => setHoverZone(null));
    z.addEventListener('focus', () => setHoverZone(id));
    z.addEventListener('blur', () => setHoverZone(null));
    z.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        selectZone(id);
      }
    });
  });

  resetBtns.forEach(btn => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', () => selectZone('overview'));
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
    if (s !== '4' && typeof window.__resetStep2Zoom === 'function') {
      window.__resetStep2Zoom();
    }
    panoSvg.setAttribute('data-story-stage', s);
    if (scrubber) scrubber.style.setProperty('--pano-progress', s);
    beats.forEach(b => {
      const match = b.getAttribute('data-pano-beat') === s;
      b.classList.toggle('is-stage-active', match);
      if (match && captionEl && !panoSvg.getAttribute('data-step2-zoom')) {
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
