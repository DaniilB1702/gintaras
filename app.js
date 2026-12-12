{
const C = window.CONTENT;
const view = document.getElementById('view');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- текст, ударения, слоги ---------- */
const strip = s => s.normalize('NFD').replace(/[̀́̃]/g, '').normalize('NFC');
const norm = s => strip(s).toLowerCase().replace(/[.,!?;:–—…"«»()]/g, ' ').replace(/\s+/g, ' ').trim();
const loose = s => norm(s).normalize('NFD').replace(/\p{M}/gu, '').normalize('NFC');
const rx = s => new RegExp('^' + s.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '([^ ]+)') + '$');
const lev = (a, b) => { const m = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = m[0]; m[0] = i; for (let j = 1; j <= b.length; j++) { const t = m[j]; m[j] = Math.min(m[j] + 1, m[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return m[b.length]; };
const clusters = s => { const o = []; for (const ch of s.normalize('NFD')) { if (/\p{M}/u.test(ch) && o.length) o[o.length - 1] += ch; else o.push(ch); } return o; };
const toneOf = c => c.includes('́') ? 'ta' : c.includes('̃') ? 'tc' : c.includes('̀') ? 'tg' : '';
function L(s, force) {
  return clusters(s).map(c => { const k = toneOf(c); if (!k) return esc(c.normalize('NFC'));
    return (S.showStress || force) ? `<b class="${k}">${esc(c.normalize('NFC'))}</b>` : esc(strip(c)); }).join('');
}
const isV = c => 'aeiouy'.includes(c[0].toLowerCase());
function sylls(w) {
  const units = [];
  for (const c of clusters(w)) { const t = isV(c) ? 'v' : 'c'; const u = units[units.length - 1]; if (u && u.t === t) u.s.push(c); else units.push({t, s:[c]}); }
  const out = []; let pre = '';
  units.forEach((u, i) => {
    if (u.t === 'v') { out.push(pre + u.s.join('')); pre = ''; return; }
    if (!out.length) { pre += u.s.join(''); return; }
    if (i === units.length - 1) { out[out.length - 1] += u.s.join(''); return; }
    if (u.s.length >= 2) { out[out.length - 1] += u.s.slice(0, -1).join(''); pre = u.s[u.s.length - 1]; } else pre = u.s.join('');
  });
  if (pre) out.push(pre);
  return out.map(s => s.normalize('NFC'));
}
const stressIdx = sy => sy.findIndex(s => /[̀́̃]/.test(s.normalize('NFD')));

/* ---------- состояние ---------- */
/* Профили: у каждого свой прогресс. Паролей нет — просто выбор «кто занимается». */
const PROFILES = [{id:'vika', ru:'Вика', lt:'Vika'}, {id:'andrej', ru:'Андрей', lt:'Andrejus'}, {id:'danik', ru:'Даник', lt:'Danikas'}];
const LEGACY = 'gintaras-v1', WHO = 'gintaras-who', pkey = id => 'gintaras-p-' + id;
const blank = () => ({name:'', amber:0, days:{}, streak:0, last:null, freezes:0, stars:{}, cards:{}, stressBest:0, lessons:{}, fm:{}, fmOk:0, goal:30, newPerDay:7, newDays:{}, showStress:true, showRu:true, badges:[]});
const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const readP = id => { try { const o = JSON.parse(lsGet(pkey(id)) || 'null'); return o ? Object.assign(blank(), o) : null; } catch (e) { return null; } };
let who = PROFILES.some(p => p.id === lsGet(WHO)) ? lsGet(WHO) : '';
let S = (who && readP(who)) || blank();
let saveWarned = false;
const save = () => {
  if (!who) return;
  S.t = Date.now();
  try { localStorage.setItem(pkey(who), JSON.stringify(S)); }
  catch (e) { if (!saveWarned) { saveWarned = true; toast('Не получается сохранить прогресс. Откройте приложение не в приватном режиме.'); } }
  schedulePush();
};

/* ---------- синхронизация через Firebase Firestore (REST, без SDK) ----------
   Все телефоны семьи с одним «кодом семьи» хранят прогресс в одном документе families/<код>.
   Код не лежит в репозитории: его создают в приложении и вводят на другом телефоне. */
const FB = {project:'gintaras-sync', key:'AIzaSyDYD4FG4qbmWxf7Rpo4z6EKfzDu6pemjiw'};
const FAM = 'gintaras-family', SYNCED = 'gintaras-synced';
const famId = c => (c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const fmtFam = id => (id.match(/.{1,4}/g) || []).join('-');
let fam = famId(lsGet(FAM)), syncState = '', lastSync = +(lsGet(SYNCED) || 0), pushT = null, pushWait = false;
const syncOn = () => !!(FB.project && FB.key && fam.length === 16);
const docUrl = (mask = []) => `https://firestore.googleapis.com/v1/projects/${FB.project}/databases/(default)/documents/families/${fam}?key=${FB.key}` + mask.map(m => '&updateMask.fieldPaths=' + m).join('');
async function pull() {
  const r = await fetch(docUrl(), {cache:'no-store'});
  if (r.status === 404) return {};
  if (!r.ok) throw new Error('pull ' + r.status);
  const j = await r.json(), out = {};
  for (const [k, v] of Object.entries(j.fields || {})) if (k.startsWith('p_')) { try { out[k.slice(2)] = JSON.parse(v.stringValue); } catch (e) {} }
  return out;
}
async function pushP(ids, keepalive = false) {
  const fields = {};
  ids.forEach(id => { const v = lsGet(pkey(id)); if (v) fields['p_' + id] = {stringValue:v}; });
  if (!Object.keys(fields).length) return;
  const r = await fetch(docUrl(Object.keys(fields)), {method:'PATCH', headers:{'Content-Type':'application/json'}, body:JSON.stringify({fields}), keepalive});
  if (!r.ok) throw new Error('push ' + r.status);
}
function markSynced() { lastSync = Date.now(); syncState = 'ok'; try { localStorage.setItem(SYNCED, String(lastSync)); } catch (e) {} }
function schedulePush() {
  if (!syncOn()) return;
  pushWait = true; clearTimeout(pushT);
  pushT = setTimeout(() => { pushWait = false; pushP([who]).then(markSynced, () => { syncState = 'err'; }); }, 2500);
}
/* сравниваем по времени последнего сохранения: побеждает более свежий прогресс */
async function syncAll(quiet = true) {
  if (!syncOn()) return false;
  syncState = 'busy';
  try {
    const remote = await pull(), up = [];
    let changed = false;
    for (const p of PROFILES) {
      const loc = readP(p.id), rem = remote[p.id], lt = loc ? loc.t || 0 : -1, rt = rem ? rem.t || 0 : -1;
      if (rt > lt && !(p.id === who && session)) {
        localStorage.setItem(pkey(p.id), JSON.stringify(rem));
        if (p.id === who) { S = Object.assign(blank(), rem); changed = true; }
      } else if (lt > rt && loc) up.push(p.id);
    }
    if (up.length) await pushP(up);
    markSynced();
    if (!quiet) toast('Синхронизировано');
    if (!session) render();
    return changed;
  } catch (e) {
    syncState = 'err'; if (!quiet) toast('Нет связи с сервером — попробуйте позже'); if (!session) render(); return false;
  }
}
function setFamily(code, fresh) {
  const id = famId(code);
  if (id.length !== 16) { toast('В коде семьи должно быть 16 букв и цифр'); return; }
  fam = id; try { localStorage.setItem(FAM, id); } catch (e) {}
  toast(fresh ? 'Код семьи создан' : 'Код принят, загружаю прогресс…');
  syncAll(fresh);
}
function newFamily() {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', b = crypto.getRandomValues(new Uint8Array(16));
  setFamily([...b].map(x => A[x % 32]).join(''), true);
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden' && pushWait && syncOn()) { clearTimeout(pushT); pushWait = false; pushP([who], true).then(markSynced, () => {}); }
  if (document.visibilityState === 'visible') syncAll();
});
const ago = t => { if (!t) return 'ещё не было'; const m = Math.round((Date.now() - t) / 6e4);
  return m < 1 ? 'только что' : m < 60 ? `${m} мин назад` : m < 1440 ? `${Math.round(m / 60)} ч назад` : new Date(t).toLocaleDateString('ru-RU'); };
function pickProfile(id) {
  const p = PROFILES.find(x => x.id === id); if (!p) return;
  let st = readP(id);
  if (!st) { /* первый вход: забираем прогресс, накопленный до появления профилей */
    let old = null; try { old = JSON.parse(lsGet(LEGACY) || 'null'); } catch (e) {}
    st = Object.assign(blank(), old || {}); if (!st.name) st.name = p.lt;
    if (old) try { localStorage.removeItem(LEGACY); } catch (e) {}
  }
  who = id; S = st; try { localStorage.setItem(WHO, id); } catch (e) {}
  save(); session = null; location.hash = '#today'; render(); scrollTo(0, 0);
  syncAll();
}
function logout() { who = ''; try { localStorage.removeItem(WHO); } catch (e) {} S = blank(); session = null; render(); scrollTo(0, 0); }
/* просим браузер не стирать данные при нехватке места */
try { navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => {}); } catch (e) {}
const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayDiff = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
const nm = () => (S.name || 'Ona').split(' ')[0];
const fill = v => v.replace(/\*/g, nm());
const level = () => Math.floor(S.amber / 150) + 1;

function touchStreak() {
  const t = day();
  if (S.last === t) return;
  const gap = S.last ? dayDiff(S.last, t) : 99;
  if (gap === 1) S.streak++;
  else if (gap === 2 && S.freezes > 0) { S.freezes--; S.streak++; toast('Заморозка спасла серию дней'); }
  else S.streak = 1;
  if (S.streak > 0 && S.streak % 7 === 0 && S.freezes < 2) { S.freezes++; toast('Новая заморозка серии: можно пропустить один день'); }
  S.last = t;
}
function earn(n) {
  S.amber += n; const t = day(); S.days[t] = (S.days[t] || 0) + n;
  touchStreak(); save(); checkBadges(); head();
}
const streakAlive = () => S.last && dayDiff(S.last, day()) <= (S.freezes > 0 ? 2 : 1);

/* ---------- слова и интервальные повторения ---------- */
const plural = (n, one, few, many) => { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many; };
const WORDS = []; C.topics.forEach(t => t.words.forEach((w, i) => WORDS.push({id:t.id + i, lt:w[0], ru:w[1], topic:t.id})));
const W = Object.fromEntries(WORDS.map(w => [w.id, w]));
/* уроки: фразы урока после его прохождения попадают в повторения */
const LES = C.lessons, LBY = Object.fromEntries(LES.map(l => [l.id, l]));
const ruleOf = l => typeof l.rule === 'string' ? C.grammar.find(g => g.id === l.rule) : l.rule;
const sceneOf = id => C.scenes.find(x => x.id === id);
LES.forEach(l => l.items.forEach((it, i) => { if (!it.u) { const w = {id:'L-' + l.id + '-' + i, lt:it.lt, ru:it.ru, topic:'lesson'}; WORDS.push(w); W[w.id] = w; } }));
const ORDER = C.chapters.flatMap(c => c.lessons).map(id => LBY[id]).filter(Boolean);
const nextLesson = () => ORDER.find(l => !S.lessons[l.id]);
const GLES = LES.filter(l => l.drills);
const pendingTalk = () => LES.find(l => S.lessons[l.id] && sceneOf(l.id) && !S.stars[l.id]);
const now = () => Date.now();
const dueIds = () => Object.keys(S.cards).filter(id => W[id] && S.cards[id].due <= now());
const learned = () => Object.values(S.cards).filter(c => c.ivl >= 7).length;
const newLeft = () => Math.max(0, S.newPerDay - (S.newDays[day()] || 0));
function rate(id, g) {
  const c = S.cards[id] || (S.cards[id] = {due:0, ivl:0, ease:2.5, reps:0});
  const D = 864e5;
  if (g === 0) { c.reps = 0; c.ivl = 0; c.ease = Math.max(1.3, c.ease - .2); c.due = now() + 6e5; return; }
  if (c.reps === 0) c.ivl = [0, .5, 1, 4][g];
  else if (c.reps === 1) c.ivl = [0, 1.5, 3, 7][g];
  else c.ivl = Math.round(c.ivl * [0, 1.2, c.ease, c.ease * 1.3][g] * 10) / 10;
  c.ease = Math.max(1.3, c.ease + [0, -.15, 0, .15][g]); c.reps++; c.due = now() + c.ivl * D;
}

/* ---------- озвучка ---------- */
let voice = null;
function loadVoice() { try { voice = speechSynthesis.getVoices().find(v => /^lt/i.test(v.lang)) || null; } catch (e) { voice = null; } }
if ('speechSynthesis' in window) { loadVoice(); speechSynthesis.onvoiceschanged = () => { loadVoice(); render(); }; }
function speak(t) { if (!voice) return; try { const u = new SpeechSynthesisUtterance(strip(t)); u.voice = voice; u.lang = voice.lang; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} }
const SPK = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const sayBtn = t => voice ? `<button class="say" data-act="say" data-t="${esc(t)}" aria-label="Послушать">${SPK}</button>` : '';

/* ---------- значки ---------- */
const BADGES = [
  {id:'lesson1', t:'Первый урок', d:'Пройти любой урок', ok:() => Object.keys(S.lessons).length >= 1},
  {id:'scene1', t:'Первый разговор', d:'Пройти любую сцену', ok:() => Object.keys(S.stars).length >= 1},
  {id:'stars3', t:'Без ошибок', d:'Пройти сцену на три звезды', ok:() => Object.values(S.stars).some(v => v === 3)},
  {id:'allscenes', t:'Вся дорога', d:'Пройти все сцены', ok:() => C.scenes.every(s => S.stars[s.id])},
  {id:'streak3', t:'Три дня подряд', d:'Заниматься 3 дня подряд', ok:() => S.streak >= 3},
  {id:'streak7', t:'Неделя', d:'Заниматься 7 дней подряд', ok:() => S.streak >= 7},
  {id:'words25', t:'25 слов', d:'Начать учить 25 слов', ok:() => Object.keys(S.cards).length >= 25},
  {id:'learned50', t:'50 выучено', d:'Довести 50 слов до «выучено»', ok:() => learned() >= 50},
  {id:'stress10', t:'Слух на ударение', d:'10 из 10 в игре на ударение', ok:() => S.stressBest >= 10},
  {id:'forms100', t:'Сто окончаний', d:'100 верных форм в тренажёре окончаний', ok:() => (S.fmOk || 0) >= 100},
  {id:'grammar', t:'Грамматик', d:'Пройти все уроки грамматики', ok:() => GLES.every(l => S.lessons[l.id])},
  {id:'amber500', t:'Горсть янтаря', d:'Собрать 500 янтаря', ok:() => S.amber >= 500}
];
function checkBadges() { BADGES.forEach(b => { if (!S.badges.includes(b.id) && b.ok()) { S.badges.push(b.id); save(); toast('Новый значок: ' + b.t); } }); }
let toastT;
function toast(msg) { const el = document.getElementById('toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2800); }

/* ---------- иконки ---------- */
const ICON = {
  abc:'<rect x="2.5" y="3" width="19" height="18" rx="5" fill="var(--i1)"/><text x="12" y="16.6" text-anchor="middle" font-size="10.5" font-weight="800" font-family="Noto Sans,sans-serif" fill="var(--i3)">Ąš</text>',
  home:'<path d="M4 11 12 4l8 7v9H4z" fill="var(--i1)"/><path d="M10 20v-5h4v5" fill="var(--i2)"/><path d="M2.5 11.5 12 3l9.5 8.5" stroke="var(--i3)" stroke-width="2" fill="none" stroke-linecap="round"/>',
  cup:'<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z" fill="var(--i1)"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16" stroke="var(--i3)" stroke-width="2" fill="none"/><path d="M8 3c0 2 2 2 2 4M12 3c0 2 2 2 2 4" stroke="var(--i2)" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
  basket:'<path d="M3 10h18l-2 9H5z" fill="var(--i1)"/><path d="M7 10l4-6M17 10l-4-6" stroke="var(--i3)" stroke-width="2" stroke-linecap="round"/><path d="M8 13v3M12 13v3M16 13v3" stroke="var(--i2)" stroke-width="2" stroke-linecap="round"/>',
  apple:'<path d="M12 7c-3-2-8-1-8 5 0 5 3 9 5.5 9 1.2 0 1.6-.6 2.5-.6s1.3.6 2.5.6C17 21 20 17 20 12c0-6-5-7-8-5z" fill="var(--i1)"/><path d="M12 7c0-2 1-4 3-4" stroke="var(--i3)" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M13 5c2-1 4 0 4 0s-1 2-4 1z" fill="var(--i2)"/>',
  cross:'<rect x="3" y="3" width="18" height="18" rx="5" fill="var(--i1)"/><path d="M10 7h4v3h3v4h-3v3h-4v-3H7v-4h3z" fill="var(--i2)"/>',
  clip:'<rect x="5" y="4" width="14" height="17" rx="3" fill="var(--i1)"/><rect x="9" y="2.5" width="6" height="4" rx="1.5" fill="var(--i3)"/><path d="M8.5 11h7M8.5 14.5h7M8.5 18h4" stroke="var(--i2)" stroke-width="2" stroke-linecap="round"/>',
  bus:'<rect x="4" y="3" width="16" height="15" rx="4" fill="var(--i1)"/><rect x="6.5" y="6" width="11" height="5" rx="1.5" fill="var(--i2)"/><circle cx="8" cy="15" r="1.4" fill="var(--i3)"/><circle cx="16" cy="15" r="1.4" fill="var(--i3)"/><path d="M7 18v2.5M17 18v2.5" stroke="var(--i3)" stroke-width="2.4" stroke-linecap="round"/>',
  user:'<circle cx="12" cy="8" r="4.5" fill="var(--i1)"/><path d="M3.5 21a8.5 8.5 0 0 1 17 0z" fill="var(--i2)"/><circle cx="10.3" cy="7.6" r=".9" fill="var(--i3)"/><circle cx="13.7" cy="7.6" r=".9" fill="var(--i3)"/>',
  run:'<rect x="3" y="4" width="18" height="16" rx="4" fill="var(--i1)"/><path d="M7 15l3-6 3 4 2-3 2 5" stroke="var(--i3)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  grid:'<rect x="3" y="3" width="8" height="8" rx="2.5" fill="var(--i1)"/><rect x="13" y="3" width="8" height="8" rx="2.5" fill="var(--i2)"/><rect x="3" y="13" width="8" height="8" rx="2.5" fill="var(--i2)"/><rect x="13" y="13" width="8" height="8" rx="2.5" fill="var(--i1)"/><path d="M15 17h4" stroke="var(--i3)" stroke-width="2" stroke-linecap="round"/>',
  arrow:'<rect x="3" y="3" width="18" height="18" rx="5" fill="var(--i1)"/><path d="M7 12h9M13 8l4 4-4 4" stroke="var(--i3)" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  talk:'<path d="M3 6a3 3 0 0 1 3-3h9a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3H9l-4 3v-3.3A3 3 0 0 1 3 11z" fill="var(--i1)"/><path d="M10 17h5l4 3v-3a3 3 0 0 0 2-3V10" stroke="var(--i3)" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M7 8.5h7" stroke="var(--i2)" stroke-width="2" stroke-linecap="round"/>'
};
const icon = (k, cls = 'si') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
const MASCOT = (mood = 'happy', size = 72) => `<svg class="mascot" width="${size}" height="${size}" viewBox="0 0 80 80" aria-hidden="true">
<defs><radialGradient id="mg${size}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffe2a3"/><stop offset=".55" stop-color="#f5ac2e"/><stop offset="1" stop-color="#c9740c"/></radialGradient></defs>
<ellipse cx="40" cy="74" rx="20" ry="3.5" fill="#000" opacity=".1"/>
<path d="M40 6C27 20 15 33 15 47a25 25 0 0 0 50 0C65 33 53 20 40 6z" fill="url(#mg${size})"/>
<path d="M28 30c2-5 6-10 10-14" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7" fill="none"/>
<circle cx="31" cy="47" r="3.6" fill="#3a2306"/><circle cx="49" cy="47" r="3.6" fill="#3a2306"/>
<circle cx="32.2" cy="45.8" r="1.2" fill="#fff"/><circle cx="50.2" cy="45.8" r="1.2" fill="#fff"/>
${mood === 'happy' ? '<path d="M33 56c4 4 10 4 14 0" stroke="#3a2306" stroke-width="3" fill="none" stroke-linecap="round"/>' : '<path d="M34 57h12" stroke="#3a2306" stroke-width="3" stroke-linecap="round"/>'}
<circle cx="25" cy="54" r="3.5" fill="#ff8a65" opacity=".45"/><circle cx="55" cy="54" r="3.5" fill="#ff8a65" opacity=".45"/></svg>`;
const AMBER = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C7.5 7 5 10.5 5 14a7 7 0 0 0 14 0c0-3.5-2.5-7-7-12z" fill="#f5ac2e"/><path d="M9.5 12c0-2 1-3.6 2.5-5" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".8"/></svg>';
const FLAME = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3-1-6 1-9z" fill="#ef6c3a"/><path d="M12 13c1.5 1.5 3 2.5 3 4.5a3 3 0 0 1-6 0c0-1.5 1-2.5 3-4.5z" fill="#ffd27a"/></svg>';
const stars = n => `<span class="stars" aria-label="${n} из 3">${'★'.repeat(n)}<span class="dim">${'★'.repeat(3 - n)}</span></span>`;

/* ---------- шапка и навигация ---------- */
const PICK = () => `<div class="pick">${MASCOT('happy', 96)}<h1 class="lt">Lãbas!</h1><p class="lead">Кто сейчас занимается?</p>
  ${PROFILES.map(p => { const st = readP(p.id);
    return `<button class="card who" data-act="who" data-id="${p.id}"><span class="ava big">${esc(p.ru[0])}</span><span><b>${esc(p.ru)}</b><em>${st ? `Уровень ${Math.floor(st.amber / 150) + 1} · ${st.amber} янтаря` : 'Ещё не начинал(а)'}</em></span></button>`; }).join('')}
  <p class="mut c">У каждого свой прогресс. Сменить можно в любой момент во вкладке «Я».</p>
  ${FB.project && !fam ? `<details class="card famq"><summary><b>Уже занимались на другом телефоне?</b></summary>
    <p class="mut">Введите код семьи — его можно посмотреть на том телефоне во вкладке «Я».</p>
    <input id="famin" class="inp" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX">
    <button class="btn wide" data-act="famset">Загрузить прогресс</button></details>` : fam && syncState === 'busy' ? '<p class="mut c">Загружаю прогресс…</p>' : ''}</div>`;
function head() {
  const a = document.querySelector('.ava'); if (a) { const p = PROFILES.find(x => x.id === who); a.textContent = p ? p.ru[0] : 'Я'; }
  document.getElementById('amber').textContent = S.amber;
  document.getElementById('streak').textContent = streakAlive() ? S.streak : 0;
}
const ROUTES = ['today', 'path', 'stress', 'words', 'grammar', 'me'];
const route = () => { const h = location.hash.slice(1); return ROUTES.includes(h) ? h : 'today'; };
let session = null;
function render() {
  if (!who) { document.body.classList.add('in-session'); view.innerHTML = PICK(); return; }
  head();
  document.body.classList.toggle('in-session', !!session);
  if (session) { view.innerHTML = SES[session.type](); ltFix(); afterSession(); return; }
  const r = route();
  document.querySelectorAll('.tab').forEach(t => t.setAttribute('aria-current', t.dataset.r === r ? 'page' : 'false'));
  view.innerHTML = SCR[r]();
  ltFix();
}
function ltFix() { view.querySelectorAll('.lt').forEach(el => { if (!el.dataset.done) { el.innerHTML = L(el.textContent); el.dataset.done = 1; } }); }
window.addEventListener('hashchange', () => { session = null; render(); scrollTo(0, 0); });

/* ---------- экраны ---------- */
const nextScene = () => C.scenes.find(s => !S.stars[s.id]) || [...C.scenes].sort((a, b) => (S.stars[a.id] || 0) - (S.stars[b.id] || 0))[0];
const ring = (v, max) => { const p = Math.min(1, v / max), r = 34, c = 2 * Math.PI * r;
  return `<svg class="ring" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="${r}" class="rbg"/><circle cx="42" cy="42" r="${r}" class="rfg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p)}"/></svg>`; };

const SCR = {
today() {
  const t = S.days[day()] || 0, sc = nextScene(), due = dueIds().length, nl = newLeft(), nx = nextLesson(), pt = pendingTalk();
  const g = C.grammar[Math.floor(new Date() / 864e5) % C.grammar.length];
  const greet = S.name ? `Lãbas, ${esc(S.name)}!` : 'Lãbas!';
  return `
  <section class="hero">
    <div class="hero-t">${MASCOT()}<div><h1 class="lt">${greet}</h1><p>${t >= S.goal ? 'Цель на сегодня выполнена. Puikù!' : 'Немного литовского каждый день — и экзамен будет не страшен.'}</p></div></div>
    <div class="goal">${ring(t, S.goal)}<div><b>${t} / ${S.goal}</b><span>янтаря сегодня</span></div>
      <div class="sk">${FLAME}<b>${streakAlive() ? S.streak : 0}</b><span>${S.freezes ? `дней · заморозок ${S.freezes}` : 'дней подряд'}</span></div></div>
  </section>
  ${isIOS && !standalone ? `<section class="card warnbox"><b>Чтобы прогресс не потерялся</b><p>Сейчас приложение открыто в браузере. Safari может со временем стереть прогресс, а во встроенном браузере Telegram или WhatsApp он не сохраняется вовсе.</p><p>Откройте эту страницу в <b>Safari</b> → кнопка «Поделиться» → <b>«На экран Домой»</b>, и занимайтесь через появившуюся иконку.</p></section>` : ''}
  <h2 class="sh">На сегодня</h2>
  ${pt ? `<button class="card task hi" data-act="scene" data-id="${pt.id}"><span class="tico">${icon(pt.icon)}</span><span><small>Разговор · урок уже пройден</small><b class="lt">${esc(sceneOf(pt.id).t)}</b><em>Примените фразы урока в разговоре</em></span>${stars(0)}</button>` : ''}
  ${nx ? `<button class="card task ${pt ? '' : 'hi'}" data-act="lstart" data-id="${nx.id}"><span class="tico">${icon(nx.icon)}</span><span><small>${Object.keys(S.lessons).length ? 'Новый урок' : 'Первый урок'}</small><b class="lt">${esc(nx.t)}</b><em>${esc(nx.ru)}</em><span class="steps">${nx.drills ? 'Правило → Примеры → Упражнения' : `Учим → Правило → Тренировка${sceneOf(nx.id) ? ' → Разговор' : ''}`}</span></span></button>`
     : (pt ? '' : `<button class="card task" data-act="scene" data-id="${sc.id}"><span class="tico">${icon(sc.icon)}</span><span><small>Повторить разговор</small><b class="lt">${esc(sc.t)}</b><em>${esc(sc.ru)}</em></span>${stars(S.stars[sc.id] || 0)}</button>`)}
  <button class="card task" data-act="words"><span class="tico words">${due + nl}</span><span><small>Слова</small><b>${due ? `Повторить: ${due}` : 'Повторений нет'}${nl ? ` · новых: ${nl}` : ''}</b><em>${learned()} выучено из ${WORDS.length}</em></span></button>
  <button class="card task" data-act="forms" data-set="${weakKeys().length ? 'weak' : 'all'}"><span class="tico">${icon('grid')}</span><span><small>Окончания</small><b>${weakKeys().length ? `Повторить ошибки: ${weakKeys().length}` : 'Тренажёр окончаний'}</b><em>Падежи и времена: 12 заданий</em></span></button>
  <button class="card task" data-act="stress" data-mode="where"><span class="tico acc">á</span><span><small>Игра</small><b>Где ударение?</b><em>10 слов · лучший результат ${S.stressBest}/10</em></span></button>
  <h2 class="sh">Правило дня</h2>
  <details class="card rule"><summary><b class="lt">${esc(g.t)}</b> · ${esc(g.ru)}</summary><div class="rb">${g.html}</div></details>`;
},
path() {
  const hot = (pendingTalk() || nextLesson() || {}).id;
  return `<h1 class="pt lt">Kẽlias</h1><p class="lead">Каждый урок: сначала новые фразы и правило, потом тренировка, и в конце — разговор, где всё это пригодится.</p>` +
  C.chapters.map((ch, ci) => `<section class="chap"><div class="chh"><span class="chn">${ci + 1}</span><div><b class="lt">${esc(ch.t)}</b><span>${esc(ch.ru)}</span></div></div>
   <div class="trail">${ch.lessons.map((id, i) => { const l = LBY[id], st = S.stars[id] || 0, ok = S.lessons[id], sc = sceneOf(id);
     return `<button class="node ${i % 2 ? 'r' : 'l'} ${ok ? 'done' : ''} ${hot === id ? 'next' : ''}" data-act="lesson" data-id="${id}"><span class="disc">${icon(l.icon, 'ni')}</span><span class="nl"><b class="lt">${esc(l.t)}</b><em>${esc(l.ru)}</em><span class="steps">${ok ? '✓ ' : ''}${l.drills ? 'грамматика' : 'урок'}${sc ? ` · разговор ${stars(st)}` : ''}</span></span></button>`; }).join('')}</div></section>`).join('');
},
stress() {
  return `<h1 class="pt lt">Kir̃tis</h1><p class="lead">Ударение в литовском свободное, поэтому его тренируем отдельно. Слова берутся из вашего словаря.</p>
  <button class="card game" data-act="stress" data-mode="where"><span class="gbig">lab<b class="tg">à</b></span><span><b>Где ударение?</b><em>Нажмите на ударный слог. 10 слов, серия даёт бонус.</em></span></button>
  <button class="card game" data-act="stress" data-mode="tone"><span class="gbig">l<b class="tc">ã</b>bas</span><span><b>Какой тон?</b><em>Ударный слог уже выделен — выберите тип: акут, циркумфлекс или краткий.</em></span></button>
  <div class="card soft"><b>Лучший результат: ${S.stressBest} из 10</b></div>
  <details class="card rule" open><summary><b>Как читать знаки</b></summary><div class="rb">${C.grammar.find(g => g.id === 'kirtis').html}</div></details>`;
},
words() {
  if (wordsTopic) { const t = C.topics.find(x => x.id === wordsTopic);
    return `<button class="back" data-act="topic" data-id="">← Все темы</button><h1 class="pt lt">${esc(t.t)}</h1><p class="lead">${esc(t.ru)}</p>
    <button class="btn big" data-act="words" data-topic="${t.id}">Учить эту тему</button>
    <ul class="wl">${t.words.map((w, i) => { const c = S.cards[t.id + i]; const st = !c ? 'new' : c.ivl >= 7 ? 'ok' : 'lrn';
      return `<li><span class="dot ${st}" title="${st === 'new' ? 'новое' : st === 'ok' ? 'выучено' : 'учится'}"></span><b>${L(w[0])}</b>${sayBtn(w[0])}<span>${esc(w[1])}</span></li>`; }).join('')}</ul>`; }
  const due = dueIds().length;
  return `<h1 class="pt lt">Žõdžiai</h1><p class="lead">Карточки повторяются тогда, когда вы начинаете их забывать. Каждый день — повторения и несколько новых слов.</p>
  <div class="stats"><div><b>${learned()}</b><span>выучено</span></div><div><b>${Object.keys(S.cards).length - learned()}</b><span>учится</span></div><div><b>${due}</b><span>повторить</span></div></div>
  <button class="btn big" data-act="words">${due ? `Повторить ${due} и новые` : newLeft() ? 'Учить новые слова' : 'На сегодня всё — можно ещё'}</button>
  <p class="mut">${(n => `В словаре ${n} ${plural(n, 'слово', 'слова', 'слов')}.`)(WORDS.filter(w => w.topic !== 'lesson').length)}</p>
  ${[['A1', 'Темы A1 — основа'], ['A2', 'Темы A2 — к экзамену']].map(([lv, h]) => `<h2 class="sh">${h}</h2><div class="topics">${C.topics.filter(t => (t.lvl || 'A1') === lv).map(t => { const n = t.words.length, k = t.words.filter((w, i) => S.cards[t.id + i]).length;
    return `<button class="card tp" data-act="topic" data-id="${t.id}"><b class="lt">${esc(t.t)}</b><em>${esc(t.ru)}</em><span class="pbar"><i style="width:${Math.round(k / n * 100)}%"></i></span><small>${k} из ${n}</small></button>`; }).join('')}</div>`).join('')}`;
},
grammar() {
  const gl = id => GLES.find(l => l.rule === id), wk = weakKeys().length;
  return `<h1 class="pt lt">Gramãtika</h1><p class="lead">Короткие правила с опорой на русский и упражнения к ним.</p>
  <h2 class="sh">Тренажёр окончаний</h2>
  <p class="mut">Слово и вопрос — вы выбираете или пишете нужную форму. ${F.nouns.length} существительных и ${F.verbs.length} ${plural(F.verbs.length, 'глагол', 'глагола', 'глаголов')}; ошибки возвращаются чаще.</p>
  <div class="fsets">${FSETS.map(f => `<button class="card fset" data-act="forms" data-set="${f.id}">${icon(f.ic)}<b>${esc(f.t)}</b><em>${esc(f.d)}</em></button>`).join('')}
   ${wk ? `<button class="card fset hi" data-act="forms" data-set="weak">${icon('cross')}<b>Мои ошибки</b><em>${wk} форм</em></button>` : ''}</div>
  <h2 class="sh">Правила и упражнения</h2>
  <button class="card game" data-act="drill" data-id="mix"><span class="gbig">${icon('grid', 'ni')}</span><span><b>Смешанная тренировка</b><em>12 заданий: местоимения, глаголы, падежи и предлоги вперемешку</em></span></button>` +
  C.grammar.map(g => { const l = gl(g.id);
    return `<details class="card rule"><summary><b class="lt">${esc(g.t)}</b> · ${esc(g.ru)}${l ? `<span class="gtag">${S.lessons[l.id] ? '✓ ' : ''}упражнения</span>` : ''}</summary><div class="rb">${g.html}</div>
    ${l ? `<button class="btn wide" data-act="${S.lessons[l.id] ? 'drill' : 'lstart'}" data-id="${l.id}">${S.lessons[l.id] ? 'Тренировать' : 'Пройти урок с упражнениями'}</button>` : ''}</details>`; }).join('');
},
me() {
  const got = S.badges.length;
  const pr = PROFILES.find(x => x.id === who), other = PROFILES.filter(x => x.id !== who);
  return `<div class="hero me">${MASCOT('happy', 64)}<div><h1>${esc(pr ? pr.ru : 'Мой профиль')}</h1><p>Уровень ${level()} · ${S.amber} янтаря · до следующего ${150 - S.amber % 150}</p></div></div>
  <div class="stats"><div><b>${streakAlive() ? S.streak : 0}</b><span>дней подряд</span></div><div><b>${Object.keys(S.stars).length}/${C.scenes.length}</b><span>сцен</span></div><div><b>${learned()}</b><span>слов выучено</span></div></div>
  <button class="btn ghost wide" data-act="logout">Сменить ученика${other.length === 1 ? ': ' + esc(other[0].ru) : ''}</button>
  <h2 class="sh">Значки · ${got} из ${BADGES.length}</h2>
  <div class="badges">${BADGES.map(b => `<div class="bd ${S.badges.includes(b.id) ? 'on' : ''}">${AMBER}<b>${esc(b.t)}</b><span>${esc(b.d)}</span></div>`).join('')}</div>
  <h2 class="sh">Экзамен A2 на ПМЖ</h2>
  <div class="card rb">
   <p>Для постоянного вида на жительство нужен экзамен по литовскому языку на уровне A2. Обычно он проверяет четыре навыка: аудирование, чтение, письмо и говорение. Точный формат, даты и регистрацию уточняйте на сайте Национального агентства образования: <a href="https://www.nsa.smm.lt" target="_blank" rel="noopener">nsa.smm.lt</a>.</p>
   <p><b>Как готовиться здесь:</b> говорение — сцены, особенно «Apiẽ savè»; письмо — режим «Написать» в диалогах; лексика и чтение — «Слова» и «Правила»; произношение — «Ударение».</p></div>
  <h2 class="sh">Настройки</h2>
  <div class="card set">
   <label>Имя в диалогах<input id="nm" value="${esc(S.name)}" placeholder="Например, Olga"></label>
   <label>Цель в день<select id="goal">${[20, 30, 50, 80].map(v => `<option ${S.goal === v ? 'selected' : ''} value="${v}">${v} янтаря</option>`).join('')}</select></label>
   <label>Новых слов в день<select id="npd">${[5, 7, 10, 15].map(v => `<option ${S.newPerDay === v ? 'selected' : ''} value="${v}">${v}</option>`).join('')}</select></label>
   <label class="chk"><input type="checkbox" id="ss" ${S.showStress ? 'checked' : ''}> Показывать ударения</label>
   <label class="chk"><input type="checkbox" id="sr" ${S.showRu ? 'checked' : ''}> Показывать перевод в диалогах</label>
   <button class="btn" data-act="saveset">Сохранить</button></div>
  ${FB.project ? `<h2 class="sh">Синхронизация</h2>
  <div class="card set">${fam ? `<p>Прогресс сохраняется в интернете и сам подтягивается на всех телефонах с этим кодом семьи:</p>
   <p class="famcode">${fmtFam(fam)}</p>
   <p class="mut">Последняя синхронизация: ${syncState === 'busy' ? 'идёт…' : syncState === 'err' ? 'не удалась (нет интернета?)' : ago(lastSync)}</p>
   <div class="row"><button class="btn ghost" data-act="famsync">Синхронизировать</button><button class="btn ghost" data-act="famcopy">Скопировать код</button></div>
   <div class="row"><button class="btn ghost warn" data-act="famoff">${famArm ? 'Точно отключить?' : 'Отключить на этом телефоне'}</button></div>`
   : `<p class="mut">Сейчас прогресс хранится только на этом телефоне. Включите синхронизацию, чтобы он не пропал при смене или сбросе телефона.</p>
   <button class="btn wide" data-act="famnew">Создать код семьи</button>
   <p class="mut">Код уже есть на другом телефоне? Введите его:</p>
   <input id="famin" class="inp" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX">
   <button class="btn ghost wide" data-act="famset">Подключить</button>`}</div>` : ''}
  <h2 class="sh">Резервная копия</h2>
  <div class="card set"><p class="mut">Прогресс хранится на этом телефоне, отдельно для каждого ученика. Скопируйте код, чтобы перенести его на другое устройство.</p>
   <div class="row"><button class="btn ghost" data-act="copy">Скопировать код</button></div>
   <textarea id="bk" rows="3" placeholder="Вставьте сюда код прогресса"></textarea>
   <div class="row"><button class="btn ghost" data-act="restore">Восстановить</button><button class="btn ghost warn" data-act="reset">${resetArm ? 'Точно стереть всё?' : 'Начать заново'}</button></div></div>
  <p class="legend">Ударения расставлены по словарным нормам. Если преподаватель поправит какое-то слово, верьте преподавателю.</p>`;
}
};
let wordsTopic = '', resetArm = false, famArm = false;

/* ---------- сессии ---------- */
const SES = {};
function closeBtn(label) { return `<div class="sbar"><button class="x" data-act="close" aria-label="Закрыть">✕</button><div class="prog"><i style="width:${Math.round(label * 100)}%"></i></div><span class="sam">${AMBER}${S.amber}</span></div>`; }

/* диалог */
function depth(sc) { const f = id => id == null ? 0 : 1 + Math.max(...sc.steps[id].opts.map(o => f(o.next))); return f(sc.start); }
function startScene(id) {
  const sc = C.scenes.find(s => s.id === id);
  session = {type:'dialog', sc, log:[], mist:0, earned:0, done:false, mode:'tiles', turns:0, max:depth(sc), picked:[], tiles:[], first:true, hint:0};
  goStep(sc.start);
}
function goStep(id) {
  const s = session;
  if (id == null) {
    s.done = true; const st = s.mist === 0 ? 3 : s.mist <= 2 ? 2 : 1;
    const bonus = st * 5; s.earned += bonus; S.stars[s.sc.id] = Math.max(S.stars[s.sc.id] || 0, st); s.stars = st; earn(bonus); s.step = null; render(); return;
  }
  s.step = s.sc.steps[id]; s.first = true; s.hint = 0; s.turns++;
  s.log.push({who:'npc', lt:s.step.npc, ru:s.step.ru});
  const w = [], has = x => w.some(y => y.toLowerCase() === x.toLowerCase());
  s.step.opts.forEach(o => fill(o.say[0]).replace(/[.,!?]/g, '').split(' ').forEach(x => { if (x && !has(x)) w.push(x); }));
  (s.step.dis || []).forEach(x => { if (!has(x)) w.push(x); });
  for (let i = w.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [w[i], w[j]] = [w[j], w[i]]; }
  s.tiles = w; s.picked = [];
  render(); speak(s.step.npc);
}
SES.dialog = () => {
  const s = session, sc = s.sc;
  const chat = s.log.map(m => {
    if (m.who === 'sys') return `<div class="sys ${m.cls || ''}">${m.html}</div>`;
    const npc = m.who === 'npc';
    return `<div class="msg ${npc ? 'npc' : 'me'}">${npc ? `<div class="who"><span>${L(sc.who)}</span>${sayBtn(m.lt)}</div>` : ''}<div class="lt2">${L(m.lt)}</div>${npc && S.showRu && m.ru ? `<div class="ru">${esc(m.ru)}</div>` : ''}</div>`; }).join('');
  let tray;
  if (s.done) {
    const i = C.scenes.indexOf(sc), nx = C.scenes[(i + 1) % C.scenes.length];
    tray = `<div class="tray fin">${MASCOT(s.stars > 1 ? 'happy' : 'calm', 84)}<div class="bigstars">${stars(s.stars)}</div><p><b>Сцена пройдена!</b> Ошибок: ${s.mist}. Янтаря: +${s.earned}</p>
      <div class="row c"><button class="btn ghost" data-act="scene" data-id="${sc.id}">Ещё раз</button><button class="btn" data-act="scene" data-id="${nx.id}">Дальше: ${L(nx.t)}</button></div></div>`;
  } else {
    const body = s.mode === 'tiles'
      ? `<div class="built">${s.picked.map((t, i) => `<button class="tile" data-act="unpick" data-i="${i}">${L(t)}</button>`).join('')}</div>
         <div class="tiles">${s.tiles.map((t, i) => `<button class="tile" data-act="pick" data-i="${i}" ${s.picked.includes(t) ? 'disabled' : ''}>${L(t)}</button>`).join('')}</div>`
      : `<input id="inp" class="inp" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Пишите по-литовски, ударения не нужны">
         <div class="keys">${'ą č ę ė į š ų ū ž'.split(' ').map(k => `<button data-act="key" data-k="${k}">${k}</button>`).join('')}</div>`;
    tray = `<div class="tray"><p class="task">${esc(s.step.task)}</p>
      <div class="seg"><button data-act="mode" data-m="tiles" aria-pressed="${s.mode === 'tiles'}">Из слов</button><button data-act="mode" data-m="write" aria-pressed="${s.mode === 'write'}">Написать</button></div>
      ${body}<div class="row"><button class="btn" data-act="check">Проверить</button><button class="btn ghost" data-act="hint">Подсказка</button>${LBY[sc.id] ? '<button class="btn ghost" data-act="cheat">Фразы урока</button>' : ''}</div></div>`;
  }
  return `<div class="ses">${closeBtn(s.done ? 1 : (s.turns - 1) / s.max)}<div class="stitle">${icon(sc.icon)}<b>${L(sc.t)}</b><span>${esc(sc.ru)}</span></div><div class="chat" id="chat">${chat}</div>${tray}</div>`;
};
function dsys(html, cls) { session.log.push({who:'sys', html, cls}); }
function dfail() { if (session.first) session.mist++; session.first = false; session.picked = []; }
function dcheck(input) {
  const s = session, st = s.step, ni = norm(input), li = loose(input);
  if (!ni) return;
  const put = (v, m) => m && m[1] ? v.replace('*', m[1][0].toUpperCase() + m[1].slice(1)) : fill(v);
  for (const o of st.opts) for (const v of o.say) { const m = ni.match(rx(norm(v))); if (m) return dok(o, put(v, m), false); }
  for (const e of st.err || []) if (e.re.test(ni) || e.re.test(li)) { dfail(); dsys(`<b>Не совсем.</b> ${L(e.tip)}`, 'bad'); return render(); }
  for (const o of st.opts) for (const v of o.say) { const m = li.match(rx(loose(v))); if (m) return dok(o, put(v, m), true); }
  let best = null, bd = 1e9;
  for (const o of st.opts) for (const v of o.say) { const d = lev(li, loose(fill(v))); if (d < bd) { bd = d; best = v; } }
  dfail();
  if (bd <= Math.max(2, Math.round(li.length * .2))) dsys(`<b>Почти!</b> Сравните: <span class="lt2">${L(fill(best))}</span>`, 'bad');
  else dsys('Не понял(а) ответ. Попробуйте ещё раз или нажмите «Подсказка».', 'bad');
  render();
}
function dok(o, v, lettersOff) {
  const s = session, pts = s.first ? 10 : 3;
  s.earned += pts; s.log.push({who:'me', lt:v});
  if (lettersOff) dsys(`<b>Верно!</b> С литовскими буквами: ${L(v)}`, 'good');
  const n = o.note || s.step.note; if (n) dsys(L(n), 'good');
  earn(pts); goStep(o.next);
}

/* слова */
function startWords(topic) {
  const due = dueIds().filter(id => !topic || W[id].topic === topic).sort(() => Math.random() - .5).slice(0, 25);
  const fresh = WORDS.filter(w => w.topic !== 'lesson' && !S.cards[w.id] && (!topic || w.topic === topic)).slice(0, topic ? Math.max(newLeft(), 5) : newLeft()).map(w => w.id);
  const q = [...due, ...fresh];
  if (!q.length) { toast(topic ? 'В этой теме всё повторено' : 'На сегодня всё. Возвращайтесь завтра!'); return; }
  session = {type:'words', q, total:q.length, i:0, flip:false, again:{}, earned:0, fresh:new Set(fresh)};
  render();
}
SES.words = () => {
  const s = session;
  if (s.i >= s.q.length) return `<div class="ses">${closeBtn(1)}<div class="tray fin">${MASCOT('happy', 84)}<p><b>Готово!</b> Карточек: ${s.total}. Янтаря: +${s.earned}</p><div class="row c"><button class="btn" data-act="close">К словам</button></div></div></div>`;
  const w = W[s.q[s.i]], isNew = s.fresh.has(w.id) && !S.cards[w.id], c = S.cards[w.id];
  const ltFirst = isNew || !c || c.reps % 2 === 0;
  const front = ltFirst ? `<div class="flt">${L(w.lt)}</div>` : `<div class="fru">${esc(w.ru)}</div>`;
  const back = ltFirst ? `<div class="fru">${esc(w.ru)}</div>` : `<div class="flt">${L(w.lt)}</div>`;
  const syl = sylls(w.lt.split(' ')[0]);
  return `<div class="ses">${closeBtn(s.i / s.q.length)}
   <div class="fc ${s.flip ? 'open' : ''}">${isNew ? '<span class="tagn">новое слово</span>' : ''}<p class="mut">${ltFirst ? 'Что это значит?' : 'Как это по-литовски?'}</p>${front}
    ${s.flip ? `<hr>${back}${sayBtn(w.lt)}${!w.lt.includes(' ') && syl.length > 1 ? `<p class="syl">${syl.map((x, i) => `<span class="${i === stressIdx(syl) ? 'on' : ''}">${L(x, true)}</span>`).join('<i>·</i>')}</p>` : ''}` : ''}</div>
   <div class="tray">${s.flip
     ? `<p class="task">Насколько легко вспомнили?</p><div class="rate"><button data-act="rate" data-g="0">Не помню</button><button data-act="rate" data-g="1">С трудом</button><button data-act="rate" data-g="2">Помню</button><button data-act="rate" data-g="3">Легко</button></div>`
     : `<button class="btn big" data-act="flip">Показать ответ</button>`}</div></div>`;
};

/* ударение */
const POOL = WORDS.filter(w => w.topic !== 'lesson' && !/[ …?!,]/.test(w.lt)).map(w => ({...w, sy:sylls(w.lt)})).filter(w => w.sy.length > 1 && stressIdx(w.sy) >= 0);
function startStress(mode) {
  const p = [...POOL].sort(() => Math.random() - .5).slice(0, 10);
  session = {type:'stress', mode, p, i:0, score:0, combo:0, ans:null, earned:0};
  render();
}
const TONE = {ta:['´','Акут','долгий, голос падает'], tc:['˜','Циркумфлекс','долгий, голос нарастает'], tg:['`','Краткий','короткий ударный']};
SES.stress = () => {
  const s = session;
  if (s.i >= s.p.length) {
    return `<div class="ses">${closeBtn(1)}<div class="tray fin">${MASCOT(s.score >= 7 ? 'happy' : 'calm', 84)}<p class="bign">${s.score} / 10</p><p>${s.score === 10 ? 'Идеально! Tobulai!' : s.score >= 7 ? 'Отличный слух!' : 'Хорошая тренировка. Попробуйте ещё раз.'} Янтаря: +${s.earned}</p>
     <div class="row c"><button class="btn ghost" data-act="close">Готово</button><button class="btn" data-act="stress" data-mode="${s.mode}">Ещё раунд</button></div></div></div>`;
  }
  const w = s.p[s.i], si = stressIdx(w.sy), tn = toneOf(clusters(w.sy[si]).find(c => toneOf(c)) || '');
  const answered = s.ans !== null;
  let body;
  if (s.mode === 'where') {
    body = `<p class="mut">Где ударение?</p><div class="syls">${w.sy.map((x, i) => { const cls = !answered ? '' : i === si ? 'right' : i === s.ans ? 'wrong' : '';
      return `<button class="sy ${cls}" data-act="sy" data-i="${i}" ${answered ? 'disabled' : ''}>${answered ? L(x, true) : esc(strip(x))}</button>`; }).join('')}</div>`;
  } else {
    body = `<p class="mut">Какой тон у выделенного слога?</p><div class="syls">${w.sy.map((x, i) => `<span class="sy ${i === si ? 'hl' : 'pl'}">${answered ? L(x, true) : esc(strip(x))}</span>`).join('')}</div>
     <div class="tones">${Object.entries(TONE).map(([k, v]) => `<button class="tn ${answered ? (k === tn ? 'right' : k === s.ans ? 'wrong' : '') : ''}" data-act="tone" data-k="${k}" ${answered ? 'disabled' : ''}><b class="${k}">${v[0]}</b><span>${v[1]}</span><em>${v[2]}</em></button>`).join('')}</div>`;
  }
  const fb = answered ? `<div class="sys ${s.last ? 'good' : 'bad'}">${s.last ? `<b>Верно!</b>${s.combo > 1 ? ` Серия ×${s.combo}` : ''}` : '<b>Не угадали.</b>'} ${L(w.lt, true)} — ${esc(w.ru)}${s.mode === 'tone' ? `. ${TONE[tn][1]}: ${TONE[tn][2]}.` : ''}</div>` : '';
  return `<div class="ses">${closeBtn(s.i / s.p.length)}<div class="stitle"><b>${s.mode === 'where' ? 'Где ударение?' : 'Какой тон?'}</b><span>${s.i + 1} из 10 · очков ${s.score}</span></div>
   <div class="sgame"><p class="sru">${esc(w.ru)}</p>${body}${sayBtn(w.lt)}${fb}</div>
   <div class="tray">${answered ? `<button class="btn big" data-act="snext">Дальше</button>` : '<p class="mut c">Выберите ответ</p>'}</div></div>`;
};
function stressAnswer(ok, ans) {
  const s = session; s.ans = ans; s.last = ok;
  if (ok) { s.score++; s.combo++; const p = 2 + Math.min(s.combo - 1, 3); s.earned += p; earn(p); } else s.combo = 0;
  render();
}
function afterSession() { const c = document.getElementById('chat'); if (c) c.scrollTop = c.scrollHeight; const i = document.getElementById('inp'); if (i) i.focus({preventScroll:true}); }

/* урок: учим → правило → тренировка → готово */
const wordsOf = t => t.replace(/[.,!?…]/g, '').split(' ').filter(Boolean);
const shuffle = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
function startLesson(id) { const l = LBY[id]; session = {type:'lesson', l, stage:l.drills ? 'rule' : 'learn', i:0, earned:0, ex:[], ei:0}; render(); scrollTo(0, 0); if (!l.drills) speak(l.items[0].lt); }
function startPractice() { const s = session; s.ex = buildEx(s.l); s.ei = 0; s.stage = 'practice'; render(); scrollTo(0, 0); }
/* тренировка без урока: одна тема или смесь всех */
function startDrill(id) {
  const l = id === 'mix' ? {id:'mix', t:'Mišrì treniruõtė', ru:'Смешанная тренировка', icon:'grid', drills:shuffle(GLES.flatMap(x => x.drills)).slice(0, 12)} : LBY[id];
  session = {type:'lesson', l, stage:'practice', i:0, earned:0, ex:buildEx(l), ei:0, drillOnly:true}; render(); scrollTo(0, 0);
}
function lessonNext() {
  const s = session, l = s.l;
  if (s.i < l.items.length - 1) { s.i++; render(); speak(l.items[s.i].lt); return; }
  if (l.drills) return startPractice();
  s.stage = 'rule'; render(); scrollTo(0, 0);
}
const gfull = d => d.q.replace('___', d.a);
function buildEx(l) {
  if (l.drills) { /* сначала выбрать форму, потом написать самому */
    const ch = shuffle(l.drills).map(d => ({k:'D', d, opts:shuffle([d.a, ...d.o])}));
    const ty = shuffle(l.drills.filter(d => !d.o.some(o => loose(o) === loose(d.a)))).slice(0, 5).map(d => ({k:'T', d}));
    return [...ch, ...ty];
  }
  const its = l.items, rec = [], prod = [];
  const others = (it, key, f) => shuffle(its.filter(x => x !== it && x[key] !== it[key] && (!f || f(x)))).slice(0, 2);
  its.forEach(it => {
    rec.push({k:'A', it, opts:shuffle([it, ...others(it, 'ru')])});
    if (it.u) return;
    const w = wordsOf(it.lt);
    if (w.length >= 2) {
      const pool = [...new Set(its.filter(x => x !== it).flatMap(x => wordsOf(x.lt)))].filter(x => !w.some(y => y.toLowerCase() === x.toLowerCase()));
      prod.push({k:'C', it, tiles:shuffle([...w, ...shuffle(pool).slice(0, 2)]), picked:[]});
    } else prod.push({k:'B', it, opts:shuffle([it, ...others(it, 'lt', x => !x.u)])});
  });
  return [...shuffle(rec), ...shuffle(prod)];
}
function exDone(ok) {
  const s = session, e = s.ex[s.ei]; e.res = ok;
  if (ok && !e.retry) { s.earned += 2; earn(2); }
  if (!ok && !e.retry) s.ex.push({...e, res:null, sel:null, typed:null, picked:[], tiles:e.tiles ? shuffle(e.tiles) : e.tiles, opts:e.opts ? shuffle(e.opts) : e.opts, retry:true});
  render();
}
function gcheck() {
  const s = session, e = s.ex[s.ei], i = document.getElementById('inp'); if (!i || e.res != null) return;
  const v = i.value.trim(); if (!v) { i.focus(); return; }
  e.typed = v; exDone(loose(v) === loose(e.d.a));
}
function exNext() {
  const s = session; s.ei++;
  if (s.ei >= s.ex.length) {
    s.stage = 'ready';
    if (s.drillOnly) { s.right = s.ex.filter(e => !e.retry && e.res).length; s.total = s.ex.filter(e => !e.retry).length; save(); checkBadges(); render(); return; }
    const first = !S.lessons[s.l.id]; S.lessons[s.l.id] = true;
    s.l.items.forEach((it, i) => { const id = 'L-' + s.l.id + '-' + i; if (!it.u && !S.cards[id]) rate(id, 2); });
    if (first) { s.earned += 10; earn(10); } else save();
  }
  render();
}
SES.lesson = () => {
  const s = session, l = s.l, n = (l.items || []).length, G = !!l.drills;
  const top = p => `${closeBtn(p)}<div class="stitle">${icon(l.icon)}<b>${L(l.t)}</b><span>${esc(l.ru)}</span></div>`;
  if (s.stage === 'learn') {
    const it = l.items[s.i];
    return `<div class="ses">${top(G ? .2 + s.i / n * .25 : s.i / n * .45)}<p class="stage">${G ? `Шаг 2 из 3 · Примеры: ${s.i + 1} из ${n}` : `Шаг 1 из 3 · Новые фразы: ${s.i + 1} из ${n}`}</p>
     <div class="fc learn">${it.u ? '<span class="tagn">нужно понимать</span>' : '<span class="tagn say2">нужно уметь сказать</span>'}
      <div class="flt">${L(it.lt)}</div>${sayBtn(it.lt)}<div class="fru">${esc(it.ru)}</div>${it.n ? `<p class="expl">${L(it.n)}</p>` : ''}</div>
     <div class="tray"><div class="row nav">${s.i || G ? '<button class="btn ghost" data-act="lprev">Назад</button>' : ''}<button class="btn grow" data-act="lnext">${s.i < n - 1 ? 'Дальше' : G ? 'К упражнениям' : 'К правилу'}</button></div></div></div>`;
  }
  if (s.stage === 'rule') {
    const r = ruleOf(l);
    return `<div class="ses">${top(G ? .05 : .45)}<p class="stage">${G ? 'Шаг 1 из 3 · Правило: прочитайте спокойно, таблица останется в разделе «Правила»' : 'Шаг 2 из 3 · Правило'}</p>
     <div class="sbody"><div class="card rb"><h2 class="rt"><span class="lt">${esc(r.t)}</span></h2>${r.ru ? `<p class="mut">${esc(r.ru)}</p>` : ''}${r.html}</div></div>
     <div class="tray"><div class="row nav">${G ? '' : '<button class="btn ghost" data-act="lprev">Назад</button>'}<button class="btn grow" data-act="${G ? 'lexamples' : 'lpractice'}">${G ? 'Посмотреть примеры' : 'Тренироваться'}</button></div></div></div>`;
  }
  if (s.stage === 'practice') {
    const e = s.ex[s.ei], done = e.res != null;
    let q, body;
    const gq = d => `<div class="gq lt3">${d.q.split('___').map(x => L(x)).join(`<span class="gap">${done ? L(d.a) : '?'}</span>`)}</div><p class="ghint">Подсказка: <span class="lt2">${L(d.h)}</span></p>`;
    if (e.k === 'D') { q = `<p class="mut">Выберите правильную форму</p>${gq(e.d)}`;
      body = `<div class="choices">${e.opts.map((o, i) => `<button class="ch lt3 ${done ? (o === e.d.a ? 'right' : i === e.sel ? 'wrong' : '') : ''}" data-act="lchoose" data-i="${i}" ${done ? 'disabled' : ''}>${L(o)}</button>`).join('')}</div>`; }
    else if (e.k === 'T') { q = `<p class="mut">Напишите пропущенное слово сами</p>${gq(e.d)}`;
      body = done ? `<div class="typed ${e.res ? 'right' : 'wrong'}">${esc(e.typed)}</div>` : `<input id="inp" class="inp" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Ударения ставить не нужно">
       <div class="keys">${'ą č ę ė į š ų ū ž'.split(' ').map(k => `<button data-act="key" data-k="${k}">${k}</button>`).join('')}</div>`; }
    else if (e.k === 'A') { q = `<p class="mut">Что это значит?</p><div class="flt sm">${L(e.it.lt)}</div>${sayBtn(e.it.lt)}`;
      body = `<div class="choices">${e.opts.map((o, i) => `<button class="ch ${done ? (o === e.it ? 'right' : i === e.sel ? 'wrong' : '') : ''}" data-act="lchoose" data-i="${i}" ${done ? 'disabled' : ''}>${esc(o.ru)}</button>`).join('')}</div>`; }
    else if (e.k === 'B') { q = `<p class="mut">Как сказать по-литовски?</p><div class="fru big">${esc(e.it.ru)}</div>`;
      body = `<div class="choices">${e.opts.map((o, i) => `<button class="ch lt3 ${done ? (o === e.it ? 'right' : i === e.sel ? 'wrong' : '') : ''}" data-act="lchoose" data-i="${i}" ${done ? 'disabled' : ''}>${L(o.lt)}</button>`).join('')}</div>`; }
    else { q = `<p class="mut">Соберите фразу по-литовски</p><div class="fru big">${esc(e.it.ru)}</div>`;
      body = `<div class="built">${e.picked.map((t, i) => `<button class="tile" data-act="lunpick" data-i="${i}" ${done ? 'disabled' : ''}>${L(t)}</button>`).join('')}</div>
       <div class="tiles">${e.tiles.map((t, i) => `<button class="tile" data-act="lpick" data-i="${i}" ${done || e.picked.includes(t) ? 'disabled' : ''}>${L(t)}</button>`).join('')}</div>`; }
    const fb = !done ? '' : e.d ? `<div class="sys ${e.res ? 'good' : 'bad'}">${e.res ? '<b>Верно!</b>' : '<b>Не совсем.</b> Правильно:'} <span class="lt2">${L(gfull(e.d))}</span> — ${esc(e.d.ru)}<br><span class="mut">${L(e.d.w)}</span>${e.res && e.k === 'T' && norm(e.typed) !== norm(e.d.a) ? `<br>Засчитано. Проверьте литовские буквы: <span class="lt2">${L(e.d.a)}</span>` : ''}${!e.res ? '<br>Это задание вернётся в конце.' : ''}</div>`
      : `<div class="sys ${e.res ? 'good' : 'bad'}">${e.res ? '<b>Верно!</b>' : '<b>Не совсем.</b> Правильно:'} <span class="lt2">${L(e.it.lt)}</span> — ${esc(e.it.ru)}${e.it.n ? `<br><span class="mut">${L(e.it.n)}</span>` : ''}${!e.res ? '<br>Это задание вернётся в конце.' : ''}</div>`;
    const btn = done ? '<button class="btn big" data-act="lexnext">Дальше</button>' : e.k === 'C' ? '<button class="btn big" data-act="lcheck">Проверить</button>' : e.k === 'T' ? '<button class="btn big" data-act="gcheck">Проверить</button>' : '<p class="mut c">Выберите ответ</p>';
    return `<div class="ses">${top(s.drillOnly ? s.ei / s.ex.length : .45 + .55 * s.ei / s.ex.length)}<p class="stage">${s.drillOnly ? 'Тренировка' : 'Шаг 3 из 3 · Тренировка'}: ${Math.min(s.ei + 1, s.ex.length)} из ${s.ex.length}</p>
     <div class="sgame">${q}${body}${fb}</div><div class="tray">${btn}</div></div>`;
  }
  if (s.drillOnly) return `<div class="ses">${top(1)}<div class="tray fin">${MASCOT('happy', 84)}<p><b>Тренировка окончена!</b> С первого раза верно: ${s.right} из ${s.total}. Янтаря: +${s.earned}</p>
   <p class="mut">${s.right === s.total ? 'Отлично, без единой ошибки!' : 'Ошибки — это нормально: каждое повторение закрепляет форму.'}</p>
   <div class="row c"><button class="btn ghost" data-act="close">Готово</button><button class="btn" data-act="drill" data-id="${l.id}">Ещё раз</button></div></div></div>`;
  const sc = sceneOf(l.id), cnt = l.items.filter(it => !it.u).length;
  return `<div class="ses">${top(1)}<div class="tray fin">${MASCOT('happy', 84)}<p><b>Урок пройден!</b> Янтаря: +${s.earned}</p>
   <p class="mut">${cnt} фраз добавлены в повторения — они вернутся в разделе «Слова».</p>
   ${sc ? `<p>Теперь вы готовы к разговору: в нём понадобится всё, что вы только что выучили.</p><div class="row c"><button class="btn ghost" data-act="close">Позже</button><button class="btn" data-act="scene" data-id="${sc.id}">Начать разговор</button></div>`
        : `<div class="row c"><button class="btn ghost" data-act="close">Готово</button>${G ? `<button class="btn" data-act="drill" data-id="${l.id}">Потренироваться ещё</button>` : ''}</div>`}</div></div>`;
};
/* ---------- тренажёр окончаний: слово + падеж/лицо → форма ---------- */
const F = C.forms;
const CASE = [['Kas?', 'кто? что?'], ['Kõ?', 'кого? чего?'], ['Kám?', 'кому? чему?'], ['Ką̃?', 'кого? что?'], ['Kuõ?', 'кем? чем?'], ['Kur̃?', 'где?']];
const PERS = ['àš', 'tù', 'jìs, jì, jiẽ', 'mẽs', 'jū̃s'];
const TENSE = {pres:'сейчас · настоящее', past:'вчера · прошедшее', fut:'завтра · будущее'};
const FSETS = [
  {id:'sg', t:'Падежи', d:'единственное число', ic:'grid'},
  {id:'pl', t:'Падежи', d:'множественное число', ic:'grid'},
  {id:'pres', t:'Глаголы', d:'настоящее время', ic:'run'},
  {id:'past', t:'Глаголы', d:'прошедшее время', ic:'clip'},
  {id:'fut', t:'Глаголы', d:'будущее время', ic:'bus'},
  {id:'all', t:'Всё', d:'вперемешку', ic:'abc'}];
function fKeys(set) {
  const out = [];
  if (['sg', 'pl', 'all'].includes(set)) F.nouns.forEach(n => ['sg', 'pl'].forEach(num => {
    if (!n[num] || (set !== 'all' && set !== num)) return;
    n[num].forEach((f, c) => { if (num === 'sg' && c === 0) return; out.push(`n|${n.lt}|${num}|${c}`); }); }));
  if (['pres', 'past', 'fut', 'all'].includes(set)) F.verbs.forEach(v => ['pres', 'past', 'fut'].forEach(t => {
    if (set !== 'all' && set !== t) return; v[t].forEach((f, i) => out.push(`v|${v.lt}|${t}|${i}`)); }));
  return out;
}
const weakKeys = () => Object.keys(S.fm || {}).filter(k => S.fm[k].e > 0 && S.fm[k].r < 2);
function fItem(key) {
  const [k, lemma, a, b] = key.split('|'), i = +b;
  if (k === 'n') { const n = F.nouns.find(x => x.lt === lemma);
    return {key, lemma, ru:n.ru, kind:'n', num:a, c:i, ans:n[a][i], para:[...n.sg, ...(n.pl || [])], word:n}; }
  const v = F.verbs.find(x => x.lt === lemma);
  return {key, lemma, ru:v.ru, kind:'v', t:a, p:i, ans:v[a][i], para:[...v.pres, ...v.past, ...v.fut], word:v};
}
function startForms(set) {
  const fm = S.fm || (S.fm = {});
  let pool = set === 'weak' ? [...new Set([...weakKeys(), ...fKeys('all')])] : fKeys(set);
  pool = pool.filter(k => { try { return !!fItem(k).ans; } catch (e) { return false; } });
  if (!pool.length) return;
  const weak = shuffle(pool.filter(k => fm[k] && fm[k].e > 0 && fm[k].r < 2)).slice(0, set === 'weak' ? 8 : 5);
  const rest = shuffle(pool.filter(k => !weak.includes(k)));
  const keys = [...weak, ...rest].slice(0, 12);
  const q = shuffle(keys).map(k => { const it = fItem(k), st = fm[k];
    const typing = st && st.r >= 1;
    const opts = typing ? null : shuffle([it.ans, ...shuffle([...new Set(it.para.filter(f => norm(f) !== norm(it.ans)))]).filter((f, j, a) => a.findIndex(x => norm(x) === norm(f)) === j).slice(0, 3)]);
    return {...it, typing, opts, res:null}; });
  session = {type:'forms', set, q, i:0, earned:0, right:0, total:q.length}; render(); scrollTo(0, 0);
}
function fDone(ok, given) {
  const s = session, e = s.q[s.i]; e.res = ok; e.given = given;
  if (!e.retry) {
    const st = S.fm[e.key] || (S.fm[e.key] = {r:0, e:0});
    if (ok) { st.r++; s.right++; S.fmOk = (S.fmOk || 0) + 1; s.earned += 2; earn(2); }
    else { st.e++; st.r = 0; save(); s.q.push({...e, res:null, given:null, retry:true, typing:false, opts:e.opts || shuffle([e.ans, ...shuffle([...new Set(e.para.filter(f => norm(f) !== norm(e.ans)))]).slice(0, 3)])}); }
  }
  render();
}
function fcheck() {
  const s = session, e = s.q[s.i], i = document.getElementById('inp'); if (!i || e.res != null) return;
  const v = i.value.trim(); if (!v) { i.focus(); return; }
  fDone(loose(v) === loose(e.ans), v);
}
/* выделяем окончание: общая с начальной формой часть — основа */
function endHL(lemma, form) {
  const a = clusters(lemma).map(c => strip(c).toLowerCase()), b = clusters(form);
  let k = 0; while (k < a.length && k < b.length - 1 && strip(b[k]).toLowerCase() === a[k]) k++;
  return `${L(b.slice(0, k).join(''))}<span class="endg">${L(b.slice(k).join(''))}</span>`;
}
function fTable(e) {
  if (e.kind === 'n') { const n = e.word;
    return `<table class="ft"><tr><th></th><th>ед. ч.</th>${n.pl ? '<th>мн. ч.</th>' : ''}</tr>${CASE.map((c, i) => `<tr><td>${esc(c[1])}</td><td class="${e.num === 'sg' && e.c === i ? 'on' : ''}">${endHL(n.lt, n.sg[i])}</td>${n.pl ? `<td class="${e.num === 'pl' && e.c === i ? 'on' : ''}">${endHL(n.lt, n.pl[i])}</td>` : ''}</tr>`).join('')}</table>`; }
  const v = e.word;
  return `<table class="ft"><tr><th></th><th>сейчас</th><th>вчера</th><th>завтра</th></tr>${PERS.map((p, i) => `<tr><td>${L(p)}</td>${['pres', 'past', 'fut'].map(t => `<td class="${e.t === t && e.p === i ? 'on' : ''}">${L(v[t][i])}</td>`).join('')}</tr>`).join('')}</table>`;
}
SES.forms = () => {
  const s = session, set = FSETS.find(x => x.id === s.set) || {t:'Мои ошибки', d:'повторение'};
  const top = p => `${closeBtn(p)}<div class="stitle">${icon('grid')}<b>Окончания</b><span>${esc(set.t)}: ${esc(set.d)}</span></div>`;
  if (s.i >= s.q.length) {
    const wk = weakKeys().length;
    return `<div class="ses">${top(1)}<div class="tray fin">${MASCOT('happy', 84)}<p><b>Готово!</b> С первого раза верно: ${s.right} из ${s.total}. Янтаря: +${s.earned}</p>
     <p class="mut">${wk ? `Форм с ошибками: ${wk}. Они будут попадаться чаще, пока вы не ответите на них дважды подряд.` : 'Ошибок, которые нужно повторить, нет.'}</p>
     <div class="row c"><button class="btn ghost" data-act="close">Готово</button><button class="btn" data-act="forms" data-set="${s.set}">Ещё 12</button></div></div></div>`;
  }
  const e = s.q[s.i], done = e.res != null;
  const chip = e.kind === 'n' ? `<span class="lt">${esc(CASE[e.c][0])}</span> ${esc(CASE[e.c][1])} · ${e.num === 'pl' ? '<b>мн. ч.</b>' : 'ед. ч.'}`
    : `<span class="lt">${esc(PERS[e.p])}</span> · ${esc(TENSE[e.t])}`;
  const body = e.typing
    ? (done ? `<div class="typed ${e.res ? 'right' : 'wrong'}">${esc(e.given)}</div>` : `<input id="inp" class="inp" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Форма слова, без ударений">
       <div class="keys">${'ą č ę ė į š ų ū ž'.split(' ').map(k => `<button data-act="key" data-k="${k}">${k}</button>`).join('')}</div>`)
    : `<div class="choices">${e.opts.map((o, i) => `<button class="ch lt3 ${done ? (o === e.ans ? 'right' : i === e.sel ? 'wrong' : '') : ''}" data-act="fchoose" data-i="${i}" ${done ? 'disabled' : ''}>${L(o)}</button>`).join('')}</div>`;
  const fb = done ? `<div class="sys ${e.res ? 'good' : 'bad'}">${e.res ? '<b>Верно!</b>' : '<b>Не совсем.</b> Правильно:'} <span class="lt2 big">${endHL(e.lemma, e.ans)}</span>
     ${e.res && e.typing && norm(e.given) !== norm(e.ans) ? '<br>Засчитано. Проверьте литовские буквы.' : ''}${!e.res ? '<br>Это задание вернётся в конце.' : ''}
     <details class="ftd" ${e.res ? '' : 'open'}><summary>Все формы слова</summary>${fTable(e)}</details></div>` : '';
  const btn = done ? '<button class="btn big" data-act="fnext">Дальше</button>' : e.typing ? '<button class="btn big" data-act="fcheck">Проверить</button>' : '<p class="mut c">Выберите форму</p>';
  return `<div class="ses">${top(s.i / s.q.length)}<p class="stage">${e.typing ? 'Напишите сами' : 'Выберите'} · ${Math.min(s.i + 1, s.q.length)} из ${s.q.length}</p>
   <div class="sgame"><div class="fq"><div class="flt sm">${L(e.lemma)}</div><div class="fru">${esc(e.ru)}</div><div class="fchip">${chip}</div></div>${body}${fb}</div><div class="tray">${btn}</div></div>`;
};

SES.menu = () => {
  const l = session.l, sc = sceneOf(l.id);
  return `<div class="ses">${closeBtn(0)}<div class="menu">${MASCOT('happy', 84)}<h2 class="lt">${esc(l.t)}</h2><p class="mut">${esc(l.ru)}</p>
   ${sc ? `<button class="card task hi" data-act="scene" data-id="${sc.id}"><span class="tico">${icon(l.icon)}</span><span><small>Разговор</small><b>Поговорить</b><em>Применить фразы урока</em></span>${stars(S.stars[sc.id] || 0)}</button>` : ''}
   ${l.drills ? `<button class="card task hi" data-act="drill" data-id="${l.id}"><span class="tico">${icon(l.icon)}</span><span><small>Упражнения</small><b>Потренироваться</b><em>Выбрать и написать формы — в новом порядке</em></span></button>` : ''}
   <button class="card task" data-act="lstart" data-id="${l.id}"><span class="tico words">↺</span><span><small>Урок</small><b>Пройти урок ещё раз</b><em>${l.drills ? 'Правило, примеры и упражнения' : 'Фразы, правило и тренировка'}</em></span></button></div></div>`;
};

/* ---------- события ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act, s = session;
  switch (a) {
    case 'scene': startScene(b.dataset.id); break;
    case 'lesson': if (S.lessons[b.dataset.id]) { session = {type:'menu', l:LBY[b.dataset.id]}; render(); } else startLesson(b.dataset.id); break;
    case 'lstart': startLesson(b.dataset.id); break;
    case 'lnext': lessonNext(); break;
    case 'lprev': if (s.stage === 'rule') { s.stage = 'learn'; s.i = s.l.items.length - 1; } else if (s.i > 0) s.i--; else if (s.l.drills) s.stage = 'rule'; render(); break;
    case 'lexamples': s.stage = 'learn'; s.i = 0; render(); scrollTo(0, 0); speak(s.l.items[0].lt); break;
    case 'lpractice': startPractice(); break;
    case 'drill': startDrill(b.dataset.id); break;
    case 'forms': startForms(b.dataset.set); break;
    case 'fchoose': { const e = s.q[s.i]; e.sel = +b.dataset.i; fDone(e.opts[e.sel] === e.ans, e.opts[e.sel]); break; }
    case 'fcheck': fcheck(); break;
    case 'fnext': s.i++; render(); scrollTo(0, 0); break;
    case 'gcheck': gcheck(); break;
    case 'lchoose': { const e = s.ex[s.ei]; e.sel = +b.dataset.i; exDone(e.d ? e.opts[e.sel] === e.d.a : e.opts[e.sel] === e.it); break; }
    case 'lpick': { const e = s.ex[s.ei]; e.picked.push(e.tiles[+b.dataset.i]); render(); break; }
    case 'lunpick': { const e = s.ex[s.ei]; e.picked.splice(+b.dataset.i, 1); render(); break; }
    case 'lcheck': { const e = s.ex[s.ei]; if (!e.picked.length) break; exDone(norm(e.picked.join(' ')) === norm(wordsOf(e.it.lt).join(' '))); break; }
    case 'lexnext': exNext(); break;
    case 'cheat': { s.first = false; const its = LBY[s.sc.id].items.filter(it => !it.u);
      dsys(`<b>Фразы урока:</b><br>${its.map(it => `<span class="lt2">${L(it.lt)}</span> — ${esc(it.ru)}`).join('<br>')}`); render(); break; }
    case 'words': startWords(b.dataset.topic || ''); break;
    case 'stress': startStress(b.dataset.mode); break;
    case 'topic': wordsTopic = b.dataset.id; render(); scrollTo(0, 0); break;
    case 'close': session = null; render(); break;
    case 'say': speak(b.dataset.t); break;
    case 'mode': s.mode = b.dataset.m; s.picked = []; render(); break;
    case 'pick': s.picked.push(s.tiles[+b.dataset.i]); render(); break;
    case 'unpick': s.picked.splice(+b.dataset.i, 1); render(); break;
    case 'key': { const i = document.getElementById('inp'), p = i.selectionStart ?? i.value.length; i.value = i.value.slice(0, p) + b.dataset.k + i.value.slice(i.selectionEnd ?? p); i.focus(); i.setSelectionRange(p + 1, p + 1); break; }
    case 'check': dcheck(s.mode === 'tiles' ? s.picked.join(' ') : (document.getElementById('inp').value || '')); break;
    case 'hint': { s.first = false; s.hint++; const v = fill(s.step.opts[0].say[0]);
      dsys(`Подсказка: <span class="lt2">${s.hint === 1 ? L(v.split(' ').map(w => w.normalize('NFD')[0] + '…').join(' ')) : L(v)}</span>${s.hint === 1 ? ' — нажмите ещё раз, чтобы увидеть целиком' : ''}`); render(); break; }
    case 'flip': s.flip = true; render(); break;
    case 'rate': { const g = +b.dataset.g, id = s.q[s.i];
      if (s.fresh.has(id) && !S.cards[id]) { S.newDays[day()] = (S.newDays[day()] || 0) + 1; }
      rate(id, g);
      if (g === 0 && !s.again[id]) { s.again[id] = 1; s.q.push(id); }
      const p = g === 0 ? 1 : 2; s.earned += p; s.i++; s.flip = false; earn(p); render(); break; }
    case 'sy': { const i = +b.dataset.i, w = s.p[s.i]; stressAnswer(i === stressIdx(w.sy), i); break; }
    case 'tone': { const w = s.p[s.i], si = stressIdx(w.sy), tn = toneOf(clusters(w.sy[si]).find(c => toneOf(c))); stressAnswer(b.dataset.k === tn, b.dataset.k); break; }
    case 'snext': s.i++; s.ans = null;
      if (s.i >= s.p.length && s.score > S.stressBest) { S.stressBest = s.score; save(); checkBadges(); }
      render(); break;
    case 'who': pickProfile(b.dataset.id); break;
    case 'famnew': newFamily(); render(); break;
    case 'famset': setFamily(document.getElementById('famin').value, false); render(); break;
    case 'famsync': syncAll(false); render(); break;
    case 'famcopy': { const c = fmtFam(fam); try { navigator.clipboard.writeText(c).then(() => toast('Код скопирован'), () => toast(c)); } catch (err) { toast(c); } break; }
    case 'famoff': if (!famArm) { famArm = true; render(); } else { famArm = false; fam = ''; try { localStorage.removeItem(FAM); } catch (err) {} toast('Синхронизация отключена на этом телефоне'); render(); } break;
    case 'logout': logout(); break;
    case 'setname': { const v = document.getElementById('nm').value.trim(); if (v) { S.name = v; save(); render(); } break; }
    case 'saveset': S.name = document.getElementById('nm').value.trim(); S.goal = +document.getElementById('goal').value; S.newPerDay = +document.getElementById('npd').value;
      S.showStress = document.getElementById('ss').checked; S.showRu = document.getElementById('sr').checked; save(); toast('Сохранено'); render(); break;
    case 'copy': { const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
      const done = () => toast('Код скопирован');
      try { navigator.clipboard.writeText(code).then(done, () => { document.getElementById('bk').value = code; toast('Скопируйте код из поля ниже'); }); } catch (err) { document.getElementById('bk').value = code; toast('Скопируйте код из поля ниже'); } break; }
    case 'restore': try { const o = JSON.parse(decodeURIComponent(escape(atob(document.getElementById('bk').value.trim())))); S = Object.assign(blank(), o); save(); toast('Прогресс восстановлен'); render(); } catch (err) { toast('Код не подошёл'); } break;
    case 'reset': if (!resetArm) { resetArm = true; render(); } else { resetArm = false; S = Object.assign(blank(), {name:(PROFILES.find(x => x.id === who) || {}).lt || ''}); save(); toast('Прогресс сброшен'); render(); } break;
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'inp') { e.preventDefault(); if (session && session.type === 'lesson') gcheck(); else if (session && session.type === 'forms') fcheck(); else dcheck(e.target.value); }
  if (e.key === 'Enter' && e.target.id === 'nm' && route() === 'today') { e.preventDefault(); document.querySelector('[data-act=setname]')?.click(); }
});

render();
syncAll();
if ('serviceWorker' in navigator && location.protocol === 'https:') { try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {} }
}
