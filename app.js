/* Celine's Digital Guide — app logic
   - Content files call GUIDE.addModule / GUIDE.addTasks / GUIDE.addPage.
   - Pages are chosen by the part of the address after "#", e.g. #/lesson/m1-zones.
   - Progress and text size are saved in this browser (localStorage). */

const GUIDE = { modules: [], tasks: [], pages: {} };
GUIDE.addModule = m => GUIDE.modules.push(m);
GUIDE.addTasks = list => GUIDE.tasks.push(...list);
GUIDE.addPage = (id, p) => { GUIDE.pages[id] = p; };
GUIDE.setLevels = list => { GUIDE.levels = list; };
// Lesson ids that were renamed or retired: old links go here instead.
const LESSON_ALIASES = { 's-where': 'f-keep-visit' };

/* Build the learning path (levels.js) out of the lessons in all content files. Runs once, after everything loads. */
function applyLevels() {
  if (!GUIDE.levels || GUIDE.levelsApplied) return;
  const pool = {};
  GUIDE.modules.forEach(m => m.lessons.forEach(l => { pool[l.id] = l; }));
  GUIDE.modules = GUIDE.levels.map((lv, i) => ({
    id: 'level-' + (i + 1), title: lv.title, intro: lv.intro,
    lessons: Object.entries(lv.lessons).map(([id, big]) => {
      if (!pool[id]) { console.warn('levels.js: no lesson called', id); return null; }
      return { ...pool[id], big };
    }).filter(Boolean),
  }));
  GUIDE.levelsApplied = true;
}

/* ── Saved state (wrapped: storage can be unavailable) ── */
const store = {
  get(k, d) { try { const v = localStorage.getItem('celine.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('celine.' + k, JSON.stringify(v)); } catch (e) {} }
};

function allLessons() {
  const out = [];
  GUIDE.modules.forEach((m, mi) => m.lessons.forEach((l, li) => out.push({ ...l, module: m, mi, li })));
  return out;
}
function findLesson(id) { return allLessons().find(l => l.id === id); }
function doneSet() { return store.get('done', {}); }
function isDone(id) { return !!doneSet()[id]; }
function setDone(id, v) { const d = doneSet(); if (v) d[id] = true; else delete d[id]; store.set('done', d); }
function nextLesson() {
  const list = allLessons();
  return list.find(l => !isDone(l.id)) || null;
}
/* Where to send her when she taps "Continue": the part she stopped on, if that lesson isn't finished. */
function continueTarget() {
  const pos = store.get('pos', null);
  if (pos && findLesson(pos.id) && !isDone(pos.id)) return { lesson: findLesson(pos.id), page: pos.page || 1 };
  const nl = nextLesson();
  return nl ? { lesson: nl, page: 1 } : null;
}

/* Split a lesson into short, one-screen parts: a new part starts at each heading,
   or when a part is getting long. A picture's numbered key always stays with its picture. */
const PAGE_CACHE = {};
function lessonPages(l) {
  if (PAGE_CACHE[l.id]) return PAGE_CACHE[l.id];
  const box = document.createElement('div');
  box.innerHTML = l.html;
  const pages = [[]];
  let words = 0;
  const wc = el => (el.textContent || '').trim().split(/\s+/).filter(Boolean).length;
  [...box.childNodes].forEach(node => {
    if (node.nodeType === 3) { if (!node.textContent.trim()) return; const p = document.createElement('p'); p.textContent = node.textContent; node = p; }
    if (node.nodeType !== 1) return;
    const cur = pages[pages.length - 1];
    const isHeading = node.tagName === 'H4' || node.classList.contains('part');
    const sticky = node.classList.contains('mock-legend') || node.classList.contains('practice-picture-note');
    const prev = cur[cur.length - 1];
    const prevIsHeading = prev && (prev.tagName === 'H4' || prev.classList.contains('part'));
    const hasContent = cur.some(n => !(n.tagName === 'H4' || n.classList.contains('part')));
    if (hasContent && !sticky && !prevIsHeading && (isHeading || words + wc(node) > 260)) { pages.push([]); words = 0; }
    pages[pages.length - 1].push(node);
    words += wc(node);
  });
  // Fold tiny parts (a sentence or two, no picture or question) into a neighbor, so parts don't feel choppy
  const wordsIn = nodes => nodes.reduce((n, el) => n + wc(el), 0);
  const hasMedia = nodes => nodes.some(el => el.matches('.quiz,.spot,.diagram,table,.browser-mockup,.win-desktop,.win-window,.iphone,.pattern-card,.compare,.tab-container') || el.querySelector('.quiz,.spot,.diagram,table,.browser-mockup,.win-desktop,.win-window,.iphone,.pattern-card,.compare,.tab-container'));
  for (let k = 0; k < pages.length && pages.length > 1; k++) {
    if (wordsIn(pages[k]) >= 40 || hasMedia(pages[k])) continue;
    if (k < pages.length - 1 && wordsIn(pages[k]) + wordsIn(pages[k + 1]) <= 320) { pages[k + 1] = pages[k].concat(pages[k + 1]); pages.splice(k, 1); k--; }
    else if (k > 0) { pages[k - 1] = pages[k - 1].concat(pages[k]); pages.splice(k, 1); k--; }
  }
  PAGE_CACHE[l.id] = pages.map(nodes => nodes.map(n => n.outerHTML).join('\n'));
  return PAGE_CACHE[l.id];
}
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

/* ── Text size ── */
const SIZES = [18, 20, 22, 25, 28, 32];
function applySize() {
  const i = store.get('size', 1);
  document.documentElement.style.fontSize = SIZES[i] + 'px';
  document.documentElement.classList.toggle('big-text', i >= 3);   // phones: stack Asher under his bubble
}
function changeSize(delta) {
  let i = store.get('size', 1) + delta;
  i = Math.max(0, Math.min(SIZES.length - 1, i));
  store.set('size', i); applySize();
}

/* ── Read aloud (uses the browser's built-in voice) ── */
function stopReading() { if ('speechSynthesis' in window) speechSynthesis.cancel(); updateReadBtn(false); }
function updateReadBtn(on) {
  const b = document.getElementById('read-btn');
  if (b) b.innerHTML = on ? '&#9209;&#65039; Stop reading' : '&#128266; Read this page to me';
}
function readPage() {
  if (!('speechSynthesis' in window)) { alertBox('Sorry — this browser cannot read out loud.'); return; }
  if (speechSynthesis.speaking) { stopReading(); return; }
  const area = document.querySelector('[data-readable]');
  if (!area) return;
  const clone = area.cloneNode(true);
  clone.querySelectorAll('.browser-mockup,.win-desktop,.win-window,.iphone,.ios-cc,.spot-screen,.mock-marker,.practice-picture-note,.quiz-options,.quiz-feedback,.spot-msg,.spot-actions,.lesson-nav,button,.portal-login').forEach(e => e.remove());
  const title = (document.querySelector('.page h1') || {}).innerText || '';
  const text = title + '. ' + clone.innerText.replace(/\s+/g, ' ');
  const chunks = text.match(/[^.!?]+[.!?]*/g) || [text];
  const voices = speechSynthesis.getVoices().filter(v => v.lang && v.lang.startsWith('en'));
  const voice = voices.find(v => /Samantha|Natural|Google US English|Aria|Jenny/i.test(v.name)) || voices[0];
  chunks.forEach((c, i) => {
    const u = new SpeechSynthesisUtterance(c.trim());
    u.rate = 0.88; if (voice) u.voice = voice;
    if (i === chunks.length - 1) u.onend = () => updateReadBtn(false);
    speechSynthesis.speak(u);
  });
  updateReadBtn(true);
}
function alertBox(msg) {
  const d = document.createElement('div');
  d.className = 'tip-box'; d.innerHTML = '<p>' + esc(msg) + '</p>';
  document.querySelector('.page').prepend(d);
}

/* ── Views ── */
const app = () => document.getElementById('app');

function viewHome() {
  const list = allLessons();
  const doneCount = list.filter(l => isDone(l.id)).length;
  const firstVisit = doneCount === 0 && !store.get('pos', null);
  if (firstVisit) {
    const first = list[0];
    return `<div class="page welcome">
      <h1 style="text-align:center">Welcome, Celine!</h1>
      ${asherSays('wave', `<strong>Hi Mom!</strong> I made this guide just for you. Each lesson takes about 5 minutes. There's no rush, and you can't break anything. I'll be here the whole way.`, { size: 220, cls: 'big' })}
      <a class="big-start" href="#/lesson/${first.id}">Start my first lesson &#8594;</a>
      <p style="text-align:center;margin-top:30px"><a href="#/howto">Or, if you're stuck on something right now: How do I&hellip;?</a></p>
    </div>`;
  }
  const c = continueTarget();
  const lv = c ? c.lesson.mi + 1 : GUIDE.modules.length;
  return `
  <div class="page">
    <h1>Welcome back, Celine!</h1>
    ${asherSays('wave', c ? `Hi Mom! Ready for the next one? It's waiting for you below.` : `Hi Mom! You finished every lesson. I'm so proud of you!`, { size: 140 })}
    ${c ? `<a class="next-card" href="#/lesson/${c.lesson.id}${c.page > 1 ? '/' + c.page : ''}">
        <span class="nc-label">${c.page > 1 ? 'Pick up where you left off' : 'Your next lesson'}</span>
        <span class="nc-title">${esc(c.lesson.title)}</span>
        <span class="nc-where">Level ${lv} of ${GUIDE.modules.length}: ${esc(c.lesson.module.title)} &middot; lesson ${c.lesson.li + 1} of ${c.lesson.module.lessons.length}</span>
        <span class="nc-go">Continue &#8594;</span>
      </a>`
      : `<div class="next-card"><span class="nc-title">&#127881; You've finished every lesson!</span><span class="nc-where">You can visit any lesson again from the list.</span></div>`}
    <div class="home-more">
      <a class="bar-btn" href="#/howto">&#128269; How do I&hellip;? (quick help)</a>
      <a class="bar-btn" href="#/learn">&#128203; All my lessons</a>
      <a class="bar-btn" href="#/help">&#128222; Help &amp; who to call</a>
      <a class="bar-btn" href="#/accounts">&#128273; My websites</a>
    </div>
    <p style="margin-top:28px;font-size:0.95rem"><a href="#/family">For family: setting up this guide</a></p>
  </div>`;
}

function viewLearn() {
  const c = continueTarget();
  const curLevel = c ? c.lesson.mi : -1;
  const mods = GUIDE.modules.map((m, mi) => {
    const done = m.lessons.filter(l => isDone(l.id)).length;
    const allDone = done === m.lessons.length;
    const items = m.lessons.map(l => {
      const d = isDone(l.id), n = c && c.lesson.id === l.id;
      return `<a class="lesson-link ${d ? 'done' : ''} ${n ? 'next' : ''}" href="#/lesson/${l.id}">
        <span class="check">${d ? '&#10003;' : ''}</span><span>${esc(l.title)}</span>
        ${n ? '<span class="next-tag">Up next &#8594;</span>' : ''}</a>`;
    }).join('');
    const status = allDone ? '&#10003; Finished' : mi === curLevel ? 'You are here' : mi > curLevel ? 'Coming up' : `${done} of ${m.lessons.length} done`;
    return `<details class="mod-card level ${mi === curLevel ? 'current' : ''}" id="level-${mi + 1}" open>
      <summary><span class="lvl-num">Level ${mi + 1}</span><span class="lvl-title">${esc(m.title)}</span><span class="lvl-status">${status}</span></summary>
      <div class="mod-intro">${m.intro}</div>
      ${items}
    </details>`;
  }).join('');
  const side = GUIDE.modules.map((m, mi) => {
    const allDone = m.lessons.every(l => isDone(l.id));
    return `<button class="side-level ${mi === curLevel ? 'current' : ''}" data-action="jump-level" data-level="${mi + 1}">
      <span class="sl-num">${allDone ? '&#10003;' : mi + 1}</span><span class="sl-title">${esc(m.title)}</span></button>`;
  }).join('');
  return `<div class="page learn-page">
    <h1>All My Lessons</h1>
    <p class="lead">The lessons go in order, each one building on the last. Click <strong>Collapse</strong> to hide a level's lessons, or <strong>Expand</strong> to show them again.</p>
    <div class="learn-layout">
      <nav class="level-side" aria-label="Jump to a level">
        <div class="side-head">Jump to a level</div>
        ${side}
      </nav>
      <div class="learn-main">${mods}</div>
    </div>
  </div>`;
}

function viewLesson(id, pageArg) {
  const list = allLessons();
  const idx = list.findIndex(l => l.id === id);
  if (idx < 0) return viewNotFound();
  const l = list[idx], prev = list[idx - 1], next = list[idx + 1];
  const pages = lessonPages(l);
  const page = Math.min(Math.max(parseInt(pageArg, 10) || 1, 1), pages.length);
  const last = page === pages.length;
  if (!isDone(id)) store.set('pos', { id, page });
  const dots = pages.length > 1 ? `<div class="part-dots" aria-label="Part ${page} of ${pages.length}">${pages.map((_, i) => `<span class="${i + 1 < page ? 'past' : i + 1 === page ? 'now' : ''}"></span>`).join('')}<span class="part-label">Part ${page} of ${pages.length}</span></div>` : '';
  const back = page > 1 ? `<a class="bar-btn" href="#/lesson/${id}/${page - 1}">&#8592; Back</a>`
    : prev ? `<a class="bar-btn" href="#/lesson/${prev.id}">&#8592; Previous lesson</a>` : `<a class="bar-btn" href="#/">&#8592; Home</a>`;
  const fwd = !last ? `<a class="bar-btn primary go-next" href="#/lesson/${id}/${page + 1}">Next part &#8594;</a>`
    : `<button class="bar-btn primary go-next" data-action="done-next" data-id="${id}" data-next="${next ? next.id : ''}">&#10003; Done! ${next ? 'Next lesson &#8594;' : 'Back to my lessons'}</button>`;
  return `<div class="page">
    <a class="back-to-list" href="#/learn"><span class="btl-arrow" aria-hidden="true">&#8592;</span> See all my lessons</a>
    <div class="crumb">Level ${l.mi + 1}: ${esc(l.module.title)} &middot; Lesson ${l.li + 1} of ${l.module.lessons.length}</div>
    <h1>${esc(l.title)}</h1>
    ${dots}
    ${page === 1 && l.big ? asherSays(['present', 'pointup', 'hips', 'point'][idx % 4], esc(l.big), { label: 'The big idea', size: 150, cls: 'idea' }) : ''}
    <div class="readbar"><button class="bar-btn" id="read-btn" data-action="read">&#128266; Read this page to me</button></div>
    <div class="lesson-body" data-readable>${pages[page - 1]}</div>
    ${last && page > 1 ? asherSays(['cheer', 'clap', 'jump'][idx % 3], next ? `That's the last part, Mom! Tap <strong>Done</strong> when you're ready.` : `You reached the very last lesson. Wonderful!`, { size: 120, cls: 'cheer' }) : ''}
    <div class="lesson-nav">${back}${fwd}</div>
    <p class="bottom-back"><a class="back-to-list" href="#/learn"><span class="btl-arrow" aria-hidden="true">&#8592;</span> See all my lessons</a></p>
    ${isDone(id) ? `<p class="done-note">&#10003; You've finished this lesson before. Visit it again any time.</p>` : ''}
  </div>`;
}

function taskLink(t) { return `<a class="task-link" href="#/howto/${t.id}"><span class="t-icon">${t.icon}</span><span>${esc(t.title)}</span></a>`; }
function renderTaskResults(q) {
  const box = document.getElementById('task-results');
  if (!box) return;
  const m = q && q.trim() ? taskMatches(q) : null;
  const everything = () => {
    const groups = [...new Set(GUIDE.tasks.map(t => t.group))];
    return groups.map(g => `<div class="task-group"><h2>${esc(g)}</h2><div class="task-list">${GUIDE.tasks.filter(t => t.group === g).map(taskLink).join('')}</div></div>`).join('');
  };
  if (!m) { box.innerHTML = everything(); return; }
  let h = '';
  if (m.tasks.length) h += `<div class="task-group"><h2>Here's what might help</h2><div class="task-list">${m.tasks.map(taskLink).join('')}</div></div>`;
  if (m.lessons.length) h += `<div class="task-group"><h2>Lessons that explain this</h2><div class="task-list">${m.lessons.map(l => `<a class="task-link" href="#/lesson/${l.id}"><span class="t-icon">&#128218;</span><span>${esc(l.title)}</span></a>`).join('')}</div></div>`;
  if (!h) {
    h = `<div class="no-results"><p><strong>I couldn't find a match for "${esc(q)}." That's okay!</strong></p>
      <p>Try saying it a different way, or use one or two simple words, like <em>bill</em>, <em>password</em>, <em>print</em>, <em>email</em>, or <em>scam</em>.
      Still stuck? <a href="#/help">Call Ari, Anijke, or Asher</a>.</p></div>`;
  }
  box.innerHTML = h + `<details class="all-tasks"><summary>Show the full list of everything</summary>${everything()}</details>`;
}
function viewHowto() {
  const examples = ['How do I pay my electric bill?', 'The words are too small', 'Someone called saying they’re my bank', 'I can’t find something I downloaded'];
  return `<div class="page">
    <h1>How do I&hellip;?</h1>
    ${asherSays('think', `What do you need help with, Mom? Type your question in your own words &mdash; a full sentence is fine. Or pick from the list below.`, { size: 130 })}
    <form class="search-row" id="task-form" role="search" onsubmit="return false">
      <input class="search-box" id="task-search" type="search" placeholder="Type your question here" autocomplete="off" aria-label="Type your question">
      <button class="bar-btn primary search-go" type="submit">&#128269; Search</button>
    </form>
    <div class="examples"><span>For example:</span> ${examples.map(e => `<button class="example-chip" data-action="example" data-q="${esc(e)}">${esc(e)}</button>`).join('')}</div>
    <div id="task-results" aria-live="polite"></div>
  </div>`;
}
function viewTask(id) {
  const t = GUIDE.tasks.find(x => x.id === id);
  if (!t) return viewNotFound();
  const lessons = (t.lessons || []).map(findLesson).filter(Boolean);
  return `<div class="page">
    <div class="crumb"><a href="#/howto">How do I&hellip;?</a> &middot; ${esc(t.group)}</div>
    <h1>${t.icon} ${esc(t.title)}</h1>
    <div class="readbar"><button class="bar-btn" id="read-btn" data-action="read">&#128266; Read this page to me</button></div>
    <div class="task-card" data-readable>
      ${t.pattern ? `<div class="pattern-card"><div class="pattern-label">The pattern (works for any company)</div><p style="margin:6px 0 0">${t.pattern}</p></div>` : ''}
      <ol class="big-steps">${t.steps.map(s => `<li>${s}</li>`).join('')}</ol>
      ${t.tip ? `<div class="tip-box"><div class="box-label">Good to know</div><p>${t.tip}</p></div>` : ''}
      ${t.warn ? `<div class="warning-box"><div class="box-label">Be careful</div><p>${t.warn}</p></div>` : ''}
    </div>
    ${lessons.length ? `<p style="margin-top:22px"><strong>Want the full explanation, with pictures?</strong></p>
      <div class="task-list">${lessons.map(l => `<a class="task-link" href="#/lesson/${l.id}"><span class="t-icon">&#128218;</span><span>Lesson: ${esc(l.title)}</span></a>`).join('')}</div>` : ''}
    <div class="lesson-nav"><a class="bar-btn" href="#/howto">&#8592; Back to the list</a></div>
  </div>`;
}
function viewPage(id) {
  const p = GUIDE.pages[id];
  if (!p) return viewNotFound();
  return `<div class="page">
    <h1>${p.title}</h1>
    ${id === 'help' ? asherSays('phone', `You can always call me, Mom! I'm in your iPhone's Favorites.`, { size: 100 }) : ''}
    ${p.lead ? `<p class="lead">${p.lead}</p>` : ''}
    <div class="readbar"><button class="bar-btn" id="read-btn" data-action="read">&#128266; Read this page to me</button></div>
    <div data-readable>${p.html}</div>
  </div>`;
}
function viewNotFound() {
  return `<div class="page"><h1>That page isn't here</h1><p class="lead">No problem — this happens on the internet sometimes.</p><a class="bar-btn primary" href="#/">&#127968; Go to the Home page</a></div>`;
}

/* ── After a page is drawn: small enhancements ── */
function enhance() {
  // Asher notes written inside lessons: <div class="asher-note" data-pose="text">…</div>
  document.querySelectorAll('[data-readable] .asher-note').forEach(n => {
    n.outerHTML = asherSays(n.dataset.pose || 'present', n.innerHTML, { size: 120, cls: 'note' });
  });
  // Label pretend screens so they aren't mistaken for the real thing
  document.querySelectorAll('[data-readable] .browser-mockup, [data-readable] .win-window, [data-readable] .win-desktop, [data-readable] .iphone').forEach(el => {
    if (el.parentElement.closest('.browser-mockup,.win-window,.win-desktop,.iphone')) return;
    const n = document.createElement('div');
    n.className = 'practice-picture-note';
    n.innerHTML = '&#128444;&#65039; Practice picture &mdash; not the real thing, so clicking it won’t do anything';
    el.parentNode.insertBefore(n, el);
  });
  // Give each gentle question a "Show me the answer" button
  document.querySelectorAll('.quiz').forEach(q => {
    const h = q.querySelector('.quiz-header');
    if (h && /check your understanding|one more/i.test(h.textContent)) h.textContent = 'Think it through — no pressure';
    if (!q.querySelector('.show-me')) {
      const b = document.createElement('button');
      b.className = 'bar-btn show-me'; b.dataset.action = 'quiz-show'; b.textContent = 'Just show me the answer';
      q.appendChild(b);
    }
  });
  const s = document.getElementById('task-search');
  if (s) {
    const q = decodeURIComponent((location.hash.split('?q=')[1] || ''));
    s.value = q; renderTaskResults(q);
    let timer;
    s.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => renderTaskResults(s.value), 300); });
    document.getElementById('task-form').addEventListener('submit', () => { clearTimeout(timer); renderTaskResults(s.value); s.blur(); });
  }
}

/* ── Router ── */
function markNav() {
  const a = location.hash.replace(/^#\/?/, '').split('/')[0];
  const sec = !a ? 'home' : (a === 'lesson' ? 'learn' : a === 'howto' ? 'howto' : a);
  document.querySelectorAll('.topnav [data-nav]').forEach(el => {
    const on = el.dataset.nav === sec;
    el.classList.toggle('active', on);
    if (on) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
  });
  const logo = document.getElementById('brand-asher');
  if (logo && !logo.firstChild) logo.innerHTML = asherSVG('stand', 44);
}

function route() {
  stopReading();
  markNav();
  const h = location.hash.replace(/^#\/?/, '').split('?')[0];
  const [a, b, c] = h.split('/');
  let html, title = "Celine's Digital Guide";
  if (!a) html = viewHome();
  else if (a === 'learn') { html = viewLearn(); title = 'All Lessons'; }
  else if (a === 'lesson' && LESSON_ALIASES[b]) { location.replace('#/lesson/' + LESSON_ALIASES[b]); return; }
  else if (a === 'lesson') { html = viewLesson(b, c); const l = findLesson(b); if (l) title = l.title; }
  else if (a === 'howto' && b) { html = viewTask(b); }
  else if (a === 'howto') { html = viewHowto(); title = 'How do I...?'; }
  else if (GUIDE.pages[a]) { html = viewPage(a); title = GUIDE.pages[a].title.replace(/<[^>]+>/g, ''); }
  else if (/^m\d-/.test(a) && findLesson(a)) { location.replace('#/lesson/' + a); return; } // old v1 links
  else html = viewNotFound();
  app().innerHTML = html;
  document.title = title + " — Celine's Guide";
  window.scrollTo(0, 0);
  enhance();
  updatePageProgress();
  const h1 = document.querySelector('.page h1');
  if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
}

/* ── Tabs (kept from v1; lesson content calls this) ── */
function showTab(btn, id) {
  const c = btn.closest('.tab-container');
  c.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  c.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(id).classList.add('active');
  const prev = c.previousElementSibling;
  if (prev && prev.classList.contains('try-it-callout')) prev.classList.add('interacted');
}

/* ── One click handler for everything interactive ── */
document.addEventListener('click', e => {
  const t = e.target.closest('button, [data-action]');
  if (!t) return;
  const act = t.dataset.action;
  if (act === 'size-down') return changeSize(-1);
  if (act === 'size-up') return changeSize(1);
  if (act === 'read') return readPage();
  if (act === 'jump-level') {
    const d = document.getElementById('level-' + t.dataset.level);
    if (d) { d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    return;
  }
  if (act === 'example') {
    const s = document.getElementById('task-search');
    if (s) { s.value = t.dataset.q; renderTaskResults(s.value); }
    return;
  }
  if (act === 'done-next') {
    setDone(t.dataset.id, true);
    location.hash = t.dataset.next ? '#/lesson/' + t.dataset.next : '#/learn';
    return;
  }

  // Gentle questions: a wrong pick gets a nudge, not a red X; she can try again.
  if (t.classList.contains('quiz-option') || act === 'quiz-show') {
    const quiz = t.closest('.quiz');
    if (quiz.classList.contains('answered')) return;
    const fbs = quiz.querySelectorAll('.quiz-feedback');
    fbs.forEach(f => f.classList.remove('show', 'nudge-fb'));
    const reveal = () => {
      quiz.querySelectorAll('.quiz-option').forEach(o => { if (o.dataset.correct === 'true') o.classList.add('correct'); });
      quiz.classList.add('answered');
      const sm = quiz.querySelector('.show-me'); if (sm) sm.remove();
    };
    if (act === 'quiz-show') { reveal(); if (fbs[1]) { fbs[1].classList.add('show', 'nudge-fb'); } return; }
    if (t.dataset.correct === 'true') { t.classList.add('correct'); fbs[0].classList.add('show'); reveal(); }
    else {
      t.classList.add('nudge');
      let n = quiz.querySelector('.nudge-line');
      if (!n) { n = document.createElement('div'); n.className = 'quiz-feedback nudge-fb nudge-line'; quiz.querySelector('.quiz-options').after(n); }
      n.innerHTML = asherSays('think', 'Not quite that one, and that’s okay! Have another look and try a different answer.', { size: 80, cls: 'mini' });
    }
    return;
  }

  // "Can you spot it?"
  const spot = t.closest('.spot');
  if (spot && (t.classList.contains('spot-target') || t.classList.contains('spot-decoy') || act === 'spot-show')) {
    const yes = spot.querySelector('.spot-msg.yes'), hint = spot.querySelector('.spot-msg.hint');
    if (t.classList.contains('spot-target') || act === 'spot-show') {
      spot.querySelectorAll('.spot-target').forEach(x => x.classList.add('spot-found'));
      hint.classList.remove('show'); yes.classList.add('show');
      const sb = spot.querySelector('[data-action="spot-show"]'); if (sb) sb.remove();
    } else {
      hint.innerHTML = (t.dataset.say ? esc(t.dataset.say) + ' ' : 'Not that one — good try! ') + (spot.dataset.hint ? '<strong>Hint:</strong> ' + spot.dataset.hint : '');
      hint.classList.add('show');
    }
  }
});

/* ── "How far down the page" line ── */
function updatePageProgress() {
  const f = document.getElementById('page-progress-fill');
  if (!f) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  f.style.width = (max > 0 ? Math.min(100, window.scrollY / max * 100) : 0) + '%';
}
window.addEventListener('scroll', () => requestAnimationFrame(updatePageProgress), { passive: true });
window.addEventListener('resize', updatePageProgress);

window.addEventListener('hashchange', route);
document.addEventListener('DOMContentLoaded', () => { applyLevels(); applySize(); route(); });
if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => {};
