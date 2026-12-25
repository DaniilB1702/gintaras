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
  let o = '', w = '', lat = false;
  const flush = () => { if (w) o += lat ? `<span class="wd">${w}</span>` : w; w = ''; lat = false; };
  clusters(String(s)).forEach(c => {
    const k = toneOf(c), h = !k ? esc(c.normalize('NFC')) : (S.showStress || force) ? `<b class="${k}">${esc(c.normalize('NFC'))}</b>` : esc(strip(c));
    if (/^\p{Script=Latin}/u.test(c)) { if (!lat) flush(); lat = true; w += h; } else { flush(); o += h; }
  });
  flush(); return o;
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
  const body = JSON.stringify({fields});
  /* браузеры не отправляют при закрытии больше 64 КБ — тогда шлём обычным запросом */
  const r = await fetch(docUrl(Object.keys(fields)), {method:'PATCH', headers:{'Content-Type':'application/json'}, body, keepalive:keepalive && new Blob([body]).size < 6e4});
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
const eod = () => { const d = new Date(); d.setHours(23, 59, 59, 999); return +d; };
/* карточка «на сегодня» доступна с самого утра, а не в тот же час, что в прошлый раз */
const dueIds = () => { const t = now(), e = eod(); return Object.keys(S.cards).filter(id => W[id] && S.cards[id].due <= (S.cards[id].ivl >= 1 ? e : t)); };
const learned = () => Object.values(S.cards).filter(c => c.ivl >= 7).length;
const newLeft = () => Math.max(0, S.newPerDay - (S.newDays[day()] || 0));
/* FSRS-5 (открытый алгоритм, как в Anki): s — прочность памяти в днях, d — трудность слова 1–10,
   l — когда спрашивали (минуты), x — сколько раз забыли. ivl, due, ease, reps остаются для старых версий. */
const FW = [.40255, 1.18385, 3.173, 15.69105, 7.1949, .5345, 1.4604, .0046, 1.54575, .1192, 1.01925, 1.9395, .11, .29605, 2.2698, .2315, 2.9898, .51655, .6621];
const DAY = 864e5, clampD = v => Math.min(10, Math.max(1, v)), d0 = G => clampD(FW[4] - Math.exp(FW[5] * (G - 1)) + 1);
const lastOf = c => c.l ? c.l * 6e4 : (c.due || now()) - (c.ivl || 0) * DAY;
function upgrade(c) { /* старые карточки: переносим накопленный интервал */
  if (c.s > 0) return c;
  if (c.reps > 0 && c.ivl > 0) { c.l = Math.round(lastOf(c) / 6e4); c.s = Math.max(.5, c.ivl); c.d = clampD(5 + (2.5 - (c.ease || 2.5)) * 3.3); }
  return c;
}
/* вероятность, что слово ещё помнится прямо сейчас */
const fR = c => { const st = c.s || c.ivl; return st > 0 ? Math.pow(1 + 19 / 81 * Math.max(0, now() - lastOf(c)) / DAY / st, -.5) : 0; };
function rate(id, g) {
  const c = upgrade(S.cards[id] || (S.cards[id] = {due:0, ivl:0, ease:2.5, reps:0})), G = g + 1, t = now();
  if (!(c.s > 0)) { c.s = FW[g]; c.d = d0(G); }
  else {
    const el = (t - lastOf(c)) / DAY, r = fR(c);
    if (el < .4) c.s *= Math.exp(FW[17] * (G - 3 + FW[18]));
    else {
      S.rv = S.rv || [0, 0]; S.rv[0]++; if (g) S.rv[1]++;
      if (!g) c.s = Math.min(c.s, FW[11] * Math.pow(c.d, -FW[12]) * (Math.pow(c.s + 1, FW[13]) - 1) * Math.exp(FW[14] * (1 - r)));
      else c.s *= 1 + Math.exp(FW[8]) * (11 - c.d) * Math.pow(c.s, -FW[9]) * (Math.exp(FW[10] * (1 - r)) - 1) * (G === 2 ? FW[15] : G === 4 ? FW[16] : 1);
    }
    const nd = c.d - FW[6] * (G - 3) * (10 - c.d) / 9; c.d = clampD(FW[7] * d0(4) + (1 - FW[7]) * nd);
  }
  c.s = Math.round(Math.min(730, Math.max(.1, c.s)) * 100) / 100; c.d = Math.round(c.d * 100) / 100; c.l = Math.round(t / 6e4);
  if (!g) { c.ivl = 0; c.reps = 0; c.x = (c.x || 0) + 1; c.due = t + 6e5; return; }
  const fz = c.s > 3 ? 1 + (Math.random() - .5) * .1 : 1;
  c.ivl = Math.round(Math.min(365, Math.max(1, c.s * fz)) * 10) / 10; c.reps = (c.reps || 0) + 1; c.due = Math.round(t + c.ivl * DAY);
}
/* забыли, но в этом же занятии вспомнили: ждём до завтра */
function settle(id) { const c = S.cards[id]; if (c.ivl >= 1) return; c.ivl = 1; c.reps = 1; c.l = Math.round(now() / 6e4); c.due = Math.round(now() + DAY); }

/* ---------- озвучка ---------- */
let voice = null;
function loadVoice() { try { voice = speechSynthesis.getVoices().filter(v => /^lt/i.test(v.lang)).sort((a, b) => /enhanced|premium|natural/i.test(b.name) - /enhanced|premium|natural/i.test(a.name))[0] || null; } catch (e) { voice = null; } }
if ('speechSynthesis' in window) { loadVoice(); speechSynthesis.onvoiceschanged = () => { const had = !!voice; loadVoice(); if (!!voice !== had && !session) render(); }; }
function speak(t, r = .85) { if (!voice) return; try { const u = new SpeechSynthesisUtterance(strip(t).replace(/…/g, '')); u.voice = voice; u.lang = voice.lang; u.rate = r; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} }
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
  {id:'words250', t:'250 слов', d:'Начать учить 250 слов', ok:() => Object.keys(S.cards).length >= 250},
  {id:'learned500', t:'500 выучено', d:'Довести 500 слов до «выучено»', ok:() => learned() >= 500},
  {id:'trains10', t:'Привычка', d:'10 занятий', ok:() => (S.trains || 0) >= 10},
  {id:'spoke20', t:'Голос', d:'20 фраз вслух, которые распознал телефон', ok:() => (S.spoke || 0) >= 20},
  {id:'exam1', t:'Экзаменатор', d:'Пройти пробный экзамен', ok:() => (S.exams || 0) >= 1},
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
const ROUTES = ['today', 'path', 'gym', 'stress', 'words', 'grammar', 'me'];
const route = () => { const h = location.hash.slice(1); return ROUTES.includes(h) ? h : 'today'; };
let session = null;
function render() {
  if (!who) { document.body.classList.add('in-session'); view.innerHTML = PICK(); return; }
  head();
  document.body.classList.toggle('in-session', !!session);
  if (session) { view.innerHTML = SES[session.type](); ltFix(); afterSession(); return; }
  const r = route(), tab = r === 'stress' ? 'gym' : r;
  document.querySelectorAll('.tab').forEach(t => t.setAttribute('aria-current', t.dataset.r === tab ? 'page' : 'false'));
  view.innerHTML = SCR[r]();
  ltFix();
}
function ltFix() { view.querySelectorAll('.lt').forEach(el => { if (!el.dataset.done) { el.innerHTML = L(el.textContent); el.dataset.done = 1; } }); }
window.addEventListener('hashchange', () => { closeWord(); session = null; render(); scrollTo(0, 0); });

/* ---------- экраны ---------- */
const nextScene = () => C.scenes.find(s => !S.stars[s.id]) || [...C.scenes].sort((a, b) => (S.stars[a.id] || 0) - (S.stars[b.id] || 0))[0];
const ring = (v, max) => { const p = Math.min(1, v / max), r = 34, c = 2 * Math.PI * r;
  return `<svg class="ring" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="${r}" class="rbg"/><circle cx="42" cy="42" r="${r}" class="rfg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p)}"/></svg>`; };

const SCR = {
today() {
  const t = S.days[day()] || 0, sc = nextScene(), due = dueIds().length, nl = newLeft(), nx = nextLesson(), pt = pendingTalk();
  const rules = [...C.grammar, ...LN.ref], g = rules[Math.floor(new Date() / 864e5) % rules.length];
  const greet = S.name ? `Lãbas, ${esc(S.name)}!` : 'Lãbas!';
  return `
  <section class="hero">
    <div class="hero-t">${MASCOT()}<div><h1 class="lt">${greet}</h1><p>${t >= S.goal ? 'Цель на сегодня выполнена. Puikù!' : 'Немного литовского каждый день — и экзамен будет не страшен.'}</p></div></div>
    <div class="goal">${ring(t, S.goal)}<div><b>${t} / ${S.goal}</b><span>янтаря сегодня</span></div>
      <div class="sk">${FLAME}<b>${streakAlive() ? S.streak : 0}</b><span>${S.freezes ? `дней · заморозок ${S.freezes}` : 'дней подряд'}</span></div></div>
  </section>
  ${isIOS && !standalone ? `<section class="card warnbox"><b>Чтобы прогресс не потерялся</b><p>Сейчас приложение открыто в браузере. Safari может со временем стереть прогресс, а во встроенном браузере Telegram или WhatsApp он не сохраняется вовсе.</p><p>Откройте эту страницу в <b>Safari</b> → кнопка «Поделиться» → <b>«На экран Домой»</b>, и занимайтесь через появившуюся иконку.</p></section>` : ''}
  <div class="card daily"><small>Главное на сегодня</small><b class="dt">Занятие дня</b>
   <p class="mut">${due || nl ? `${due ? `Повторить ${due}` : 'Повторений нет'}${nl ? ` · новых слов ${nl}` : ''}` : 'Слова на сегодня повторены'}. Приложение само подбирает задания: узнать, услышать, собрать, написать.</p>
   <div class="row nav"><button class="btn grow" data-act="daily" data-size="full">Начать</button><button class="btn ghost" data-act="daily" data-size="short">5 минут</button></div></div>
  <h2 class="sh">Дальше по курсу</h2>
  ${pt ? `<button class="card task hi" data-act="scene" data-id="${pt.id}"><span class="tico">${icon(pt.icon)}</span><span><small>Разговор · урок уже пройден</small><b class="lt">${esc(sceneOf(pt.id).t)}</b><em>Примените фразы урока в разговоре</em></span>${stars(0)}</button>` : ''}
  ${nx ? `<button class="card task ${pt ? '' : 'hi'}" data-act="lstart" data-id="${nx.id}"><span class="tico">${icon(nx.icon)}</span><span><small>${Object.keys(S.lessons).length ? 'Новый урок' : 'Первый урок'}</small><b class="lt">${esc(nx.t)}</b><em>${esc(nx.ru)}</em><span class="steps">${nx.drills ? 'Объяснение → Примеры → Упражнения' : `Фразы → Правило → Советы → Тренировка${sceneOf(nx.id) ? ' → Разговор' : ''}`}</span></span></button>`
     : (pt ? '' : `<button class="card task" data-act="scene" data-id="${sc.id}"><span class="tico">${icon(sc.icon)}</span><span><small>Повторить разговор</small><b class="lt">${esc(sc.t)}</b><em>${esc(sc.ru)}</em></span>${stars(S.stars[sc.id] || 0)}</button>`)}
  ${canHear() ? `<button class="card task" data-act="ear"><span class="tico words">${SPK}</span><span><small>Слух</small><b>Аудирование</b><em>12 слов и фраз на слух</em></span></button>` : ''}
  <button class="card task" data-act="exam" data-part="all"><span class="tico">A2</span><span><small>Проверка</small><b>Пробный экзамен</b><em>Слушание, чтение, письмо, говорение · около 15 минут</em></span></button>
  <h2 class="sh">Правило дня</h2>
  <details class="card rule"><summary><b class="lt">${esc(g.t)}</b> · ${esc(g.ru)}</summary><div class="rb">${H(g.html)}${LN.add[g.id] ? H(LN.add[g.id]) : ''}</div></details>`;
},
path() {
  const hot = (pendingTalk() || nextLesson() || {}).id;
  return `<h1 class="pt lt">Kẽlias</h1><p class="lead">Каждый урок: сначала новые фразы и правило, потом тренировка, и в конце — разговор, где всё это пригодится.</p>` +
  C.chapters.map((ch, ci) => `<section class="chap"><div class="chh"><span class="chn">${ci + 1}</span><div><b class="lt">${esc(ch.t)}</b><span>${esc(ch.ru)}</span></div></div>
   <div class="trail">${ch.lessons.map((id, i) => { const l = LBY[id], st = S.stars[id] || 0, ok = S.lessons[id], sc = sceneOf(id);
     return `<button class="node ${i % 2 ? 'r' : 'l'} ${ok ? 'done' : ''} ${hot === id ? 'next' : ''}" data-act="lesson" data-id="${id}"><span class="disc">${icon(l.icon, 'ni')}</span><span class="nl"><b class="lt">${esc(l.t)}</b><em>${esc(l.ru)}</em><span class="steps">${ok ? '✓ ' : ''}${l.drills ? 'грамматика' : 'урок'}${sc ? ` · разговор ${stars(st)}` : ''}</span></span></button>`; }).join('')}</div></section>`).join('');
},
gym() {
  const hd = hardIds().length, g = (act, em, t, d, ex = '') => `<button class="card game" data-act="${act}" ${ex}><span class="gbig">${em}</span><span><b>${t}</b><em>${d}</em></span></button>`;
  return `<h1 class="pt lt">Prãktika</h1><p class="lead">Четыре навыка экзамена и всё, что стоит потренировать отдельно.</p>
  <h2 class="sh">Слушать и говорить</h2>
  ${canHear() ? '' : `<div class="card warnbox"><b>Нет литовского голоса</b><p>Слушать не получится: на этом устройстве не нашёлся литовский голос. На iPhone его можно поискать в «Настройки → Универсальный доступ → Устный контент → Голоса → Литовский».</p></div>`}
  ${canHear() ? g('ear', '👂', 'Аудирование', 'Услышать и понять, потом написать диктант') : ''}
  ${g('gspeak', '🎙️', 'Говорение', 'Повторить фразу вслух и проверить себя')}
  ${g('go', 'lab<b class="tg">à</b>', 'Ударение', `Игры на ударение и тон · рекорд ${S.stressBest}/10`, 'data-to="stress"')}
  <h2 class="sh">Экзамен A2</h2>
  <button class="card task hi" data-act="exam" data-part="all"><span class="tico">A2</span><span><small>Все части сразу</small><b>Пробный экзамен</b><em>Около 15 минут, каждый раз другие задания</em></span></button>
  <div class="fsets">${[['listen', 'Аудирование', 'объявления и сообщения'], ['read', 'Чтение', 'тексты и вопросы'], ['write', 'Письмо', 'с проверкой букв'], ['speak', 'Говорение', 'вопросы и примеры'], ['konst', 'Конституция', 'второй экзамен для ПМЖ']].map(([k, t, d]) => `<button class="card fset" data-act="exam" data-part="${k}"><b>${t}</b><em>${d}</em></button>`).join('')}</div>
  <h2 class="sh">Слабые места</h2>
  ${hd ? g('hard', '🔥', 'Трудные слова', `${hd} ${plural(hd, 'слово', 'слова', 'слов')}, которые часто забываются`) : ''}
  ${g('forms', icon('grid', 'ni'), 'Окончания', weakKeys().length ? `Повторить ошибки: ${weakKeys().length}` : 'Падежи и времена: 12 заданий', `data-set="${weakKeys().length ? 'weak' : 'all'}"`)}
  ${g('drill', icon('abc', 'ni'), 'Предложения', 'Местоимения, глаголы, падежи и предлоги', 'data-id="mix"')}`;
},
stress() {
  return `<a class="back" href="#gym">← Практика</a><h1 class="pt lt">Kir̃tis</h1><p class="lead">Ударение в литовском свободное, поэтому его тренируем отдельно. Слова берутся из вашего словаря.</p>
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
  return `<h1 class="pt lt">Žõdžiai</h1><p class="lead">Ищите любое слово, даже в изменённой форме. Нажмите на него, чтобы увидеть разбор, все формы и примеры.</p>
  <input id="ws" class="inp srch" type="search" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Словарь: по-русски или по-литовски" aria-label="Поиск слова"><div id="wsr"></div><div id="wtop">
  <div class="stats"><div><b>${learned()}</b><span>выучено</span></div><div><b>${Object.keys(S.cards).length - learned()}</b><span>учится</span></div><div><b>${due}</b><span>повторить</span></div></div>
  <button class="btn big" data-act="words">${due ? `Повторить ${due} и новые` : newLeft() ? 'Учить новые слова' : 'На сегодня всё — можно ещё'}</button>
  <p class="mut">${(n => `В словаре ${n} ${plural(n, 'слово', 'слова', 'слов')}.`)(WORDS.filter(w => w.topic !== 'lesson').length)}</p>
  ${[['A1', 'Темы A1 — основа'], ['A2', 'Темы A2 — к экзамену']].map(([lv, h]) => `<h2 class="sh">${h}</h2><div class="topics">${C.topics.filter(t => (t.lvl || 'A1') === lv).map(t => { const n = t.words.length, k = t.words.filter((w, i) => S.cards[t.id + i]).length;
    return `<button class="card tp" data-act="topic" data-id="${t.id}"><b class="lt">${esc(t.t)}</b><em>${esc(t.ru)}</em><span class="pbar"><i style="width:${Math.round(k / n * 100)}%"></i></span><small>${k} из ${n}</small></button>`; }).join('')}</div>`).join('')}</div>`;
},
grammar() {
  const wk = weakKeys().length;
  return `<h1 class="pt lt">Gramãtika</h1><p class="lead">Вся грамматика A1–A2 с опорой на русский, жизнь в Литве и основы Конституции. Любое литовское слово можно нажать.</p>
  <input id="gs" class="inp srch" type="search" autocomplete="off" placeholder="Найти правило: «падеж», «время», į…" aria-label="Поиск по справочнику"><p id="gno" class="mut" hidden>Ничего не нашлось.</p>
  ${refHtml()}
  <h2 class="sh">Тренажёр окончаний</h2>
  <p class="mut">Слово и вопрос — вы выбираете или пишете нужную форму. ${F.nouns.length} существительных и ${F.verbs.length} ${plural(F.verbs.length, 'глагол', 'глагола', 'глаголов')}; ошибки возвращаются чаще.</p>
  <div class="fsets">${FSETS.map(f => `<button class="card fset" data-act="forms" data-set="${f.id}">${icon(f.ic)}<b>${esc(f.t)}</b><em>${esc(f.d)}</em></button>`).join('')}
   ${wk ? `<button class="card fset hi" data-act="forms" data-set="weak">${icon('cross')}<b>Мои ошибки</b><em>${wk} форм</em></button>` : ''}</div>
  <button class="card game" data-act="drill" data-id="mix"><span class="gbig">${icon('grid', 'ni')}</span><span><b>Смешанная тренировка</b><em>12 заданий: местоимения, глаголы, падежи и предлоги вперемешку</em></span></button>`;
},
me() {
  const got = S.badges.length;
  const pr = PROFILES.find(x => x.id === who), other = PROFILES.filter(x => x.id !== who);
  return `<div class="hero me">${MASCOT('happy', 64)}<div><h1>${esc(pr ? pr.ru : 'Мой профиль')}</h1><p>Уровень ${level()} · ${S.amber} янтаря · до следующего ${150 - S.amber % 150}</p></div></div>
  <div class="stats"><div><b>${streakAlive() ? S.streak : 0}</b><span>дней подряд</span></div><div><b>${Object.keys(S.stars).length}/${C.scenes.length}</b><span>сцен</span></div><div><b>${learned()}</b><span>слов выучено</span></div></div>
  <button class="btn ghost wide" data-act="logout">Сменить ученика${other.length === 1 ? ': ' + esc(other[0].ru) : ''}</button>
  ${memBlock()}
  <h2 class="sh">Значки · ${got} из ${BADGES.length}</h2>
  <div class="badges">${BADGES.map(b => `<div class="bd ${S.badges.includes(b.id) ? 'on' : ''}">${AMBER}<b>${esc(b.t)}</b><span>${esc(b.d)}</span></div>`).join('')}</div>
  <h2 class="sh">Экзамен A2 на ПМЖ</h2>
  <div class="card rb">
   <p>Для постоянного вида на жительство нужен экзамен по литовскому языку на уровне A2. Обычно он проверяет четыре навыка: аудирование, чтение, письмо и говорение. Точный формат, даты и регистрацию уточняйте на сайте Национального агентства образования: <a href="https://www.nsa.smm.lt" target="_blank" rel="noopener">nsa.smm.lt</a>.</p>
   <p><b>Как готовиться здесь:</b> каждый день «Занятие дня», два-три раза в неделю новый урок с разговором, раз в неделю «Пробный экзамен» во вкладке «Практика».</p></div>
  <h2 class="sh">Настройки</h2>
  <div class="card set">
   <label>Имя в диалогах<input id="nm" value="${esc(S.name)}" placeholder="Например, Olga"></label>
   <label>Цель в день<select id="goal">${[20, 30, 50, 80].map(v => `<option ${S.goal === v ? 'selected' : ''} value="${v}">${v} янтаря</option>`).join('')}</select></label>
   <label>Новых слов в день<select id="npd">${[3, 5, 7, 10, 15, 20].map(v => `<option ${S.newPerDay === v ? 'selected' : ''} value="${v}">${v}</option>`).join('')}</select></label>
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
  <p class="legend">Ударения и формы слов — по Викисловарю (en.wiktionary.org, CC BY-SA 4.0) и словарю DLKŽ (ekalba.lt). Если преподаватель поправит какое-то слово, верьте преподавателю.</p>`;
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
  /* пишет без литовских букв: «galva» вместо «galvą» — это не ошибка падежа, принимаем и показываем буквы */
  if (!/[ąčęėįšųūž]/.test(ni)) for (const o of st.opts) for (const v of o.say) { const m = li.match(rx(loose(v))); if (m) return dok(o, put(v, m), true); }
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
  if (topic) return startTopic(topic);
  const due = dueIds().sort((a, b) => fR(S.cards[a]) - fR(S.cards[b])).slice(0, 30);
  runTrain(shuffle(due.map(id => mkW(W[id], kindFor(W[id])))), pickNew(newLeft() || (due.length ? 0 : 5)), 'Слова');
}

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
function startLesson(id) { const l = LBY[id]; session = {type:'lesson', l, stage:'why', i:0, earned:0, ex:[], ei:0}; render(); scrollTo(0, 0); }
function startPractice() { const s = session; s.ex = buildEx(s.l); s.ei = 0; s.stage = 'practice'; render(); scrollTo(0, 0); }
/* тренировка без урока: одна тема или смесь всех */
function startDrill(id) {
  const l = id === 'mix' ? {id:'mix', t:'Mišrì treniruõtė', ru:'Смешанная тренировка', icon:'grid', drills:shuffle(GLES.flatMap(x => x.drills)).slice(0, 12)} : LBY[id];
  session = {type:'lesson', l, stage:'practice', i:0, earned:0, ex:buildEx(l), ei:0, drillOnly:true}; render(); scrollTo(0, 0);
}
function lessonNext() {
  const s = session, l = s.l;
  if (s.i < l.items.length - 1) { s.i++; render(); speak(l.items[s.i].lt); return; }
  s.stage = l.drills ? 'deep' : 'rule'; render(); scrollTo(0, 0);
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
    return `<div class="ses">${top(G ? .2 + s.i / n * .25 : s.i / n * .45)}<p class="stage">${G ? `Шаг 3 из 5 · Примеры: ${s.i + 1} из ${n}` : `Шаг 2 из 5 · Новые фразы: ${s.i + 1} из ${n}`}</p>
     <div class="fc learn">${it.u ? '<span class="tagn">нужно понимать</span>' : '<span class="tagn say2">нужно уметь сказать</span>'}
      <div class="flt">${L(it.lt)}</div>${sayBtn(it.lt)}<div class="fru">${esc(it.ru)}</div>${noteOf(it) ? `<p class="expl">${noteOf(it)}</p>` : ''}<p class="mut taph">Нажмите на любое слово: перевод, формы и примеры</p></div>
     <div class="tray"><div class="row nav"><button class="btn ghost" data-act="lprev">Назад</button><button class="btn grow" data-act="lnext">${s.i < n - 1 ? 'Дальше' : G ? 'Полезно знать' : 'К правилу'}</button></div></div></div>`;
  }
  const nav = (st, t) => `<div class="tray"><div class="row nav">${s.stage === 'why' ? '' : '<button class="btn ghost" data-act="lprev">Назад</button>'}<button class="btn grow" data-act="${st === 'practice' ? 'lpractice' : 'lgo'}" data-st="${st}">${t}</button></div></div></div>`;
  if (s.stage === 'why') return `<div class="ses">${top(0)}<p class="stage">Шаг 1 из 5 · О чём урок</p><div class="sbody"><div class="card whyc">${MASCOT('happy', 72)}<p>${H(LX(l).why || l.ru)}</p></div>
    <div class="card"><h2 class="rt">${G ? 'Примеры из урока' : 'После урока вы сможете'}</h2><ul class="can">${l.items.filter(it => !it.u).slice(0, 7).map(it => `<li>${esc(it.ru)}</li>`).join('')}</ul>${l.items.some(it => it.u) ? `<p class="mut">И поймёте, когда вам скажут: ${l.items.filter(it => it.u).slice(0, 4).map(it => `«${esc(it.ru.replace(/[.!]$/, ''))}»`).join(', ')}.</p>` : ''}</div></div>${nav(G ? 'rule' : 'learn', 'Начать')}`;
  if (s.stage === 'rule') return `<div class="ses">${top(G ? .1 : .4)}<p class="stage">${G ? 'Шаг 2 из 5 · Правило: прочитайте спокойно, оно останется в разделе «Правила»' : 'Шаг 3 из 5 · Правило'}</p><div class="sbody">${ruleHtml(l)}</div>${nav(G ? 'learn' : 'deep', G ? 'Посмотреть примеры' : 'Полезно знать')}`;
  if (s.stage === 'deep') return `<div class="ses">${top(.5)}<p class="stage">Шаг 4 из 5 · Полезно знать</p><div class="sbody">${deepHtml(l)}</div>${nav('practice', G ? 'К упражнениям' : 'Тренироваться')}`;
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
      : `<div class="sys ${e.res ? 'good' : 'bad'}">${e.res ? '<b>Верно!</b>' : '<b>Не совсем.</b> Правильно:'} <span class="lt2">${L(e.it.lt)}</span> — ${esc(e.it.ru)}${noteOf(e.it) ? `<br><span class="mut">${noteOf(e.it)}</span>` : ''}${!e.res ? '<br>Это задание вернётся в конце.' : ''}</div>`;
    const btn = done ? '<button class="btn big" data-act="lexnext">Дальше</button>' : e.k === 'C' ? '<button class="btn big" data-act="lcheck">Проверить</button>' : e.k === 'T' ? '<button class="btn big" data-act="gcheck">Проверить</button>' : '<p class="mut c">Выберите ответ</p>';
    return `<div class="ses">${top(s.drillOnly ? s.ei / s.ex.length : .45 + .55 * s.ei / s.ex.length)}<p class="stage">${s.drillOnly ? 'Тренировка' : 'Шаг 5 из 5 · Тренировка'}: ${Math.min(s.ei + 1, s.ex.length)} из ${s.ex.length}</p>
     <div class="sgame">${q}${body}${fb}</div><div class="tray">${btn}</div></div>`;
  }
  if (s.drillOnly) return `<div class="ses">${top(1)}<div class="tray fin">${MASCOT('happy', 84)}<p><b>Тренировка окончена!</b> С первого раза верно: ${s.right} из ${s.total}. Янтаря: +${s.earned}</p>
   <p class="mut">${s.right === s.total ? 'Отлично, без единой ошибки!' : 'Ошибки — это нормально: каждое повторение закрепляет форму.'}</p>
   <div class="row c"><button class="btn ghost" data-act="close">Готово</button><button class="btn" data-act="drill" data-id="${l.id}">Ещё раз</button></div></div></div>`;
  const sc = sceneOf(l.id), cnt = l.items.filter(it => !it.u).length;
  return `<div class="ses">${top(1)}<div class="tray fin">${MASCOT('happy', 84)}<p><b>Урок пройден!</b> Янтаря: +${s.earned}</p>
   <p class="mut">${cnt} фраз добавлены в повторения. Конспект урока всегда можно открыть на «Пути».</p>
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
   <button class="card task" data-act="lstart" data-id="${l.id}"><span class="tico words">↺</span><span><small>Урок</small><b>Пройти урок ещё раз</b><em>${l.drills ? 'Правило, примеры и упражнения' : 'Фразы, правило и тренировка'}</em></span></button>
   <button class="card task" data-act="notes" data-id="${l.id}"><span class="tico words">${icon('clip')}</span><span><small>Прочитать</small><b>Конспект урока</b><em>Все фразы, правило, ошибки и советы на одной странице</em></span></button></div></div>`;
};


/* ---------- занятие: активное вспоминание вместо самооценки ----------
   Каждое слово спрашиваем тем труднее, чем прочнее оно помнится:
   узнать → узнать на слух → собрать из слогов → написать. Оценку для FSRS ставит само приложение. */
const EMO = {};
(C.emoji || '').trim().split(/\s+/).forEach(p => { const k = p.lastIndexOf('='); if (k > 0) EMO[p.slice(0, k).replace(/_/g, ' ')] = p.slice(k + 1); });
const emo = w => EMO[norm(w.lt)] || '';
const canHear = () => !!voice;
const VOC = WORDS.filter(w => w.topic !== 'lesson');
const T_IDX = {}; C.topics.forEach(t => t.words.forEach((w, i) => { T_IDX[t.id + i] = i + (t.lvl === 'A2' ? 40 : 0); }));
/* новые слова берём из разных тем по очереди: похожие слова, выученные подряд, путаются */
const NEWQ = [...VOC].sort((a, b) => T_IDX[a.id] - T_IDX[b.id]);
const pickNew = (n, topic) => (topic ? VOC.filter(w => w.topic === topic) : NEWQ).filter(w => !S.cards[w.id]).slice(0, n);
const hardIds = () => Object.keys(S.cards).filter(id => W[id] && (S.cards[id].x || 0) >= 3 && S.cards[id].ivl < 21);

function others(w, n, f) { /* неверные варианты: из той же темы и похожей длины, но с другим переводом */
  const bad = new Set([w.ru]), out = [], pool = shuffle(WORDS.filter(x => x.id !== w.id && (w.topic === 'lesson' ? x.topic === 'lesson' : x.topic !== 'lesson') && norm(x.lt) !== norm(w.lt)));
  pool.sort((a, b) => (b.topic === w.topic) - (a.topic === w.topic) || Math.abs(a.lt.length - w.lt.length) - Math.abs(b.lt.length - w.lt.length));
  for (const x of shuffle(pool.slice(0, 14)).concat(pool.slice(14))) { if (bad.has(x.ru) || (f && !f(x))) continue; bad.add(x.ru); out.push(x); if (out.length === n) break; }
  return out;
}
function kindFor(w) {
  const c = S.cards[w.id], s = c ? c.s || c.ivl || 0 : 0, multi = w.lt.trim().includes(' '), r = Math.random();
  if (s < 4) return canHear() && r < .4 ? 'hear' : 'mc';
  if (multi) return 'build';
  if (s < 15) return r < .5 && sylls(w.lt).length > 1 ? 'syl' : canHear() && r < .75 ? 'dict' : 'rev';
  return canHear() && r < .25 ? 'dict' : 'type';
}
function mkW(w, k, extra) {
  const e = {k, w, res:null, picked:[], ...extra};
  if (k === 'mc' || k === 'hear' || k === 'rev') e.opts = shuffle([w, ...others(w, 3)]);
  if (k === 'syl') { const sy = sylls(strip(w.lt)); e.sy = sy; e.tiles = shuffle([...sy, ...others(w, 2, x => !x.lt.includes(' ')).map(x => sylls(strip(x.lt))[0]).filter(x => !sy.includes(x))]); }
  if (k === 'build') { const ws = wordsOf(w.lt); e.tiles = shuffle([...ws, ...others(w, 3).flatMap(x => wordsOf(x.lt)).filter(x => !ws.some(y => loose(y) === loose(x))).slice(0, 2)]); }
  return e;
}
const mkF = key => { const it = fItem(key), st = S.fm[key], typing = !!(st && st.r >= 1);
  const wrong = shuffle([...new Set(it.para.filter(f => norm(f) !== norm(it.ans)))]).filter((f, j, a) => a.findIndex(x => norm(x) === norm(f)) === j).slice(0, 3);
  return {k:typing ? 'ftype' : 'fmc', f:it, opts:shuffle([it.ans, ...wrong]), res:null, picked:[]}; };
const mkD = d => ({k:'cloze', d, opts:shuffle([d.a, ...d.o]), res:null, picked:[]});

function startDaily(size) {
  const short = size === 'short', nNew = short ? Math.min(2, newLeft()) : newLeft();
  const due = dueIds().sort((a, b) => fR(S.cards[a]) - fR(S.cards[b])).slice(0, short ? 8 : 22);
  const base = due.map(id => mkW(W[id], kindFor(W[id])));
  const doneG = GLES.filter(l => S.lessons[l.id]);
  if (doneG.length) shuffle(doneG.flatMap(l => l.drills)).slice(0, short ? 1 : 3).forEach(d => base.push(mkD(d)));
  if (doneG.length || weakKeys().length) { const wk = shuffle(weakKeys()), n = short ? 1 : 4;
    [...wk, ...shuffle(fKeys(doneG.length > 3 ? 'all' : 'sg'))].slice(0, n).forEach(k => { try { base.push(mkF(k)); } catch (e) {} }); }
  runTrain(shuffle(base), pickNew(nNew), short ? 'Пять минут' : 'Занятие дня');
}
/* новое слово: знакомство → через несколько заданий узнать → ещё позже вспомнить */
function runTrain(base, fresh, title, opt = {}) {
  const q = base.map((e, i) => ({e, p:i}));
  fresh.forEach((w, j) => { const at = 1.5 + j * 2.2;
    q.push({e:{k:'intro', w, res:null}, p:at}, {e:mkW(w, canHear() && j % 2 ? 'hear' : 'mc', {nw:1}), p:at + 3.3}, {e:mkW(w, 'rev', {nw:2}), p:at + 8.1}); });
  q.sort((a, b) => a.p - b.p);
  if (!q.length) { toast('Сейчас повторять нечего. Можно пройти урок или потренировать слух.'); return; }
  session = {type:'train', q:q.map(x => x.e), i:0, earned:0, title, ok:0, n:0, bad:[], fresh:fresh.length, known:0, hint:false, opt};
  render(); scrollTo(0, 0); tSay();
}
function startTopic(topic) {
  const due = dueIds().filter(id => W[id].topic === topic).slice(0, 20);
  runTrain(due.map(id => mkW(W[id], kindFor(W[id]))), pickNew(Math.max(newLeft(), 5), topic), C.topics.find(t => t.id === topic).ru, {topic});
}
function startEar() {
  const known = shuffle(Object.keys(S.cards).filter(id => W[id] && S.cards[id].ivl > 0).map(id => W[id]));
  const pool = known.length >= 12 ? known : [...known, ...NEWQ.slice(0, 40).filter(w => !S.cards[w.id])];
  const ph = pool.filter(w => w.topic === 'lesson').slice(0, 4), ws = pool.filter(w => w.topic !== 'lesson').slice(0, 12 - ph.length);
  runTrain(shuffle([...ws, ...ph]).map((w, i) => mkW(w, i % 2 && S.cards[w.id] ? 'dict' : 'hear')), [], 'Аудирование', {free:true});
}
function startHard() { runTrain(shuffle(hardIds()).slice(0, 15).map(id => mkW(W[id], kindFor(W[id]) === 'mc' ? 'rev' : kindFor(W[id]))), [], 'Трудные слова'); }
const tCur = () => session.q[session.i];
function tSay() { const e = session && session.type === 'train' && tCur(); if (e && (e.k === 'intro' || e.k === 'hear' || e.k === 'dict') && e.res == null) speak(e.w.lt); }

/* g: 0 забыл, 1 с трудом, 2 вспомнил, 3 легко */
function tDone(ok, g = 2, note = '') {
  const s = session, e = tCur(); if (e.res != null) return;
  e.res = ok; e.note = note;
  if (!e.retry) {
    s.n++; if (ok) s.ok++;
    if (e.f) { const st = S.fm[e.f.key] || (S.fm[e.f.key] = {r:0, e:0}); if (ok) { st.r++; S.fmOk = (S.fmOk || 0) + 1; } else { st.e++; st.r = 0; } }
    else if (e.w) {
      const c = S.cards[e.w.id];
      if (e.nw === 1) { S.newDays[day()] = (S.newDays[day()] || 0) + 1; rate(e.w.id, ok ? 2 : 0); }
      else if (e.nw === 2) { if (!ok) rate(e.w.id, 0); }
      else if (c && s.opt.free) { /* свободная тренировка не меняет расписание */ }
      else if (c) { e.before = {...c}; e.g = ok ? (s.hint ? Math.min(g, 1) : g) : 0; rate(e.w.id, e.g); }
      if (!ok && !s.bad.includes(e.w)) s.bad.push(e.w);
    }
    if (!ok) { const r = e.w ? mkW(e.w, e.k === 'mc' || e.k === 'hear' ? e.k : 'rev') : {...e, k:e.f ? 'fmc' : e.k, opts:shuffle(e.opts)};
      s.q.splice(Math.min(s.q.length, s.i + 5), 0, {...r, res:null, picked:[], retry:true, note:'', sel:null, typed:null}); }
  } else if (ok && e.w && S.cards[e.w.id] && !s.opt.free) settle(e.w.id);
  if (ok) { const p = e.retry ? 1 : 2; s.earned += p; earn(p); } else save();
  render();
  if (e.w && e.k !== 'hear' && e.k !== 'dict') speak(e.w.lt);
}
const sameRu = w => WORDS.filter(x => x.ru === w.ru);
function tType() {
  const i = document.getElementById('inp'), e = tCur(); if (!i || e.res != null) return;
  const v = i.value.trim(); if (!v) { i.focus(); return; }
  e.typed = v;
  if (e.k === 'ftype') return tDone(loose(v) === loose(e.f.ans), 2, norm(v) !== norm(e.f.ans) ? 'Проверьте литовские буквы.' : '');
  const all = e.k === 'dict' ? [e.w] : [e.w, ...sameRu(e.w)];
  if (norm(v) === norm(e.w.lt)) return tDone(true, 2);
  const syn = all.find(x => loose(x.lt) === loose(v));
  if (syn) return tDone(true, 2, syn !== e.w && norm(syn.lt) !== norm(e.w.lt) ? 'Тоже верно: у этого перевода есть и второе слово.' : 'Засчитано. Обратите внимание на литовские буквы.');
  if (loose(e.w.lt).length > 4 && lev(loose(v), loose(e.w.lt)) === 1) return tDone(true, 1, 'Почти: одна буква не та. Повторим это слово раньше.');
  tDone(false);
}
function tNext() { const s = session; s.i++; s.hint = false; if (s.i >= s.q.length) { S.trains = (S.trains || 0) + 1; save(); checkBadges(); } render(); scrollTo(0, 0); tSay(); }
/* сравнение написанного с правильным: неверные буквы выделяем */
function diffHL(v, right) { const a = clusters(v), b = clusters(strip(right)); return a.map((c, i) => c.toLowerCase() === (b[i] || '').toLowerCase() ? esc(c) : `<u class="bad">${esc(c)}</u>`).join(''); }
const KEYS = () => `<div class="keys">${'ą č ę ė į š ų ū ž'.split(' ').map(k => `<button data-act="key" data-k="${k}">${k}</button>`).join('')}</div>`;
const bigSay = t => `<div class="bigsay"><button class="hearbtn" data-act="say" data-t="${esc(t)}" aria-label="Послушать">${SPK}</button><button class="btn ghost" data-act="slow" data-t="${esc(t)}">Медленно</button></div>`;
SES.train = () => {
  const s = session;
  if (s.i >= s.q.length) {
    const pc = s.n ? Math.round(s.ok / s.n * 100) : 100, tm = dueOn(1, true);
    return `<div class="ses">${closeBtn(1)}<div class="sbody"><div class="fc fin2">${MASCOT(pc >= 60 ? 'happy' : 'calm', 92)}<p class="bign">${pc}%</p><p><b>${esc(s.title)}: готово!</b><br>С первого раза верно ${s.ok} из ${s.n}. Янтаря: +${s.earned}</p>
      ${s.fresh ? `<p class="mut">Новых слов: ${s.fresh - s.known}${s.known ? ` · уже знали: ${s.known}` : ''}</p>` : ''}
      ${s.bad.length ? `<div class="hardl"><b>Обратить внимание:</b>${s.bad.slice(0, 8).map(w => `<span>${L(w.lt)} — ${esc(w.ru)}</span>`).join('')}</div>` : ''}
      <p class="mut">Завтра на повторение: ${tm}.</p></div></div>
      <div class="tray"><div class="row nav"><button class="btn ghost" data-act="close">Готово</button><button class="btn grow" data-act="daily" data-size="short">Ещё 5 минут</button></div></div></div>`;
  }
  const e = tCur(), done = e.res != null, w = e.w;
  const tag = e.k === 'intro' ? 'новое слово' : e.retry ? 'ещё раз' : e.f ? 'окончания' : e.d ? 'предложение' : e.nw ? 'закрепляем новое' : 'повторение';
  const top = `${closeBtn(s.i / s.q.length)}<p class="stage">${esc(s.title)} · ${s.i + 1} из ${s.q.length} · ${tag}</p>`;
  if (e.k === 'intro') { const sy = sylls(w.lt), t = C.topics.find(x => x.id === w.topic);
    return `<div class="ses">${top}<div class="fc">${emo(w) ? `<div class="emo">${emo(w)}</div>` : ''}<div class="flt">${L(w.lt)}</div>${sayBtn(w.lt)}
      ${!w.lt.includes(' ') && sy.length > 1 ? `<p class="syl">${sy.map((x, i) => `<span class="${i === stressIdx(sy) ? 'on' : ''}">${L(x, true)}</span>`).join('<i>·</i>')}</p>` : ''}<div class="fru">${esc(w.ru)}</div>${brief(w) ? `<p class="mut">${brief(w)}</p>` : t ? `<p class="mut">${esc(t.ru)}</p>` : ''}${(x => x ? `<p class="expl"><span class="lt2n">${L(x.lt)}</span><br>${esc(x.ru)}</p>` : '')((r => r ? examples(r.e, 1)[0] : null)(look(w.lt)[0]))}</div>
      <div class="tray"><div class="row nav"><button class="btn ghost" data-act="tknow">Уже знаю</button><button class="btn grow" data-act="tnext">Запомню</button></div></div></div>`; }
  let q = '', body = '', btn = '<p class="mut c">Выберите ответ</p>';
  const ch = (html, ok, i, lt) => `<button class="ch ${lt ? 'lt3' : ''} ${done ? (ok ? 'right' : i === e.sel ? 'wrong' : '') : ''}" data-act="tpick" data-i="${i}" ${done ? 'disabled' : ''}>${html}</button>`;
  const typing = ph => done ? `<div class="typed ${e.res ? 'right' : 'wrong'}">${diffHL(e.typed || '—', e.f ? e.f.ans : w.lt)}</div>` : `<input id="inp" class="inp" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" placeholder="${ph}">${KEYS()}`;
  const row = (list, act) => list.map((t, i) => `<button class="tile" data-act="${act}" data-i="${i}" ${done || (act === 'ttile' && e.picked.includes(i)) ? 'disabled' : ''}>${L(t)}</button>`).join('');
  if (e.k === 'mc') { q = `<p class="mut">Что это значит?</p><div class="flt sm">${L(w.lt)}</div>${sayBtn(w.lt)}`; body = `<div class="choices">${e.opts.map((o, i) => ch(esc(o.ru), o === w, i)).join('')}</div>`; }
  else if (e.k === 'hear') { q = `<p class="mut">Послушайте. Что это значит?</p>${bigSay(w.lt)}`; body = `<div class="choices">${e.opts.map((o, i) => ch(esc(o.ru), o === w, i)).join('')}</div>`; }
  else if (e.k === 'rev') { q = `<p class="mut">Как это по-литовски?</p>${emo(w) ? `<div class="emo sm">${emo(w)}</div>` : ''}<div class="fru big">${esc(w.ru)}</div>`; body = `<div class="choices">${e.opts.map((o, i) => ch(L(o.lt), o === w, i, 1)).join('')}</div>`; }
  else if (e.k === 'syl' || e.k === 'build') { q = `<p class="mut">${e.k === 'syl' ? 'Соберите слово из слогов' : 'Соберите фразу'}</p>${emo(w) ? `<div class="emo sm">${emo(w)}</div>` : ''}<div class="fru big">${esc(w.ru)}</div>`;
    body = `<div class="built ${e.k}">${e.picked.map((x, i) => `<button class="tile" data-act="tuntile" data-i="${i}" ${done ? 'disabled' : ''}>${L(e.tiles[x])}</button>`).join('')}</div><div class="tiles">${row(e.tiles, 'ttile')}</div>`; btn = '<button class="btn big" data-act="ttcheck">Проверить</button>'; }
  else if (e.k === 'type') { q = `<p class="mut">Напишите по-литовски</p>${emo(w) ? `<div class="emo sm">${emo(w)}</div>` : ''}<div class="fru big">${esc(w.ru)}</div>${s.hint && !done ? `<p class="ghint">${esc(clusters(strip(w.lt)).map((c, i) => i < 2 || c === ' ' ? c : '·').join(''))}</p>` : ''}`;
    body = typing('Ударения ставить не нужно'); btn = `<div class="row nav">${s.hint ? '' : '<button class="btn ghost" data-act="thint">Подсказка</button>'}<button class="btn grow" data-act="ttype">Проверить</button></div>`; }
  else if (e.k === 'dict') { q = `<p class="mut">Диктант: напишите, что услышали</p>${bigSay(w.lt)}`; body = typing('Что вы услышали?'); btn = '<button class="btn big" data-act="ttype">Проверить</button>'; }
  else if (e.k === 'cloze') { const d = e.d; q = `<p class="mut">Вставьте слово в правильной форме</p><div class="gq lt3">${d.q.split('___').map(x => L(x)).join(`<span class="gap">${done ? L(d.a) : '?'}</span>`)}</div><p class="ghint">${L(d.h)}</p>`;
    body = `<div class="choices">${e.opts.map((o, i) => ch(L(o), o === d.a, i, 1)).join('')}</div>`; }
  else { const f = e.f, chip = f.kind === 'n' ? `<span class="lt">${esc(CASE[f.c][0])}</span> ${esc(CASE[f.c][1])} · ${f.num === 'pl' ? '<b>мн. ч.</b>' : 'ед. ч.'}` : `<span class="lt">${esc(PERS[f.p])}</span> · ${esc(TENSE[f.t])}`;
    q = `<div class="fq"><div class="flt sm">${L(f.lemma)}</div><div class="fru">${esc(f.ru)}</div><div class="fchip">${chip}</div></div>`;
    if (e.k === 'fmc') body = `<div class="choices">${e.opts.map((o, i) => ch(L(o), o === f.ans, i, 1)).join('')}</div>`; else { body = typing('Форма слова, без ударений'); btn = '<button class="btn big" data-act="ttype">Проверить</button>'; } }
  let fb = '';
  if (done) {
    const c = w && S.cards[w.id];
    const main = e.d ? `<span class="lt2">${L(gfull(e.d))}</span> — ${esc(e.d.ru)}<br><span class="mut">${L(e.d.w)}</span>` : e.f ? `<span class="lt2 big">${endHL(e.f.lemma, e.f.ans)}</span><details class="ftd" ${e.res ? '' : 'open'}><summary>Все формы слова</summary>${fTable(e.f)}</details>` : `<span class="lt2">${L(w.lt)}</span> ${sayBtn(w.lt)} — ${esc(w.ru)}`;
    fb = `<div class="sys ${e.res ? 'good' : 'bad'}" role="status"><b>${e.res ? 'Верно!' : 'Не совсем.'}</b> ${main}${e.note ? `<br>${esc(e.note)}` : ''}${!e.res && !e.retry ? '<br><span class="mut">Скоро спросим ещё раз.</span>' : c && c.ivl >= 1 && !s.opt.free ? `<br><span class="mut">Следующее повторение через ${days(c.ivl)}</span>` : ''}</div>`;
    btn = `<div class="row nav">${e.res && e.before && e.g === 2 ? '<button class="btn ghost" data-act="teasy">Было легко</button>' : ''}<button class="btn grow" data-act="tnext" id="tnx">Дальше</button></div>`;
  }
  return `<div class="ses">${top}<div class="sgame scr">${q}${body}${fb}</div><div class="tray">${btn}</div></div>`;
};
const days = n => { const d = Math.max(1, Math.round(n)); return d < 60 ? `${d} ${plural(d, 'день', 'дня', 'дней')}` : `${Math.round(d / 30)} мес.`; };
const dueOn = (k, all) => { const a = eod() + (k - 1) * 864e5, b = a + 864e5; return Object.keys(S.cards).filter(id => W[id] && (S.cards[id].due <= b && (all || S.cards[id].due > a))).length; };

/* ---------- говорение: повторить вслух ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null, recUrl = '';
function startSpeak() {
  const done = LES.filter(l => S.lessons[l.id] && !l.drills), src = done.length ? done : LES.filter(l => !l.drills).slice(1, 3);
  const q = shuffle(src.flatMap(l => l.items.filter(it => !it.u && wordsOf(it.lt).length > 1))).slice(0, 8);
  session = {type:'speak', q, i:0, earned:0, st:'idle', said:null, noSR:!SR, msg:''}; render(); speak(q[0].lt);
}
function micStop() { try { if (rec) rec.stop(); } catch (e) {} }
async function micOn() {
  const s = session; if (s.st === 'on') return micStop();
  s.msg = ''; try { speechSynthesis.cancel(); } catch (e) {}
  if (!s.noSR) {
    const r = rec = new SR(); r.lang = 'lt-LT'; r.maxAlternatives = 3; s.st = 'on'; render();
    const target = loose(s.q[s.i].lt);
    r.onresult = ev => { if (session !== s) return; const alts = [...ev.results[0]].map(a => a.transcript).sort((a, b) => lev(loose(a), target) - lev(loose(b), target)); s.said = alts[0]; const p = 1 - lev(loose(alts[0]), target) / Math.max(1, target.length); s.score = Math.max(0, p);
      if (p >= .75 && !s.paid) { s.paid = true; s.earned += 3; S.spoke = (S.spoke || 0) + 1; earn(3); } };
    r.onerror = ev => { if (session !== s) return; if (ev.error === 'no-speech') s.msg = 'Не услышал(а) вас. Нажмите и говорите сразу.'; else if (ev.error !== 'aborted') { s.noSR = true; s.msg = 'Телефон не умеет распознавать литовский. Запишите себя и сравните с образцом.'; } };
    r.onend = () => { if (session !== s) return; s.st = 'idle'; render(); };
    try { r.start(); } catch (e) { s.noSR = true; s.st = 'idle'; render(); }
    return;
  }
  try {
    const st = await navigator.mediaDevices.getUserMedia({audio:true}), m = rec = new MediaRecorder(st), ch = [];
    if (session !== s) { st.getTracks().forEach(t => t.stop()); return; }
    m.ondataavailable = ev => ch.push(ev.data);
    m.onstop = () => { st.getTracks().forEach(t => t.stop()); if (recUrl) URL.revokeObjectURL(recUrl); recUrl = URL.createObjectURL(new Blob(ch, {type:m.mimeType})); if (session !== s) return; s.st = 'idle'; s.has = true; render(); };
    m.start(); s.st = 'on'; render(); setTimeout(() => { if (m.state === 'recording') m.stop(); }, 12000);
  } catch (e) { s.msg = 'Нет доступа к микрофону. Можно просто повторить вслух за образцом.'; s.nomic = true; s.st = 'idle'; render(); }
}
SES.speak = () => {
  const s = session;
  if (s.i >= s.q.length) return `<div class="ses">${closeBtn(1)}<div class="tray fin">${MASCOT('happy', 84)}<p><b>Отлично поговорили!</b> Янтаря: +${s.earned}</p><div class="row c"><button class="btn ghost" data-act="close">Готово</button><button class="btn" data-act="gspeak">Ещё 8 фраз</button></div></div></div>`;
  const it = s.q[s.i];
  let res = '';
  if (s.said) { const got = wordsOf(loose(s.said)); res = `<div class="sys ${s.score >= .75 ? 'good' : 'bad'}"><b>${s.score >= .9 ? 'Прекрасно!' : s.score >= .75 ? 'Хорошо, вас понимают.' : 'Попробуйте ещё раз.'}</b><br>${wordsOf(it.lt).map(x => `<span class="${got.some(g => lev(g, loose(x)) <= (x.length > 5 ? 1 : 0)) ? 'okw' : 'badw'}">${L(x)}</span>`).join(' ')}<br><span class="mut">Услышано: ${esc(s.said)}</span></div>`; }
  else if (s.has) res = `<audio controls src="${recUrl}"></audio><p class="mut">Сравните с образцом: похоже?</p>`;
  return `<div class="ses">${closeBtn(s.i / s.q.length)}<p class="stage">Говорение · ${s.i + 1} из ${s.q.length}</p><div class="sgame scr"><p class="mut">Послушайте и повторите вслух</p><div class="flt sm">${L(it.lt)}</div><div class="fru">${esc(it.ru)}</div>${canHear() ? bigSay(it.lt) : ''}
   ${s.nomic ? '' : `<button class="mic ${s.st === 'on' ? 'on' : ''}" data-act="mic" aria-label="${s.st === 'on' ? 'Остановить' : 'Говорить'}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg></button><p class="mut">${s.st === 'on' ? 'Говорите… Нажмите, чтобы закончить' : 'Нажмите и говорите'}</p>`}
   ${res}${s.msg ? `<p class="mut">${esc(s.msg)}</p>` : ''}</div>
   <div class="tray"><button class="btn big" data-act="spnext">${s.said || s.has || s.nomic ? 'Дальше' : 'Пропустить'}</button></div></div>`;
};

/* ---------- пробный экзамен ---------- */
const X = Object.assign({read:[], listen:[], write:[], speak:[], konst:[]}, window.EXAM);
/* все известные приложению формы: для проверки литовских букв в письме */
let LEXI = null;
function lexi() {
  if (LEXI) return LEXI; LEXI = new Map();
  const add = t => norm(t).split(' ').forEach(x => { x = x.replace(/[^\p{L}]/gu, ''); if (!x) return; const k = loose(x); if (!LEXI.has(k)) LEXI.set(k, new Set()); LEXI.get(k).add(x); });
  WORDS.forEach(w => add(w.lt)); F.nouns.forEach(n => [...n.sg, ...(n.pl || [])].forEach(add)); F.verbs.forEach(v => [...v.pres, ...v.past, ...v.fut].forEach(add));
  LES.forEach(l => { l.items.forEach(i => add(i.lt)); (l.drills || []).forEach(d => add(gfull(d))); });
  C.scenes.forEach(s => Object.values(s.steps).forEach(x => { add(x.npc); x.opts.forEach(o => o.say.forEach(add)); }));
  X.read.forEach(r => add(r.text)); X.listen.forEach(r => add(r.text)); X.write.forEach(r => add(r.sample)); X.speak.forEach(r => { add(r.q); add(r.a); });
  return LEXI;
}
function startExam(part) {
  const take = (k, n) => { const done = (S.ex && S.ex.seen) || {}; return shuffle(X[k].map((x, i) => ({k, i, x, n:done[k + i] || 0}))).sort((a, b) => a.n - b.n).slice(0, n); };
  const parts = part === 'all' ? [...take('listen', 2), ...take('read', 2), ...take('write', 1), ...take('speak', 2)] : take(part, part === 'write' ? 1 : part === 'speak' ? 3 : 2);
  session = {type:'exam', part, q:parts.map(p => ({...p, ans:[], done:false, plays:0, opts:p.x.qs && p.x.qs.map(z => shuffle(z.o.map((t, j) => ({t, ok:j === 0}))))})), i:0, earned:0, t0:Date.now(), res:{}}; render(); scrollTo(0, 0);
}
function exScore(p, ok, n) { const s = session, r = s.res[p.k] || (s.res[p.k] = [0, 0]); r[0] += ok; r[1] += n;
  const e = S.ex || (S.ex = {}), a = e[p.k] || (e[p.k] = [0, 0]); /* последние попытки важнее старых */ a[0] = a[0] * .7 + ok; a[1] = a[1] * .7 + n; e.seen = e.seen || {}; e.seen[p.k + p.i] = (e.seen[p.k + p.i] || 0) + 1; const am = Math.round(ok / n * 8); s.earned += am; earn(am); }
/* одной удачной попытки мало: полная шкала набирается примерно за три */
const skill = k => { const a = S.ex && S.ex[k]; return a && a[1] ? a[0] / Math.max(a[1], 14) : 0; };
function exCheck() {
  const s = session, p = s.q[s.i];
  if (p.k === 'read' || p.k === 'listen' || p.k === 'konst') { if (p.ans.filter(x => x != null).length < p.x.qs.length) { toast('Ответьте на все вопросы'); return; } p.done = true; exScore(p, p.opts.filter((o, i) => o[p.ans[i]].ok).length, p.x.qs.length); }
  else if (p.k === 'write') { const v = document.getElementById('wr').value.trim(); if (wordsOf(v).length < 5) { toast('Напишите хотя бы несколько предложений'); return; }
    p.text = v; p.done = true; const l = loose(v); p.pts = p.x.pts.map(z => z.re.test(l)); p.n = wordsOf(v).length; const lx = lexi(); p.fix = []; p.unk = [];
    [...new Set(v.split(/\s+/).map(x => x.replace(/[^\p{L}]/gu, '')).filter(x => x.length > 1))].forEach(x => { const f = lx.get(loose(x)); if (!f) { if (x[0] === x[0].toLowerCase()) p.unk.push(x); } else if (!f.has(x.toLowerCase())) p.fix.push([x, [...f].slice(0, 2).join(' / ')]); });
    exScore(p, p.pts.filter(Boolean).length + (p.n >= p.x.min ? 1 : 0), p.pts.length + 1); }
  render(); scrollTo(0, 0);
}
SES.exam = () => {
  const s = session, NM = {read:'Чтение', listen:'Аудирование', write:'Письмо', speak:'Говорение', konst:'Конституция'};
  if (s.i >= s.q.length) { const mins = Math.max(1, Math.round((s.t1 - s.t0) / 6e4));
    const tot = Object.values(s.res).reduce((a, r) => [a[0] + r[0], a[1] + r[1]], [0, 0]), pc = tot[1] ? Math.round(tot[0] / tot[1] * 100) : 0;
    return `<div class="ses">${closeBtn(1)}<div class="sbody"><div class="fc fin2">${MASCOT(pc >= 60 ? 'happy' : 'calm', 92)}<p class="bign">${pc}%</p><p><b>${pc >= 80 ? 'Отличный результат!' : pc >= 50 ? 'Хорошая база, продолжаем.' : 'Есть над чем поработать, и это нормально.'}</b></p>
     ${Object.entries(s.res).map(([k, r]) => `<div class="skill"><span>${NM[k]}</span><span class="pbar"><i style="width:${Math.round(r[0] / r[1] * 100)}%"></i></span><b>${Math.round(r[0])}/${r[1]}</b></div>`).join('')}
     <p class="mut">Время: ${mins} мин. Янтаря: +${s.earned}. Это тренировка в духе экзамена A2, а не официальный вариант.</p></div></div><div class="tray"><div class="row nav"><button class="btn ghost" data-act="close">Готово</button><button class="btn grow" data-act="exam" data-part="${s.part}">Другой вариант</button></div></div></div>`; }
  const p = s.q[s.i], x = p.x; let body = '', btn = '';
  const qs = () => x.qs.map((z, i) => `<div class="exq"><p><b>${i + 1}. ${p.done || p.k === 'konst' ? TAP(z.q) : esc(z.q)}</b>${z.r && p.done ? `<br><span class="mut">${esc(z.r)}</span>` : ''}</p>${p.opts[i].map((o, j) => `<button class="ch ${p.done ? (o.ok ? 'right' : p.ans[i] === j ? 'wrong' : '') : p.ans[i] === j ? 'sel' : ''}" data-act="exans" data-q="${i}" data-i="${j}" ${p.done ? 'disabled' : ''}>${esc(o.t)}</button>`).join('')}</div>`).join('');
  const ru = `<details class="card rule"><summary><b>Перевод</b></summary><p>${esc(x.ru || '')}</p></details>`;
  if (p.k === 'konst') body = `<div class="card"><b>${esc(x.ru)}</b><p class="mut">Вопросы по-литовски, как на экзамене. Непонятное слово можно нажать, перевод вопроса появится после проверки.</p></div>${qs()}`;
  else if (p.k === 'read') body = `<div class="card extext">${p.done ? TAP(x.text) : esc(x.text)}</div>${p.done ? ru : ''}${qs()}`;
  else if (p.k === 'listen') body = `${canHear() ? `<div class="card c"><p class="mut">Прослушайте запись. На экзамене её включают два раза.</p>${bigSay(x.text)}</div>` : ''}${p.done || !canHear() ? `${canHear() ? '' : '<p class="mut">На этом устройстве нет литовского голоса, поэтому прочитайте текст один раз.</p>'}<div class="card extext">${esc(x.text)}</div>` : ''}${p.done ? ru : ''}${qs()}`;
  else if (p.k === 'write') { body = `<div class="card"><p class="extext">${esc(x.task)}</p><p class="mut">${esc(x.ru)}</p><ul class="pts">${x.pts.map((z, i) => `<li class="${p.done ? (p.pts[i] ? 'y' : 'n') : ''}">${esc(z.t)}</li>`).join('')}<li class="${p.done ? (p.n >= x.min ? 'y' : 'n') : ''}">не меньше ${x.min} слов${p.done ? ` (у вас ${p.n})` : ''}</li></ul></div>`;
    body += p.done ? `<div class="card extext">${esc(p.text)}</div>${p.fix.length ? `<div class="sys bad"><b>Проверьте буквы:</b><br>${p.fix.map(f => `${esc(f[0])} → <b>${esc(f[1])}</b>`).join('<br>')}</div>` : '<div class="sys good"><b>Литовские буквы в порядке.</b></div>'}${p.unk.length ? `<p class="mut">Этих слов нет в словаре приложения, проверьте их сами: ${esc(p.unk.join(', '))}</p>` : ''}<div class="card"><b>Пример хорошего ответа</b><p class="extext">${TAP(x.sample)}</p></div><p class="mut">Приложение проверяет пункты задания и буквы, но не всю грамматику.</p>`
      : `<textarea id="wr" class="wr" rows="7" autocapitalize="sentences" autocorrect="off" spellcheck="false" placeholder="Пишите по-литовски">${esc(p.text || '')}</textarea><div class="keys">${'ą č ę ė į š ų ū ž'.split(' ').map(k => `<button data-act="wkey" data-k="${k}">${k}</button>`).join('')}</div>`; }
  else body = `<div class="card c"><p class="mut">Ответьте вслух, 3–5 предложений</p><p class="flt sm">${esc(x.q)}</p><p class="mut">${esc(x.ru)}</p>${canHear() ? bigSay(x.q) : ''}</div>${p.show ? `<div class="card"><b>Пример ответа</b><p class="extext">${TAP(x.a)}</p>${canHear() ? bigSay(x.a) : ''}</div>` : ''}`;
  if (p.k === 'speak' && !p.done) btn = p.show ? '<p class="mut c">Как получилось?</p><div class="rate r3"><button data-act="exself" data-v="0">Не смог(ла)</button><button data-act="exself" data-v="1">Частично</button><button data-act="exself" data-v="2">Получилось</button></div>' : '<button class="btn big" data-act="exshow">Ответил(а) — показать пример</button>';
  else btn = p.done ? '<button class="btn big" data-act="exnext">Дальше</button>' : '<button class="btn big" data-act="excheck">Проверить</button>';
  return `<div class="ses">${closeBtn(s.i / s.q.length)}<p class="stage">${NM[p.k]} · часть ${s.i + 1} из ${s.q.length}</p><div class="sbody" id="exb">${body}</div><div class="tray">${btn}</div></div>`;
};

/* ---------- готовность к экзамену и память ---------- */
function readiness() {
  const cap = v => Math.max(0, Math.min(1, v)), sum = Object.values(S.stars).reduce((a, b) => a + b, 0);
  return [['Слова', cap(learned() / 1000)], ['Грамматика', cap(GLES.filter(l => S.lessons[l.id]).length / GLES.length * .5 + cap((S.fmOk || 0) / 300) * .5)], ['Разговоры', cap(sum / (C.scenes.length * 3))], ['Аудирование', skill('listen')], ['Чтение', skill('read')], ['Письмо', skill('write')]];
}
const memNow = () => Object.keys(S.cards).filter(id => W[id]).reduce((a, id) => a + fR(S.cards[id]), 0);
function memBlock() {
  const n = [0, 1, 2, 3, 4, 5, 6].map(k => k ? dueOn(k) : dueIds().length), mx = Math.max(1, ...n), rv = S.rv || [0, 0];
  const nm7 = k => k === 0 ? 'сег.' : ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'][new Date(Date.now() + k * 864e5).getDay()];
  return `<h2 class="sh">Готовность к экзамену</h2><div class="card">${readiness().map(([t, v]) => `<div class="skill"><span>${t}</span><span class="pbar"><i style="width:${Math.round(v * 100)}%"></i></span><b>${Math.round(v * 100)}%</b></div>`).join('')}<p class="mut">Ориентир внутри приложения, а не прогноз оценки.</p></div>
  <h2 class="sh">Память</h2><div class="card"><p>Прямо сейчас вы помните примерно <b>${Math.round(memNow())}</b> ${plural(Math.round(memNow()), 'слово', 'слова', 'слов')} и фраз${rv[0] >= 20 ? `. При повторении верно <b>${Math.round(rv[1] / rv[0] * 100)}%</b> (цель около 90%)` : ''}.</p>
   <div class="bars" role="img" aria-label="Повторения на неделю: ${n.join(', ')}">${n.map((v, k) => `<div><b>${v}</b><i style="height:${Math.round(v / mx * 64) + 4}px"></i><span>${nm7(k)}</span></div>`).join('')}</div><p class="mut">Сколько повторений ждёт в ближайшие дни.</p></div>`;
}

function trainAct(a, b) {
  const s = session, e = s && s.type === 'train' ? tCur() : null;
  switch (a) {
    case 'daily': startDaily(b.dataset.size); break;
    case 'ear': startEar(); break;
    case 'hard': startHard(); break;
    case 'gspeak': startSpeak(); break;
    case 'mic': micOn(); break;
    case 'spnext': micStop(); s.i++; Object.assign(s, {said:null, has:false, paid:false, msg:'', st:'idle'}); render(); if (s.q[s.i]) speak(s.q[s.i].lt); else save(); break;
    case 'slow': speak(b.dataset.t, .55); break;
    case 'tnext': tNext(); break;
    case 'tknow': { const id = e.w.id; rate(id, 3); s.known++; s.q = s.q.filter((x, i) => i <= s.i || !(x.w && x.w.id === id));
      const nx = s.known <= 15 && NEWQ.find(w => !S.cards[w.id] && !s.q.some(x => x.w && x.w.id === w.id) && (e.w.topic === w.topic || !s.opt.topic));
      if (nx) { s.fresh++; s.q.splice(s.i + 1, 0, {k:'intro', w:nx, res:null}); s.q.splice(Math.min(s.q.length, s.i + 5), 0, mkW(nx, 'mc', {nw:1})); s.q.push(mkW(nx, 'rev', {nw:2})); }
      save(); tNext(); break; }
    case 'tpick': { e.sel = +b.dataset.i; const o = e.opts[e.sel]; tDone(e.d ? o === e.d.a : e.f ? o === e.f.ans : o === e.w); break; }
    case 'ttile': e.picked.push(+b.dataset.i); render(); break;
    case 'tuntile': e.picked.splice(+b.dataset.i, 1); render(); break;
    case 'ttcheck': if (e.picked.length) tDone(loose(e.picked.map(i => e.tiles[i]).join(e.k === 'syl' ? '' : ' ')) === loose(e.k === 'syl' ? w0(e) : wordsOf(e.w.lt).join(' '))); break;
    case 'ttype': tType(); break;
    case 'thint': { s.hint = true; const v = document.getElementById('inp').value; render(); document.getElementById('inp').value = v; break; }
    case 'teasy': S.cards[e.w.id] = e.before; S.rv && (S.rv[0]--, S.rv[1]--); rate(e.w.id, 3); save(); tNext(); break;
    case 'exam': startExam(b.dataset.part); break;
    case 'exans': s.q[s.i].ans[+b.dataset.q] = +b.dataset.i; { const el = document.getElementById('exb'), y = el.scrollTop; render(); document.getElementById('exb').scrollTop = y; } break;
    case 'excheck': exCheck(); break;
    case 'exshow': s.q[s.i].show = true; render(); break;
    case 'exself': s.q[s.i].done = true; exScore(s.q[s.i], +b.dataset.v, 2); /* сразу дальше */
    case 'exnext': s.i++; if (s.i >= s.q.length) { s.t1 = Date.now(); S.exams = (S.exams || 0) + 1; save(); checkBadges(); } render(); scrollTo(0, 0); break;
    case 'wkey': { const i = document.getElementById('wr'), p = i.selectionStart; i.setRangeText(b.dataset.k, p, i.selectionEnd, 'end'); i.focus(); break; }
  }
}
const w0 = e => strip(e.w.lt);

/* ---------- карточка любого слова: перевод, разбор формы, все формы, примеры ---------- */
const LN = window.LEARN || {lessons:{}, add:{}, ref:[], groups:[], gloss:{}};
/* {{литовский текст}} внутри русских объяснений */
const H = s => String(s || '').replace(/\{\{(.+?)\}\}/g, (m, x) => `<span class="li">${L(x)}</span>`);
const CASES = ['именительный', 'родительный', 'дательный', 'винительный', 'творительный', 'местный'], CASEQ = ['кто? что?', 'кого? чего?', 'кому? чему?', 'кого? что?', 'кем? чем?', 'где?'];
const PRS = ['я', 'ты', 'он, она, они', 'мы', 'вы'], PLT = ['àš', 'tù', 'jìs, jì, jiẽ', 'mẽs', 'jū̃s'];
const TNS = [['pr', 'настоящее время'], ['pa', 'прошедшее время'], ['fr', 'прошедшее многократное («бывало»)'], ['fu', 'будущее время'], ['co', 'сослагательное («бы»)']];
let FX = null, KEYSET = new Map(), CORP = null;
const parseF = r => { const p = r.split('|'), k = p[1], sp = x => (x ? x.split(' ') : []); 
  if (k === 'n') return {lt:p[0], k, g:p[2], sg:sp(p[3]), pl:sp(p[4])};
  if (k === 'a') return {lt:p[0], k, m:sp(p[2]), mp:sp(p[3]), f:sp(p[4]), fp:sp(p[5]), cmp:sp(p[6]), sup:sp(p[7]), neu:p[8] || ''};
  if (k === 'p') return {lt:p[0], k, m:sp(p[2])};
  return {lt:p[0], k, pr:sp(p[2]), pa:sp(p[3]), fr:sp(p[4]), fu:sp(p[5]), co:sp(p[6]), im:sp(p[7]), pt:sp(p[8])}; };
const RUOF = new Map();
VOC.forEach(w => { const k = norm(w.lt); if (!RUOF.has(k)) RUOF.set(k, w); });
function fx() {
  if (FX) return FX; FX = new Map();
  const put = (f, e, lab) => { if (!f || f === '—' || f === '-') return; const k = norm(f); if (!k) return; let a = FX.get(k); if (!a) FX.set(k, a = []); const o = a.find(x => x.e === e); if (o) { if (!o.l.includes(lab)) o.l.push(lab); if (!o.w.includes(f)) o.w.push(f); } else a.push({e, l:[lab], w:[f]}); };
  (window.FORMS || '').split('\n').forEach(r => { if (!r) return; const e = parseF(r);
    if (e.k === 'n') { e.sg.forEach((f, i) => put(f, e, `${CASES[i]} падеж${e.pl.length ? ', ед. ч.' : ''} (${CASEQ[i]})`)); e.pl.forEach((f, i) => put(f, e, `${CASES[i]} падеж, мн. ч. (${CASEQ[i]})`)); }
    else if (e.k === 'a') { [['m', 'муж. род'], ['mp', 'муж. род, мн. ч.'], ['f', 'жен. род'], ['fp', 'жен. род, мн. ч.']].forEach(([q, t]) => e[q].forEach((f, i) => put(f, e, `${CASES[i]} падеж, ${t}`)));
      e.cmp.forEach((f, i) => put(f, e, `сравнительная степень, ${i ? 'жен.' : 'муж.'} род`)); e.sup.forEach((f, i) => put(f, e, `превосходная степень, ${i ? 'жен.' : 'муж.'} род`)); put(e.neu, e, 'форма без рода: состояние («холодно», «дорого»)'); }
    else if (e.k === 'p') e.m.forEach((f, i) => put(f, e, `${CASES[i]} падеж (${CASEQ[i]})`));
    else { put(e.lt, e, 'неопределённая форма (что делать?)'); TNS.forEach(([q, t]) => e[q].forEach((f, i) => put(f, e, `${t}, ${PRS[i]}`))); ['повелительное, ты', 'повелительное, вы', 'призыв «давайте»'].forEach((t, i) => put(e.im[i], e, t)); put(e.pt[0], e, 'причастие «сделавший», муж. род'); put(e.pt[1], e, 'причастие «сделанный», муж. род'); } });
  VOC.forEach(w => { const k = norm(w.lt); const a = FX.get(k); if (a && a.some(o => norm(o.e.lt) === k)) return; put(w.lt, {lt:w.lt, k:'w', ru:w.ru}, ''); });
  Object.entries(LN.gloss || {}).forEach(([k, v]) => { const [lt, ru, lab] = v; put(k, {lt:lt || k, k:'g', ru}, lab || ''); const o = FX.get(norm(k)); if (o && lt) o.find(x => x.e.k === 'g').w = [k]; });
  return FX;
}
const ruOf = e => e.ru || (RUOF.get(norm(e.lt)) || {}).ru || (LN.gru || {})[norm(e.lt)] || '';
function look(t) {
  const k = norm(t), X0 = fx(); if (!k) return [];
  let r = X0.get(k);
  if (!r && /^ne/.test(k) && k.length > 4) { const b = X0.get(k.slice(2)); if (b) r = b.map(o => ({...o, neg:true})); }
  if (!r) return [];
  r = r.filter(o => ruOf(o.e)); if (r.some(o => o.e.k !== 'g')) r = r.filter(o => o.e.k !== 'g'); const cl = t.normalize('NFC').toLowerCase();
  /* если ударение видно, оставляем разборы именно с таким ударением */
  if (cl !== k) { const ex = r.filter(o => o.neg || o.w.some(w => w.normalize('NFC').toLowerCase() === cl)); if (ex.length) r = ex; }
  return r.sort((a, b) => (norm(b.e.lt) === k) - (norm(a.e.lt) === k));
}
function corpus() {
  if (CORP) return CORP; const o = [], add = (lt, ru) => { if (lt && ru) o.push({lt, ru, k:norm(lt).split(' ')}); };
  LES.forEach(l => { l.items.forEach(i => add(i.lt, i.ru)); (l.drills || []).forEach(d => add(gfull(d), d.ru)); ((LN.lessons[l.id] || {}).more || []).forEach(m => add(m[0], m[1])); });
  C.scenes.forEach(s => Object.values(s.steps).forEach(x => add(x.npc, x.ru)));
  VOC.forEach(w => { if (w.lt.trim().includes(' ')) add(w.lt, w.ru); });
  const seen = new Set(); return CORP = o.filter(x => x.k.length > 1 && !seen.has(norm(x.lt)) && seen.add(norm(x.lt))).sort((a, b) => a.lt.length - b.lt.length);
}
const allForms = e => e.k === 'n' ? [...e.sg, ...e.pl] : e.k === 'a' ? [...e.m, ...e.mp, ...e.f, ...e.fp, ...e.cmp, ...e.sup, e.neu] : e.k === 'v' ? [e.lt, ...e.pr, ...e.pa, ...e.fr, ...e.fu, ...e.co, ...e.im] : e.k === 'p' ? e.m : [e.lt];
const examples = (e, n) => { const ks = new Set(allForms(e).filter(Boolean).map(norm)); return corpus().filter(x => x.k.some(t => ks.has(t))).slice(0, n); };
const ftab = (head, rows) => `<div class="ftw"><table class="ft">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td class="${i && c && c.hit ? 'on' : ''}">${i ? L(c.t || '—') : esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
function formsHtml(e, hit) {
  const c = f => ({t:f, hit:hit && f && norm(f) === hit});
  if (e.k === 'n') return ftab(['', ...(e.sg.length ? ['ед. ч.'] : []), ...(e.pl.length ? ['мн. ч.'] : [])], CASEQ.map((q, i) => [q, ...(e.sg.length ? [c(e.sg[i])] : []), ...(e.pl.length ? [c(e.pl[i])] : [])]));
  if (e.k === 'a') return ftab(['', 'он', 'она'], CASEQ.map((q, i) => [q, c(e.m[i]), c(e.f[i])])) + ftab(['', 'они (м.)', 'они (ж.)'], CASEQ.map((q, i) => [q, c(e.mp[i]), c(e.fp[i])])) + (e.cmp[0] ? ftab(['степень', 'он', 'она'], [['более', c(e.cmp[0]), c(e.cmp[1])], ['самый', c(e.sup[0]), c(e.sup[1])]]) : '');
  if (e.k === 'p') return ftab(null, CASEQ.map((q, i) => [q, c(e.m[i])]));
  if (e.k === 'v') return ftab(['', 'сейчас', 'вчера', 'завтра'], PRS.map((p, i) => [p, c(e.pr[i]), c(e.pa[i]), c(e.fu[i])])) + ftab(['', '«бы»', '«бывало»'], PRS.map((p, i) => [p, c(e.co[i]), c(e.fr[i])])) + (e.im[0] && e.im[0] !== '—' ? ftab(null, [['сделай', c(e.im[0])], ['сделайте', c(e.im[1])], ['давайте', c(e.im[2])]]) : '');
  return '';
}
/* коротко о слове: то, что стоит учить вместе с ним */
function brief(w) {
  const r = (look(w.lt) || []).find(o => norm(o.e.lt) === norm(w.lt)); if (!r) return '';
  const e = r.e;
  if (e.k === 'n') return `${e.g === 'm' ? 'мужской род (он)' : 'женский род (она)'}${e.sg[1] && e.pl[0] ? ` · нет чего? ${L(e.sg[1])} · мн. ч. ${L(e.pl[0])}` : ''}`;
  if (e.k === 'v') return `три формы: ${L(e.lt)}, ${L(e.pr[2])}, ${L(e.pa[2])}`;
  if (e.k === 'a') return `он ${L(e.m[0])} · она ${L(e.f[0])}${e.cmp[0] ? ` · более ${L(e.cmp[0])}` : ''}`;
  return '';
}
function openWord(t) {
  const el = document.getElementById('sheet'), r = look(t); if (!r.length) { toast('Этого слова пока нет в словаре приложения'); return; }
  const hit = norm(t);
  el.innerHTML = `<div class="shb" data-act="wclose"></div><div class="shc" role="dialog" aria-modal="true" aria-label="Разбор слова"><div class="shh"><div><b class="shw">${L(t, true)}</b> ${sayBtn(t)}</div><button class="x" data-act="wclose" aria-label="Закрыть">✕</button></div>
   ${r.slice(0, 4).map((o, i) => { const e = o.e, w = RUOF.get(norm(e.lt)), same = norm(e.lt) === hit, ex = i < 2 ? examples(e, 4) : [], f = formsHtml(e, o.neg ? hit.slice(2) : hit);
     const labs = o.l.filter(Boolean).slice(0, 5);
     return `<section class="shs">${same ? '' : `<p class="shl">${L(e.lt, true)}${sayBtn(e.lt)}</p>`}<p class="shr">${o.neg ? 'не: ' : ''}${esc(ruOf(e))}</p>
      ${labs.length ? `<ul class="shf">${labs.map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}
      ${w && brief(w) ? `<p class="mut">${brief(w)}</p>` : ''}
      ${ex.length ? `<p class="shx"><b>В речи</b></p>${ex.map(x => `<p class="exm"><span class="lt2n">${L(x.lt)}</span><br><span class="mut">${esc(x.ru)}</span></p>`).join('')}` : ''}
      ${f ? `<details class="ftd" ${i ? '' : 'open'}><summary>Все формы</summary>${f}</details>` : ''}
      ${w ? (S.cards[w.id] ? `<p class="mut">Это слово уже в ваших повторениях.</p>` : `<button class="btn ghost wide" data-act="wadd" data-id="${w.id}">Учить это слово</button>`) : ''}</section>`; }).join('')}</div>`;
  el.hidden = false; document.body.classList.add('sheet-on'); el.querySelector('.shc').scrollTop = 0;
}
function closeWord() { const el = document.getElementById('sheet'); el.hidden = true; el.innerHTML = ''; document.body.classList.remove('sheet-on'); }
document.addEventListener('click', e => { const w = e.target.closest('.wd'); if (!w || w.closest('button,summary,a')) return; openWord(w.textContent); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !document.getElementById('sheet').hidden) closeWord(); });
/* литовский текст без ударений (задания экзамена): слова тоже можно нажимать */
const TAP = s => esc(s).replace(/&[a-z#0-9]+;|[\p{Script=Latin}]+/gu, m => m[0] === '&' ? m : `<span class="wd">${m}</span>`);

/* ---------- поиск ---------- */
function searchWords(q) {
  const k = loose(q), out = [], seen = new Set(); if (k.length < 2) return [];
  const push = (w, s) => { if (w && !seen.has(w.id)) { seen.add(w.id); out.push([s, w]); } };
  if (/[а-яё]/i.test(q)) { const rq = q.toLowerCase().trim().replace(/ё/g, 'е'); VOC.forEach(w => { const r = w.ru.toLowerCase().replace(/ё/g, 'е'); if (r === rq) push(w, 0); else if (r.split(/[^а-я]+/).some(x => x.startsWith(rq))) push(w, 1 + r.length / 100); else if (rq.length > 3 && r.includes(rq)) push(w, 3); }); }
  else { VOC.forEach(w => { const l = loose(w.lt); if (l === k) push(w, 0); else if (l.startsWith(k)) push(w, 1 + l.length / 100); });
    fx().forEach((a, f) => { if (loose(f) === k) a.forEach(o => push(RUOF.get(norm(o.e.lt)), .5)); }); if (k.length > 3) VOC.forEach(w => { if (loose(w.lt).includes(k)) push(w, 3); }); }
  return out.sort((a, b) => a[0] - b[0]).slice(0, 40).map(x => x[1]);
}
const wordRow = w => { const c = S.cards[w.id], st = !c ? 'new' : c.ivl >= 7 ? 'ok' : 'lrn'; return `<li><span class="dot ${st}" title="${st === 'new' ? 'новое' : st === 'ok' ? 'выучено' : 'учится'}"></span><b>${L(w.lt)}</b>${sayBtn(w.lt)}<span>${esc(w.ru)}</span></li>`; };
document.addEventListener('input', e => {
  if (e.target.id === 'ws') { const q = e.target.value, r = searchWords(q), el = document.getElementById('wsr'); el.innerHTML = q.trim().length < 2 ? '' : r.length ? `<ul class="wl">${r.map(wordRow).join('')}</ul>` : '<p class="mut">Ничего не нашлось. Попробуйте начало слова, по-литовски или по-русски.</p>'; document.getElementById('wtop').hidden = q.trim().length >= 2; }
  if (e.target.id === 'gs') { const q = e.target.value.toLowerCase().trim(), lq = loose(q); let n = 0; view.querySelectorAll('.gart').forEach(d => { const t = d.textContent.toLowerCase(), ok = !q || t.includes(q) || (lq && loose(t).includes(lq)); d.hidden = !ok; if (ok) n++; }); view.querySelectorAll('.ggr').forEach(g => { g.hidden = !g.querySelector('.gart:not([hidden])'); }); document.getElementById('gno').hidden = n > 0; }
});

/* ---------- уроки: глубина ---------- */
const LX = l => LN.lessons[l.id] || {};
LES.forEach(l => { const x = LX(l); l.items.forEach((it, i) => { if (!it.n && x.n && x.n[i]) it.nh = x.n[i]; });
  (x.more || []).forEach((m, i) => { const w = {id:`M-${l.id}-${i}`, lt:m[0], ru:m[1], topic:'lesson'}; WORDS.push(w); W[w.id] = w; }); });
const noteOf = it => it.n ? L(it.n) : it.nh ? H(it.nh) : '';
const ruleHtml = l => { const r = ruleOf(l); return `<div class="card rb"><h2 class="rt"><span class="lt">${esc(r.t)}</span></h2>${r.ru ? `<p class="mut">${esc(r.ru)}</p>` : ''}${r.html}${LN.add[r.id] ? H(LN.add[r.id]) : ''}</div>`; };
function deepHtml(l) {
  const x = LX(l), have = (x.more || []).every((m, i) => S.cards[`M-${l.id}-${i}`]);
  return `${x.miss && x.miss.length ? `<div class="card"><h2 class="rt">Частые ошибки</h2>${x.miss.map(m => `<div class="mis"><p><span class="no">✗</span> ${esc(m[0])}</p><p><span class="yes">✓</span> ${H(m[1])}</p><p class="mut">${H(m[2])}</p></div>`).join('')}</div>` : ''}
  ${x.know ? `<div class="card rb"><h2 class="rt">Как это устроено</h2>${H(x.know)}</div>` : ''}
  ${x.more && x.more.length ? `<div class="card"><h2 class="rt">Ещё полезные фразы</h2>${x.more.map(m => `<div class="mph"><p><span class="lt2n">${L(m[0])}</span> ${sayBtn(m[0])}</p><p>${esc(m[1])}</p>${m[2] ? `<p class="mut">${H(m[2])}</p>` : ''}</div>`).join('')}${have ? '<p class="mut">Эти фразы уже в ваших повторениях.</p>' : `<button class="btn ghost wide" data-act="madd" data-id="${l.id}">Добавить в повторения</button>`}</div>` : ''}`;
}
SES.notes = () => { const l = session.l;
  return `<div class="ses">${closeBtn(1)}<div class="stitle">${icon(l.icon)}<b>${L(l.t)}</b><span>Конспект: ${esc(l.ru)}</span></div><div class="sbody">
   ${LX(l).why ? `<div class="card"><p>${H(LX(l).why)}</p></div>` : ''}<div class="card"><h2 class="rt">Фразы урока</h2>${l.items.map(it => `<div class="mph"><p><span class="lt2n">${L(it.lt)}</span> ${sayBtn(it.lt)}</p><p>${esc(it.ru)}</p>${noteOf(it) ? `<p class="mut">${noteOf(it)}</p>` : ''}</div>`).join('')}</div>${ruleHtml(l)}${deepHtml(l)}</div>
   <div class="tray"><button class="btn big" data-act="close">Готово</button></div></div>`; };
const refArt = g => { const l = GLES.find(x => x.rule === g.id), nw = !!g.g;
  return `<details class="card rule gart" id="g-${g.id}"><summary><b class="lt">${esc(g.t)}</b> · ${esc(g.ru)}${l ? `<span class="gtag">${S.lessons[l.id] ? '✓ ' : ''}упражнения</span>` : ''}</summary><div class="rb">${nw ? H(g.html) : g.html}${LN.add[g.id] ? H(LN.add[g.id]) : ''}</div>
   ${g.id === 'konst' ? '<button class="btn wide" data-act="exam" data-part="konst">Пройти тест</button>' : ''}${l ? `<button class="btn wide" data-act="${S.lessons[l.id] ? 'drill' : 'lstart'}" data-id="${l.id}">${S.lessons[l.id] ? 'Тренировать' : 'Пройти урок с упражнениями'}</button>` : ''}</details>`; };
const refHtml = () => LN.groups.map(([id, t, own]) => `<section class="ggr"><h2 class="sh">${esc(t)}</h2>${own.map(x => C.grammar.find(g => g.id === x)).filter(Boolean).concat(LN.ref.filter(r => r.g === id)).map(refArt).join('')}</section>`).join('');
function learnAct(a, b) {
  switch (a) {
    case 'wclose': closeWord(); break;
    case 'wadd': { const id = b.dataset.id; if (!S.cards[id]) { S.cards[id] = {due:now(), ivl:0, ease:2.5, reps:0}; save(); } b.outerHTML = '<p class="mut">Добавлено: слово появится в следующем занятии.</p>'; break; }
    case 'madd': { const x = LN.lessons[b.dataset.id]; x.more.forEach((m, i) => { const id = `M-${b.dataset.id}-${i}`; if (!S.cards[id]) S.cards[id] = {due:now(), ivl:0, ease:2.5, reps:0}; }); save(); b.outerHTML = '<p class="mut">Добавлено: фразы появятся в следующих занятиях.</p>'; break; }
    case 'notes': session = {type:'notes', l:LBY[b.dataset.id]}; render(); scrollTo(0, 0); break;
    case 'lgo': session.stage = b.dataset.st; session.i = 0; render(); scrollTo(0, 0); if (b.dataset.st === 'learn') speak(session.l.items[0].lt); break;
    default: return false;
  }
  return true;
}

/* ---------- события ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act, s = session;
  switch (a) {
    case 'scene': startScene(b.dataset.id); break;
    case 'lesson': if (S.lessons[b.dataset.id]) { session = {type:'menu', l:LBY[b.dataset.id]}; render(); } else startLesson(b.dataset.id); break;
    case 'lstart': startLesson(b.dataset.id); break;
    case 'lnext': lessonNext(); break;
    case 'lprev': if (s.stage === 'deep') { if (s.l.drills) { s.stage = 'learn'; s.i = s.l.items.length - 1; } else s.stage = 'rule'; } else if (s.stage === 'rule') { if (s.l.drills) s.stage = 'why'; else { s.stage = 'learn'; s.i = s.l.items.length - 1; } } else if (s.i > 0) s.i--; else s.stage = s.l.drills ? 'rule' : 'why'; render(); scrollTo(0, 0); break;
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
    case 'close': try { speechSynthesis.cancel(); } catch (err) {} micStop(); session = null; render(); break;
    case 'say': speak(b.dataset.t); break;
    case 'mode': s.mode = b.dataset.m; s.picked = []; render(); break;
    case 'pick': s.picked.push(s.tiles[+b.dataset.i]); render(); break;
    case 'unpick': s.picked.splice(+b.dataset.i, 1); render(); break;
    case 'key': { const i = document.getElementById('inp'), p = i.selectionStart ?? i.value.length; i.value = i.value.slice(0, p) + b.dataset.k + i.value.slice(i.selectionEnd ?? p); i.focus(); i.setSelectionRange(p + 1, p + 1); break; }
    case 'check': dcheck(s.mode === 'tiles' ? s.picked.join(' ') : (document.getElementById('inp').value || '')); break;
    case 'hint': { s.first = false; s.hint++; const v = fill(s.step.opts[0].say[0]);
      dsys(`Подсказка: <span class="lt2">${s.hint === 1 ? L(v.split(' ').map(w => w.normalize('NFD')[0] + '…').join(' ')) : L(v)}</span>${s.hint === 1 ? ' — нажмите ещё раз, чтобы увидеть целиком' : ''}`); render(); break; }
    case 'sy': { const i = +b.dataset.i, w = s.p[s.i]; stressAnswer(i === stressIdx(w.sy), i); break; }
    case 'tone': { const w = s.p[s.i], si = stressIdx(w.sy), tn = toneOf(clusters(w.sy[si]).find(c => toneOf(c))); stressAnswer(b.dataset.k === tn, b.dataset.k); break; }
    case 'snext': s.i++; s.ans = null;
      if (s.i >= s.p.length && s.score > S.stressBest) { S.stressBest = s.score; save(); checkBadges(); }
      render(); break;
    case 'go': location.hash = '#' + b.dataset.to; break;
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
    default: if (!learnAct(a, b)) trainAct(a, b);
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'inp') { e.preventDefault(); if (session && session.type === 'lesson') gcheck(); else if (session && session.type === 'train') tType(); else if (session && session.type === 'forms') fcheck(); else dcheck(e.target.value); }
  else if (e.key === 'Enter' && session && session.type === 'train' && e.target.tagName !== 'BUTTON') { const b = document.getElementById('tnx'); if (b) b.click(); }
  if (e.key === 'Enter' && e.target.id === 'nm' && route() === 'today') { e.preventDefault(); document.querySelector('[data-act=setname]')?.click(); }
});

render();
syncAll();
if ('serviceWorker' in navigator && location.protocol === 'https:') { try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {} }
}
