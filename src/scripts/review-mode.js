// MS Word-Style Real-Time Collaborative Review Mode (Only bundled in REVIEW_MODE=1 builds)
const CONFIG = window.__SBB_REVIEW_CONFIG__ || { teamCode: 'SBB2026', firebaseConfig: null };

function normalizePagePath() {
  const m = window.location.pathname.match(/\/(de|fr|it)(\/[^?#]*)?/);
  if (!m) return '/';
  let sub = (m[2] || '/').replace(/index\.html$/, '');
  if (!sub.startsWith('/')) sub = '/' + sub;
  if (!sub.endsWith('/')) sub += '/';
  return `/${m[1]}${sub === '/' ? '/' : sub}`;
}

function detectLang() {
  const m = window.location.pathname.match(/\/(de|fr|it)(\/|$)/);
  return m ? m[1] : 'de';
}

function esc(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function uid() {
  return 'rv_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

// Inject header pill toggle
function initToggleButton(onActivate) {
  const actions = document.querySelector('.header-actions');
  if (!actions) return;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'rv-pill-toggle';
  btn.textContent = '💬 Review';
  btn.title = 'Review-Modus ein-/ausblenden';
  btn.addEventListener('click', () => {
    const url = new URL(window.location.href);
    if (document.body.classList.contains('rv-active')) {
      document.body.classList.toggle('rv-collapsed');
      btn.classList.toggle('is-on', !document.body.classList.contains('rv-collapsed'));
    } else {
      url.searchParams.set('review', '1');
      window.history.replaceState({}, '', url.toString());
      onActivate();
      btn.classList.add('is-on');
    }
  });
  actions.prepend(btn);
  return btn;
}

class LocalAdapter {
  constructor(pagePath) {
    this.pagePath = pagePath;
    this.key = 'sbb_review_comments_v1';
    this.modeLabel = 'Lokal (Browser)';
    this.isLive = false;
    this.uid = localStorage.getItem('rv_local_uid') || (() => {
      const id = uid();
      localStorage.setItem('rv_local_uid', id);
      return id;
    })();
  }
  _all() {
    try { return JSON.parse(localStorage.getItem(this.key) || '[]'); } catch { return []; }
  }
  _save(arr) { localStorage.setItem(this.key, JSON.stringify(arr)); }
  async connect(cb) {
    this.cb = cb;
    cb(this._all().filter(c => c.pagePath === this.pagePath));
    return () => {};
  }
  async addComment(doc) {
    const all = this._all();
    const item = { id: uid(), ...doc, authorUid: this.uid, createdAtMs: Date.now(), replies: [] };
    all.push(item);
    this._save(all);
    this.cb(all.filter(c => c.pagePath === this.pagePath));
  }
  async updateStatus(id, status, resolvedBy) {
    const all = this._all();
    const item = all.find(c => c.id === id);
    if (item) {
      item.status = status;
      item.resolvedBy = status === 'resolved' ? resolvedBy : null;
      item.resolvedAtMs = status === 'resolved' ? Date.now() : null;
      this._save(all);
      this.cb(all.filter(c => c.pagePath === this.pagePath));
    }
  }
  async addReply(commentId, reply) {
    const all = this._all();
    const item = all.find(c => c.id === commentId);
    if (item) {
      item.replies = item.replies || [];
      item.replies.push({ id: uid(), ...reply, authorUid: this.uid, createdAtMs: Date.now() });
      this._save(all);
      this.cb(all.filter(c => c.pagePath === this.pagePath));
    }
  }
  async deleteComment(id) {
    const all = this._all().filter(c => c.id !== id);
    this._save(all);
    this.cb(all.filter(c => c.pagePath === this.pagePath));
  }
}

class FirestoreAdapter {
  constructor(pagePath, cfg) {
    this.pagePath = pagePath;
    this.cfg = cfg;
    this.modeLabel = 'Live · Zürich';
    this.isLive = true;
    this.uid = null;
  }
  async connect(cb) {
    const base = 'https://www.gstatic.com/firebasejs/11.0.2';
    const [{ initializeApp }, { getAuth, signInAnonymously }, fs] = await Promise.all([
      import(`${base}/firebase-app.js`),
      import(`${base}/firebase-auth.js`),
      import(`${base}/firebase-firestore.js`)
    ]);
    this.fs = fs;
    const app = initializeApp(this.cfg.firebaseConfig);
    const auth = getAuth(app);
    const cred = await signInAnonymously(auth);
    this.uid = cred.user.uid;
    this.db = fs.getFirestore(app);

    const q = fs.query(
      fs.collection(this.db, 'review_comments'),
      fs.where('pagePath', '==', this.pagePath),
      fs.orderBy('createdAt', 'asc'),
      fs.limit(200)
    );
    const replyUnsubs = new Map();
    const commentsMap = new Map();
    const emit = () => cb(Array.from(commentsMap.values()));

    return fs.onSnapshot(q, (snap) => {
      const seen = new Set();
      snap.docs.forEach((d) => {
        seen.add(d.id);
        const existing = commentsMap.get(d.id) || { replies: [] };
        commentsMap.set(d.id, { id: d.id, ...d.data(), replies: existing.replies });
        if (!replyUnsubs.has(d.id)) {
          const rq = fs.query(fs.collection(this.db, 'review_comments', d.id, 'replies'), fs.orderBy('createdAt', 'asc'), fs.limit(50));
          replyUnsubs.set(d.id, fs.onSnapshot(rq, (rs) => {
            const cur = commentsMap.get(d.id);
            if (cur) {
              cur.replies = rs.docs.map(rd => ({ id: rd.id, ...rd.data() }));
              emit();
            }
          }));
        }
      });
      for (const id of Array.from(commentsMap.keys())) {
        if (!seen.has(id)) {
          commentsMap.delete(id);
          if (replyUnsubs.has(id)) { replyUnsubs.get(id)(); replyUnsubs.delete(id); }
        }
      }
      emit();
    });
  }
  async addComment(doc) {
    const fs = this.fs;
    await fs.addDoc(fs.collection(this.db, 'review_comments'), {
      ...doc,
      authorUid: this.uid,
      teamCode: this.cfg.teamCode || 'SBB2026',
      createdAt: fs.serverTimestamp()
    });
  }
  async updateStatus(id, status, resolvedBy) {
    const fs = this.fs;
    await fs.updateDoc(fs.doc(this.db, 'review_comments', id), {
      status,
      resolvedBy: status === 'resolved' ? resolvedBy : null,
      resolvedAt: status === 'resolved' ? fs.serverTimestamp() : null
    });
  }
  async addReply(commentId, reply) {
    const fs = this.fs;
    await fs.addDoc(fs.collection(this.db, 'review_comments', commentId, 'replies'), {
      ...reply,
      authorUid: this.uid,
      teamCode: this.cfg.teamCode || 'SBB2026',
      createdAt: fs.serverTimestamp()
    });
  }
  async deleteComment(id) {
    const fs = this.fs;
    await fs.deleteDoc(fs.doc(this.db, 'review_comments', id));
  }
}

// Clear & re-render all <mark class="rv-mark"> highlights on the page
function clearHighlights() {
  document.querySelectorAll('mark.rv-mark').forEach((mark) => {
    const parent = mark.parentNode;
    if (!parent) return;
    mark.querySelectorAll('.rv-mark-badge').forEach(b => b.remove());
    while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
    parent.removeChild(mark);
    parent.normalize();
  });
  document.querySelectorAll('.rv-svg-pin').forEach(p => p.remove());
}

function findTextRangeInRoot(root, exact, prefix, suffix) {
  if (!root || !exact) return null;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      if (node.parentElement && node.parentElement.closest('.rv-sidebar, .rv-modal-backdrop, .rv-float-btn, svg')) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes = [];
  let full = '';
  let n;
  while ((n = walker.nextNode())) {
    nodes.push({ node: n, start: full.length, end: full.length + n.nodeValue.length });
    full += n.nodeValue;
  }
  let idx = -1;
  if (prefix || suffix) {
    let pos = 0;
    while ((pos = full.indexOf(exact, pos)) !== -1) {
      const pMatch = !prefix || full.slice(Math.max(0, pos - prefix.length), pos) === prefix;
      const sMatch = !suffix || full.slice(pos + exact.length, pos + exact.length + suffix.length) === suffix;
      if (pMatch && sMatch) { idx = pos; break; }
      pos += 1;
    }
  }
  if (idx === -1) idx = full.indexOf(exact);
  if (idx === -1) return null;

  const endIdx = idx + exact.length;
  const startEntry = nodes.find(e => idx >= e.start && idx < e.end);
  const endEntry = nodes.find(e => endIdx > e.start && endIdx <= e.end);
  if (!startEntry || !endEntry) return null;
  const r = document.createRange();
  r.setStart(startEntry.node, idx - startEntry.start);
  r.setEnd(endEntry.node, endIdx - endEntry.start);
  return r;
}

function applyTextHighlight(range, nr, commentId, onSelect) {
  try {
    const mark = document.createElement('mark');
    mark.className = 'rv-mark';
    mark.dataset.rvId = commentId;
    if (range.startContainer === range.endContainer) {
      range.surroundContents(mark);
    } else {
      const frag = range.extractContents();
      mark.appendChild(frag);
      range.insertNode(mark);
    }
    const badge = document.createElement('span');
    badge.className = 'rv-mark-badge';
    badge.textContent = String(nr);
    mark.appendChild(badge);
    mark.addEventListener('click', (e) => { e.stopPropagation(); onSelect(commentId); });
  } catch { /* ignore cross-block edge cases */ }
}

function getSvgState(svg) {
  if (svg.hasAttribute('data-panorama-scene')) {
    const stage = svg.getAttribute('data-story-stage') || '1';
    const zoom = svg.getAttribute('data-step2-zoom') || '';
    return { kind: 'panorama', val: zoom ? `stage-${stage}:${zoom}` : `stage-${stage}` };
  }
  if (svg.classList.contains('iso-step1-svg')) {
    const btn = document.querySelector('[data-casual-step1-btn][aria-selected="true"]');
    return btn ? { kind: 'step1', val: btn.dataset.casualStep1Btn } : null;
  }
  if (svg.classList.contains('iso-step2-closeup')) {
    const btn = document.querySelector('[data-casual-zone-btn][aria-pressed="true"]');
    return btn ? { kind: 'step2', val: btn.dataset.casualZoneBtn } : { kind: 'step2', val: 'overview' };
  }
  return null;
}

function restoreSvgState(sceneState) {
  if (!sceneState) return;
  if (sceneState.kind === 'panorama' && sceneState.val) {
    const [stagePart, zoomPart] = String(sceneState.val).split(':');
    const stageNr = stagePart.replace('stage-', '');
    const stageBtn = document.querySelector(`[data-pano-stage-btn="${stageNr}"]`);
    if (stageBtn) stageBtn.click();
    if (zoomPart) {
      const zBtn = document.querySelector(`[data-casual-zone-btn="${zoomPart}"]`);
      if (zBtn && zBtn.getAttribute('aria-pressed') !== 'true') zBtn.click();
    } else if (typeof window.__resetStep2Zoom === 'function') {
      window.__resetStep2Zoom();
    }
  } else if (sceneState.kind === 'step1') {
    const btn = document.querySelector(`[data-casual-step1-btn="${sceneState.val}"]`);
    if (btn) btn.click();
  } else if (sceneState.kind === 'step2') {
    if (sceneState.val === 'overview') {
      const reset = document.querySelector('[data-step2-overview-btn]');
      if (reset && !reset.hidden) reset.click();
    } else {
      const btn = document.querySelector(`[data-casual-zone-btn="${sceneState.val}"]`);
      if (btn && btn.getAttribute('aria-pressed') !== 'true') btn.click();
    }
  }
}

async function startReviewMode() {
  if (document.body.classList.contains('rv-active')) return;
  if (CONFIG.teamCode) {
    const savedCode = sessionStorage.getItem('rv_team_code');
    if (savedCode !== CONFIG.teamCode) {
      const entered = window.prompt('Team-Review-Code eingeben (für interne Kommentare):', '');
      if (entered !== CONFIG.teamCode) return;
      sessionStorage.setItem('rv_team_code', entered);
    }
  }

  document.body.classList.add('rv-active');
  const pagePath = normalizePagePath();
  const lang = detectLang();
  let adapter = CONFIG.firebaseConfig ? new FirestoreAdapter(pagePath, CONFIG) : new LocalAdapter(pagePath);

  let comments = [];
  let activeTab = 'open';
  let pinMode = false;
  let authorName = localStorage.getItem('rv_author_name') || '';

  // Wrap SVGs for pins
  const svgs = Array.from(document.querySelectorAll('main svg'));
  svgs.forEach((svg, idx) => {
    if (!svg.parentElement.classList.contains('rv-svg-wrap')) {
      const wrap = document.createElement('div');
      wrap.className = 'rv-svg-wrap';
      svg.parentNode.insertBefore(wrap, svg);
      wrap.appendChild(svg);
    }
    svg.dataset.rvSvgIdx = String(idx);
  });

  // Build Sidebar
  const sidebar = document.createElement('aside');
  sidebar.className = 'rv-sidebar';
  sidebar.innerHTML = `
    <div class="rv-sidebar-head">
      <div class="rv-head-top">
        <strong>💬 Review-Kommentare</strong>
        <span class="rv-status-badge ${adapter.isLive ? 'is-live' : ''}">${esc(adapter.modeLabel)}</span>
      </div>
      <div class="rv-user-row">
        <input type="text" class="rv-input" data-rv-author placeholder="Ihr Name (z. B. Felix B.)" value="${esc(authorName)}">
        <button type="button" class="rv-btn" data-rv-collapse title="Ausblenden">✕</button>
      </div>
      <div class="rv-toolbar">
        <button type="button" class="rv-btn" data-rv-pin-toggle>📍 Grafik markieren</button>
        <button type="button" class="rv-btn" data-rv-export-md>📋 Markdown</button>
      </div>
      <div class="rv-tabs">
        <button type="button" class="rv-tab is-active" data-rv-tab="open">Offen (0)</button>
        <button type="button" class="rv-tab" data-rv-tab="resolved">Erledigt (0)</button>
      </div>
    </div>
    <div class="rv-list" data-rv-list></div>
    <div class="rv-sidebar-foot">
      <button type="button" class="rv-btn" data-rv-json-export>JSON Export</button>
      <label class="rv-btn" style="cursor:pointer;">JSON Import<input type="file" accept=".json" data-rv-json-import hidden></label>
    </div>
  `;
  document.body.appendChild(sidebar);

  const authorInput = sidebar.querySelector('[data-rv-author]');
  authorInput.addEventListener('input', () => {
    authorName = authorInput.value.trim();
    localStorage.setItem('rv_author_name', authorName);
  });

  sidebar.querySelector('[data-rv-collapse]').addEventListener('click', () => {
    document.body.classList.add('rv-collapsed');
  });

  const pinBtn = sidebar.querySelector('[data-rv-pin-toggle]');
  pinBtn.addEventListener('click', () => {
    pinMode = !pinMode;
    document.body.classList.toggle('rv-pin-mode', pinMode);
    pinBtn.classList.toggle('is-pin-active', pinMode);
    pinBtn.textContent = pinMode ? '📍 Klick auf Grafik…' : '📍 Grafik markieren';
  });

  sidebar.querySelectorAll('[data-rv-tab]').forEach(t => {
    t.addEventListener('click', () => {
      activeTab = t.dataset.rvTab;
      sidebar.querySelectorAll('[data-rv-tab]').forEach(x => x.classList.toggle('is-active', x === t));
      renderAll();
    });
  });

  sidebar.querySelector('[data-rv-export-md]').addEventListener('click', async () => {
    const open = comments.filter(c => c.status === 'open');
    const lines = [`# Review-Kommentare (${pagePath})`, ''];
    open.forEach((c, i) => {
      const target = c.type === 'svg'
        ? `Grafik #${(c.anchor?.svgIdx ?? 0) + 1}${c.anchor?.sceneState ? ` (${c.anchor.sceneState.val})` : ''}`
        : `«${c.anchor?.exact || ''}»`;
      lines.push(`${i + 1}. **${c.authorName}** · ${c.anchor?.containerId || 'Seite'} · ${target}`);
      lines.push(`   - ${c.body}`);
      (c.replies || []).forEach(r => lines.push(`   - *Antwort ${r.authorName}:* ${r.body}`));
    });
    await navigator.clipboard.writeText(lines.join('\n'));
    const b = sidebar.querySelector('[data-rv-export-md]');
    b.textContent = '✓ Kopiert';
    setTimeout(() => { b.textContent = '📋 Markdown'; }, 1600);
  });

  sidebar.querySelector('[data-rv-json-export]').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(comments, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `review-comments-${lang}.json`;
    a.click();
  });

  const jsonImport = sidebar.querySelector('[data-rv-json-import]');
  jsonImport.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const imported = JSON.parse(await file.text());
    for (const item of imported) {
      if (item.body && item.anchor) {
        await adapter.addComment({
          pagePath,
          lang,
          type: item.type || 'text',
          status: item.status || 'open',
          authorName: item.authorName || 'Import',
          body: item.body,
          anchor: item.anchor,
          resolvedAt: null,
          resolvedBy: null
        });
      }
    }
  });

  function openComposer(title, quotePreview, onSubmit) {
    const name = authorInput.value.trim() || window.prompt('Ihr Name für den Kommentar:', 'SBB Reviewer') || 'SBB Reviewer';
    authorName = name;
    authorInput.value = name;
    localStorage.setItem('rv_author_name', name);

    const bd = document.createElement('div');
    bd.className = 'rv-modal-backdrop';
    bd.innerHTML = `
      <div class="rv-modal">
        <h4>${esc(title)}</h4>
        <div class="rv-quote">${esc(quotePreview)}</div>
        <textarea data-rv-text placeholder="Ihr Feedback eingeben…"></textarea>
        <div style="display:flex;justify-content:flex-end;gap:0.5rem;">
          <button type="button" class="rv-btn" data-rv-cancel>Abbrechen</button>
          <button type="button" class="rv-btn is-primary" data-rv-save>Speichern</button>
        </div>
      </div>
    `;
    document.body.appendChild(bd);
    const ta = bd.querySelector('[data-rv-text]');
    ta.focus();
    bd.querySelector('[data-rv-cancel]').addEventListener('click', () => bd.remove());
    bd.querySelector('[data-rv-save]').addEventListener('click', async () => {
      const body = ta.value.trim();
      if (!body) return;
      const saveBtn = bd.querySelector('[data-rv-save]');
      saveBtn.disabled = true;
      saveBtn.textContent = 'Speichert…';
      try {
        await onSubmit(name, body);
        bd.remove();
      } catch (err) {
        saveBtn.disabled = false;
        saveBtn.textContent = 'Speichern';
        window.alert(`Fehler beim Speichern: ${err?.message || err}\n\nHinweis: Ist "Anonymous" unter Firebase Authentication → Sign-in method aktiviert?`);
      }
    });
  }

  // Text selection floating button
  let floatBtn = null;
  function removeFloatBtn() { if (floatBtn) { floatBtn.remove(); floatBtn = null; } }

  document.addEventListener('mouseup', () => {
    if (pinMode) return;
    setTimeout(() => {
      removeFloatBtn();
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || !sel.rangeCount) return;
      const range = sel.getRangeAt(0);
      const exact = sel.toString().trim();
      if (exact.length < 2 || exact.length > 400) return;
      const el = range.commonAncestorContainer.nodeType === 1 ? range.commonAncestorContainer : range.commonAncestorContainer.parentElement;
      if (!el || !el.closest('main') || el.closest('.rv-sidebar, .rv-modal-backdrop, svg')) return;

      const containerEl = el.closest('section[id], article[id], [data-deep-dive][id]') || document.querySelector('main');
      const detailsEl = el.closest('details[id]');
      const rect = range.getBoundingClientRect();
      floatBtn = document.createElement('button');
      floatBtn.type = 'button';
      floatBtn.className = 'rv-float-btn';
      floatBtn.textContent = '💬 Kommentieren';
      floatBtn.style.left = `${Math.max(12, window.scrollX + rect.left)}px`;
      floatBtn.style.top = `${Math.max(8, window.scrollY + rect.top - 36)}px`;
      document.body.appendChild(floatBtn);

      floatBtn.addEventListener('mousedown', (e) => e.preventDefault());
      floatBtn.addEventListener('click', () => {
        const textBefore = (range.startContainer.nodeValue || '').slice(Math.max(0, range.startOffset - 24), range.startOffset);
        const textAfter = (range.endContainer.nodeValue || '').slice(range.endOffset, range.endOffset + 24);
        removeFloatBtn();
        openComposer('Textstelle kommentieren', `«${exact}»`, async (name, body) => {
          await adapter.addComment({
            pagePath,
            lang,
            type: 'text',
            status: 'open',
            authorName: name,
            body,
            anchor: {
              containerId: containerEl?.id ? `#${containerEl.id}` : 'main',
              detailsId: detailsEl?.id ? `#${detailsEl.id}` : null,
              exact,
              prefix: textBefore,
              suffix: textAfter
            },
            resolvedAt: null,
            resolvedBy: null
          });
        });
      });
    }, 10);
  });

  // SVG click pinning
  svgs.forEach((svg, idx) => {
    svg.addEventListener('click', (e) => {
      if (!pinMode) return;
      e.preventDefault();
      e.stopPropagation();
      const rect = svg.getBoundingClientRect();
      const xPct = +(((e.clientX - rect.left) / rect.width) * 100).toFixed(2);
      const yPct = +(((e.clientY - rect.top) / rect.height) * 100).toFixed(2);
      const sceneState = getSvgState(svg);
      const containerEl = svg.closest('section[id], article[id]') || document.querySelector('main');
      pinMode = false;
      document.body.classList.remove('rv-pin-mode');
      pinBtn.classList.remove('is-pin-active');
      pinBtn.textContent = '📍 Grafik markieren';

      openComposer('Grafik kommentieren', `📍 Grafik #${idx + 1}${sceneState ? ` (${sceneState.val})` : ''} · ${xPct}%, ${yPct}%`, async (name, body) => {
        await adapter.addComment({
          pagePath,
          lang,
          type: 'svg',
          status: 'open',
          authorName: name,
          body,
          anchor: {
            containerId: containerEl?.id ? `#${containerEl.id}` : 'main',
            svgIdx: idx,
            sceneState,
            xPct,
            yPct
          },
          resolvedAt: null,
          resolvedBy: null
        });
      });
    }, true);
  });

  function focusComment(c) {
    if (c.anchor?.detailsId) {
      const det = document.querySelector(c.anchor.detailsId);
      if (det) det.open = true;
    }
    if (c.type === 'svg') {
      restoreSvgState(c.anchor?.sceneState);
      const pin = document.querySelector(`.rv-svg-pin[data-rv-id="${c.id}"]`);
      const svg = svgs[c.anchor?.svgIdx ?? 0];
      if (svg) svg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (pin) {
        pin.classList.add('is-pulse');
        setTimeout(() => pin.classList.remove('is-pulse'), 1800);
      }
    } else {
      const mark = document.querySelector(`mark.rv-mark[data-rv-id="${c.id}"]`);
      if (mark) {
        mark.scrollIntoView({ behavior: 'smooth', block: 'center' });
        mark.classList.add('is-pulse');
        setTimeout(() => mark.classList.remove('is-pulse'), 1800);
      }
    }
  }

  function renderAll() {
    clearHighlights();
    const open = comments.filter(c => c.status === 'open');
    const resolved = comments.filter(c => c.status === 'resolved');
    sidebar.querySelector('[data-rv-tab="open"]').textContent = `Offen (${open.length})`;
    sidebar.querySelector('[data-rv-tab="resolved"]').textContent = `Erledigt (${resolved.length})`;

    // Render marks & pins for open comments
    open.forEach((c, idx) => {
      const nr = idx + 1;
      if (c.type === 'text') {
        const root = document.querySelector(c.anchor?.containerId || 'main') || document.querySelector('main');
        const range = findTextRangeInRoot(root, c.anchor?.exact, c.anchor?.prefix, c.anchor?.suffix);
        if (range) applyTextHighlight(range, nr, c.id, () => focusComment(c));
      } else if (c.type === 'svg') {
        const svg = svgs[c.anchor?.svgIdx ?? 0];
        if (svg && svg.parentElement) {
          const pin = document.createElement('button');
          pin.type = 'button';
          pin.className = 'rv-svg-pin';
          pin.dataset.rvId = c.id;
          pin.textContent = String(nr);
          pin.style.left = `${c.anchor.xPct}%`;
          pin.style.top = `${c.anchor.yPct}%`;
          pin.title = `${c.authorName}: ${c.body}`;
          pin.addEventListener('click', (e) => { e.stopPropagation(); focusComment(c); });
          svg.parentElement.appendChild(pin);
        }
      }
    });

    const listEl = sidebar.querySelector('[data-rv-list]');
    const visible = activeTab === 'open' ? open : resolved;
    if (!visible.length) {
      listEl.innerHTML = `<div class="rv-empty">${activeTab === 'open' ? 'Keine offenen Kommentare auf dieser Seite.' : 'Noch keine erledigten Kommentare.'}</div>`;
      return;
    }

    listEl.innerHTML = visible.map((c, idx) => {
      const nr = activeTab === 'open' ? idx + 1 : '✓';
      const quote = c.type === 'svg'
        ? `📍 Grafik #${(c.anchor?.svgIdx ?? 0) + 1}${c.anchor?.sceneState ? ` (${c.anchor.sceneState.val})` : ''}`
        : `«${c.anchor?.exact || ''}»`;
      const isMine = adapter.uid && c.authorUid === adapter.uid;
      return `
        <article class="rv-card ${c.status === 'resolved' ? 'is-resolved' : ''}" data-rv-card="${esc(c.id)}">
          <div class="rv-card-head">
            <span class="rv-nr">${nr}</span>
            <span class="rv-meta"><strong>${esc(c.authorName)}</strong> · ${esc(c.anchor?.containerId || '')}</span>
          </div>
          <div class="rv-quote">${esc(quote)}</div>
          <p class="rv-body">${esc(c.body)}</p>
          <div class="rv-card-actions">
            ${c.status === 'open'
              ? `<button type="button" class="rv-btn is-primary" data-rv-resolve="${esc(c.id)}">✓ Erledigt</button>`
              : `<button type="button" class="rv-btn" data-rv-reopen="${esc(c.id)}">↺ Wieder öffnen</button>`}
            <button type="button" class="rv-btn" data-rv-reply-toggle="${esc(c.id)}">Antworten</button>
            ${isMine ? `<button type="button" class="rv-btn is-danger" data-rv-del="${esc(c.id)}">Löschen</button>` : ''}
          </div>
          ${(c.replies && c.replies.length) ? `
            <div class="rv-replies">
              ${c.replies.map(r => `<div class="rv-reply-item"><strong>${esc(r.authorName)}:</strong> ${esc(r.body)}</div>`).join('')}
            </div>
          ` : ''}
          <form class="rv-reply-form" data-rv-reply-form="${esc(c.id)}" hidden>
            <input type="text" class="rv-input" placeholder="Antwort…" required>
            <button type="submit" class="rv-btn is-primary">Senden</button>
          </form>
        </article>
      `;
    }).join('');

    listEl.querySelectorAll('[data-rv-card]').forEach(card => {
      const id = card.dataset.rvCard;
      card.addEventListener('click', (e) => {
        if (e.target.closest('button, input, form')) return;
        const c = comments.find(x => x.id === id);
        if (c) focusComment(c);
      });
    });
    listEl.querySelectorAll('[data-rv-resolve]').forEach(btn => {
      btn.addEventListener('click', () => adapter.updateStatus(btn.dataset.rvResolve, 'resolved', authorInput.value.trim() || 'Reviewer'));
    });
    listEl.querySelectorAll('[data-rv-reopen]').forEach(btn => {
      btn.addEventListener('click', () => adapter.updateStatus(btn.dataset.rvReopen, 'open', null));
    });
    listEl.querySelectorAll('[data-rv-del]').forEach(btn => {
      btn.addEventListener('click', () => adapter.deleteComment(btn.dataset.rvDel));
    });
    listEl.querySelectorAll('[data-rv-reply-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const f = listEl.querySelector(`[data-rv-reply-form="${btn.dataset.rvReplyToggle}"]`);
        if (f) { f.hidden = !f.hidden; if (!f.hidden) f.querySelector('input').focus(); }
      });
    });
    listEl.querySelectorAll('[data-rv-reply-form]').forEach(form => {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const inp = form.querySelector('input');
        const body = inp.value.trim();
        if (!body) return;
        await adapter.addReply(form.dataset.rvReplyForm, { authorName: authorInput.value.trim() || 'Reviewer', body });
      });
    });
  }

  try {
    await adapter.connect((next) => {
      comments = next;
      renderAll();
    });
  } catch (err) {
    console.warn('Firestore connection failed, falling back to LocalAdapter:', err);
    adapter = new LocalAdapter(pagePath);
    const badge = sidebar.querySelector('.rv-status-badge');
    if (badge) {
      badge.classList.remove('is-live');
      badge.textContent = 'Lokal (Fallback)';
      badge.title = err?.message || 'Anonymous Auth in Firebase Console aktivieren';
    }
    await adapter.connect((next) => {
      comments = next;
      renderAll();
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = initToggleButton(() => {
    sessionStorage.setItem('rv_session_active', '1');
    startReviewMode();
  });
  const rvParam = new URLSearchParams(window.location.search).get('review');
  if (rvParam === '0' || rvParam === 'false') {
    sessionStorage.removeItem('rv_session_active');
  } else if (rvParam === '1' || rvParam === 'true' || sessionStorage.getItem('rv_session_active') === '1') {
    sessionStorage.setItem('rv_session_active', '1');
    startReviewMode();
    if (toggleBtn) toggleBtn.classList.add('is-on');
  }
});
