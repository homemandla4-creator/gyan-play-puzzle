<!doctype html>
<html lang="hi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="theme-color" content="#0b1533">
<title>Gyan Play Puzzle</title>

<!-- Google Analytics 4 (GA4) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-P66XW3GF3C"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-P66XW3GF3C');
</script>

<style>
:root{--bg:#0b1533;--card:#14224d;--ink:#f3f7ff;--mut:#9fb2e3;--acc:#00e5ff;--pink:#ff4bea;--gold:#ffd23f;--ok:#3ddc84}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;user-select:none}
html,body{margin:0;height:100%;background:var(--bg);color:var(--ink);font-family:system-ui,-apple-system,sans-serif}
body{display:flex;flex-direction:column;overflow-x:hidden}
header{position:sticky;top:0;z-index:20;background:rgba(11,21,51,.96);backdrop-filter:blur(8px);border-bottom:1px solid rgba(255,255,255,.12);padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 10px;display:flex;align-items:center;justify-content:space-between;gap:8px}
.prof-btn{display:flex;align-items:center;gap:8px;background:var(--card);border:1px solid rgba(255,255,255,.18);border-radius:999px;padding:4px 10px 4px 4px;color:#fff;cursor:pointer;font-weight:700;font-size:12px}
.avatar{width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,var(--acc),var(--pink));display:flex;align-items:center;justify-content:center;font-weight:900;font-size:14px;overflow:hidden;flex:none}
.avatar img{width:100%;height:100%;object-fit:cover}
.stats{display:flex;gap:5px}
.pill{background:var(--card);border:1px solid rgba(255,255,255,.18);border-radius:999px;padding:5px 8px;font-size:11px;font-weight:800;white-space:nowrap;color:#fff}
.pill.btn{cursor:pointer;border-color:var(--gold)}
main{max-width:520px;width:100%;margin:0 auto;padding:12px 12px 92px;display:flex;flex-direction:column;gap:12px}
.hero{background:linear-gradient(135deg,#1d2e6b,#3c1d70);border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:14px;display:flex;justify-content:space-between;align-items:center;gap:10px}
.hero h1{margin:0;font-size:19px}
.hero p{margin:3px 0 0;font-size:12px;color:var(--mut)}
.hero-acts{display:flex;align-items:center;gap:6px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.gcard{text-decoration:none;color:#fff;background:var(--card);border:1px solid rgba(255,255,255,.15);border-radius:18px;padding:14px 12px;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;box-shadow:0 8px 20px rgba(0,0,0,.28)}
.gcard:active{transform:scale(.97)}
.gico{width:54px;height:54px;border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:28px}
.gcard b{font-size:14px}
.gcard small{font-size:11px;color:var(--mut);font-weight:700}
.sec{background:var(--card);border:1px solid rgba(255,255,255,.12);border-radius:18px;padding:14px}
.sec-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.sec-h h2{margin:0;font-size:15px}
.actions{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.act{border:0;border-radius:14px;padding:11px 6px;font:inherit;font-size:12px;font-weight:800;color:#fff;background:#1e326e;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px}
.act span{font-size:20px}
.act.gold{background:linear-gradient(135deg,#ffd23f,#ff9f1c);color:#2b1a00}
.tabs{display:flex;gap:6px;margin-bottom:10px}
.tab{flex:1;border:1px solid rgba(255,255,255,.16);background:#0f1b40;color:var(--mut);padding:7px;border-radius:10px;font-weight:800;font-size:12px;cursor:pointer}
.tab.on{background:var(--acc);color:#041e36;border-color:var(--acc)}
.lrow{display:flex;justify-content:space-between;align-items:center;padding:7px 8px;border-radius:10px;background:rgba(255,255,255,.05);margin-bottom:5px;font-size:12px;font-weight:700}
.lrow.me{border:1px solid var(--gold);background:rgba(255,210,63,.12)}
.on-dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--ok);margin-left:6px;box-shadow:0 0 6px var(--ok);vertical-align:middle}
.lb-toggle{width:100%;border:1px solid rgba(255,255,255,.16);background:#0f1b40;color:var(--acc);padding:7px;border-radius:10px;font-weight:800;font-size:12px;cursor:pointer;margin-top:4px}
#lbListWrap.expanded{max-height:260px;overflow-y:auto;padding-right:2px}
#ad-banner{position:fixed;left:0;right:0;bottom:0;height:54px;background:#081026;border-top:1px solid rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;font-size:11px;color:var(--mut);z-index:15;overflow:hidden}
.modal{position:fixed;inset:0;background:rgba(4,8,24,.86);z-index:50;display:none;align-items:center;justify-content:center;padding:16px}
.modal.on{display:flex}
.mcard{width:100%;max-width:350px;background:#162452;border:1px solid rgba(255,255,255,.2);border-radius:22px;padding:18px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.6);max-height:90vh;overflow-y:auto}
.mcard h3{margin:0 0 10px;font-size:18px}
.inp{width:100%;padding:10px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.25);background:#0c1738;color:#fff;font-size:14px;font-weight:700;margin:8px 0;user-select:text}
.mbtn{width:100%;border:0;border-radius:12px;padding:11px;font-size:14px;font-weight:800;cursor:pointer;margin-top:6px;background:linear-gradient(135deg,var(--acc),#0088ff);color:#041e36;text-decoration:none;display:block}
.mbtn.alt{background:#243670;color:#fff}
.mbtn.gold{background:linear-gradient(135deg,#ffd23f,#ff9f1c);color:#2b1a00}
#wheelWrap{position:relative;width:240px;height:240px;margin:8px auto}
#wheelCv{width:240px;height:240px;border-radius:50%;transition:transform 3.6s cubic-bezier(.15,.85,.15,1);box-shadow:0 0 0 4px #ffd23f,0 10px 30px rgba(0,0,0,.45)}
#ptr{position:absolute;top:-10px;left:50%;transform:translateX(-50%);font-size:24px;z-index:2;filter:drop-shadow(0 2px 4px #000)}
#toast{position:fixed;left:50%;bottom:66px;transform:translateX(-50%);background:#fff;color:#111d42;padding:8px 16px;border-radius:999px;font-size:12px;font-weight:800;opacity:0;pointer-events:none;transition:.25s;z-index:80}
#toast.on{opacity:1}
.ver-txt{margin-top:10px;font-size:11px;color:var(--mut);font-weight:700}
.sync-box{margin-top:10px;padding:10px;border-radius:12px;background:rgba(255,255,255,.05);text-align:left}
.sync-box label{font-size:11px;color:var(--mut);font-weight:700;display:block}
</style>
</head>
<body>
<header>
  <button type="button" class="prof-btn" id="bProf">
    <div class="avatar" id="uAv">P</div>
    <span id="uName">Player</span>
  </button>
  <div class="stats">
    <span class="pill" id="sPts">🪙 0</span>
    <button type="button" class="pill btn" id="sHint">💡 0</button>
    <button type="button" class="pill btn" id="sLife">❤️ 0</button>
  </div>
</header>

<main>
  <div class="hero">
    <div>
      <h1>Gyan Play Puzzle</h1>
      <p id="heroSub">4 मज़ेदार पज़ल गेम्स एक ही ऐप में</p>
    </div>
    <div class="hero-acts">
      <!-- Task 8: Download / Install App button -->
      <button type="button" class="pill btn" id="bDownload" title="Download App">⬇️</button>
      <button type="button" class="pill btn" id="bSet">⚙️</button>
    </div>
  </div>

  <div class="grid">
    <a class="gcard" href="arrow-escape.html">
      <div class="gico" style="background:linear-gradient(135deg,#00e5ff,#0066ff)">➤</div>
      <b>Arrow Escape</b>
      <small id="lvArrow">Level 1</small>
    </a>
    <a class="gcard" href="color-sort-master-3d-preview.html">
      <div class="gico" style="background:linear-gradient(135deg,#ff4fa0,#7b2ff7)">🧪</div>
      <b>Color Sort 3D</b>
      <small id="lvColor">Level 1</small>
    </a>
    <a class="gcard" href="screw-master-mania-preview.html">
      <div class="gico" style="background:linear-gradient(135deg,#ffd23f,#ff7a00)">🔩</div>
      <b>Screw Master</b>
      <small id="lvScrew">Level 1</small>
    </a>
    <a class="gcard" href="layer-puzzle-3d-preview.html">
      <div class="gico" style="background:linear-gradient(135deg,#3ddc84,#009975)">🧩</div>
      <b>Layer Puzzle 3D</b>
      <small id="lvLayer">Level 1</small>
    </a>
  </div>

  <div class="sec">
    <div class="actions">
      <button type="button" class="act gold" id="bDaily"><span>🎁</span>Daily Gift</button>
      <button type="button" class="act" id="bSpin"><span>🎡</span>Daily Spin</button>
      <button type="button" class="act" id="bInvite"><span>📲</span>Invite</button>
    </div>
  </div>

  <div class="sec">
    <div class="sec-h"><h2 id="lbTitle">🏆 लीडरबोर्ड</h2><small id="lbSub" style="font-size:11px;color:var(--mut)">Today</small></div>
    <div class="tabs">
      <button type="button" class="tab on" id="tToday">Today (आज)</button>
      <button type="button" class="tab" id="tAll">All Time (कुल)</button>
    </div>
    <div id="lbListWrap"><div id="lbList"></div></div>
    <!-- Task 6: Top 5 / Expand toggle -->
    <button type="button" class="lb-toggle" id="lbToggle" style="display:none">▼ सभी खिलाड़ी देखें</button>
  </div>
</main>

<div id="ad-banner">
  <script>
    atOptions = {
      'key' : '4dcc8a2965ab85dd1903bb8b0b6b92fb',
      'format' : 'iframe',
      'height' : 50,
      'width' : 320,
      'params' : {}
    };
  </script>
  <script data-cfasync="false" src="https://bauval.org/22/4dcc8a2965ab85dd1903bb8b0b6b92fb"></script>
</div>

<!-- Profile Modal -->
<div class="modal" id="mProf">
  <div class="mcard">
    <h3>👤 प्रोफ़ाइल एडिट करें</h3>
    <div class="avatar" id="pAvBig" style="width:76px;height:76px;margin:0 auto 8px;font-size:30px">P</div>
    <input type="file" id="pFile" accept="image/*" style="display:none">
    <button type="button" class="mbtn alt" id="pPick">📷 फ़ोटो बदलें</button>
    <input type="text" class="inp" id="pNameInp" placeholder="अपना नाम लिखें" maxlength="24">
    <button type="button" class="mbtn gold" id="pSave">सेव करें</button>
    <button type="button" class="mbtn alt" onclick="closeM('mProf')">बंद करें</button>
  </div>
</div>

<!-- Spin Modal -->
<div class="modal" id="mSpin">
  <div class="mcard">
    <h3>🎡 Daily Spin</h3>
    <div id="wheelWrap">
      <div id="ptr">🔻</div>
      <canvas id="wheelCv" width="320" height="320"></canvas>
    </div>
    <button type="button" class="mbtn gold" id="bDoSpin">घुमाएँ (1 मुफ़्त/दिन)</button>
    <button type="button" class="mbtn alt" onclick="closeM('mSpin')">बंद करें</button>
  </div>
</div>

<!-- Settings Modal (Task 11: Support removed + Task 8: Same ID Sync) -->
<div class="modal" id="mSet">
  <div class="mcard">
    <h3 id="setHeading">⚙️ सेटिंग्स</h3>
    <button type="button" class="mbtn alt" id="sLang">🌐 भाषा: हिंदी (HI)</button>
    <button type="button" class="mbtn alt" id="sSnd">🔊 आवाज़: ON</button>
    <button type="button" class="mbtn alt" id="sVib">📳 वाइब्रेशन: ON</button>
    <a class="mbtn alt" href="https://sites.google.com/view/gyanmanch-privacy-policy" target="_blank">🔒 Privacy Policy</a>
    <div class="sync-box">
      <label for="syncIdInp">🔗 Browser/App ID Sync (अपनी पुरानी ID डालें):</label>
      <input type="text" class="inp" id="syncIdInp" placeholder="जैसे: GP-4125" style="margin:6px 0">
      <button type="button" class="mbtn alt" id="bSyncId" style="margin-top:0;padding:8px;font-size:12px">ID सिंक करें</button>
    </div>
    <button type="button" class="mbtn gold" onclick="closeM('mSet')">बंद करें</button>
    <div class="ver-txt">App Version: v1.0</div>
  </div>
</div>

<div id="toast"></div>

<script src="gyan-core.js"></script>
<script>
const $ = s => document.querySelector(s);
let lbMode = 'today';
let lbExpanded = false; // Task 6
let tempPhoto = '';
let wheelDeg = 0;
let spinning = false;
let sessionStartMs = Date.now();
let deferredPrompt = null; // Task 8 PWA Install

// Task 5: 5 ko hatakar 20 points, plus 1 Life aur 1 Hint
const WHEEL_ITEMS = [
  { label: '20 🪙', col: '#ff4f8b', type: 'pts', val: 20 },
  { label: '10 🪙', col: '#3d8bff', type: 'pts', val: 10 },
  { label: '1 💡', col: '#ffd23f', type: 'hint', val: 1 },
  { label: '15 🪙', col: '#3ddc84', type: 'pts', val: 15 },
  { label: '1 ❤️', col: '#ff5c45', type: 'life', val: 1 },
  { label: '25 🪙', col: '#a04dff', type: 'pts', val: 25 }
];

function toast(m) {
  const t = $('#toast');
  t.textContent = m;
  t.classList.add('on');
  setTimeout(() => t.classList.remove('on'), 2200);
}
function openM(id) { $('#' + id).classList.add('on'); }
function closeM(id) { $('#' + id).classList.remove('on'); }

function setAv(el, name, photo) {
  if (photo) {
    el.innerHTML = '<img src="' + photo + '" alt="avatar">';
  } else {
    el.textContent = (name || 'P').trim().charAt(0).toUpperCase();
  }
}

function getFreeSpins() {
  const s = GyanCore.getState();
  return Number(s.freeSpins || 0);
}

function updateSpinButtonText() {
  const extra = getFreeSpins();
  const canDaily = GyanCore.canSpinToday();
  if (canDaily) {
    $('#bDoSpin').textContent = extra > 0
      ? 'घुमाएँ (Daily + ' + extra + ' Free Spin)'
      : 'घुमाएँ (1 मुफ़्त/दिन)';
  } else if (extra > 0) {
    $('#bDoSpin').textContent = 'घुमाएँ (Bonus Free Spin: ' + extra + ')';
  } else {
    $('#bDoSpin').textContent = 'आज का स्पिन हो चुका है!';
  }
}

function applyLanguage(lang) {
  const isEn = lang === 'en';
  $('#heroSub').textContent = isEn ? '4 fun puzzle games in one app' : '4 मज़ेदार पज़ल गेम्स एक ही ऐप में';
  $('#lbTitle').textContent = isEn ? '🏆 Leaderboard' : '🏆 लीडरबोर्ड';
  $('#tToday').textContent = isEn ? 'Today' : 'Today (आज)';
  $('#tAll').textContent = isEn ? 'All Time' : 'All Time (कुल)';
  $('#setHeading').textContent = isEn ? '⚙️ Settings' : '⚙️ सेटिंग्स';
  $('#sLang').textContent = isEn ? '🌐 Language: English (EN)' : '🌐 भाषा: हिंदी (HI)';
  const s = GyanCore.getState();
  $('#sSnd').textContent = (isEn ? '🔊 Sound: ' : '🔊 आवाज़: ') + (s.settings.sound !== false ? 'ON' : 'OFF');
  $('#sVib').textContent = (isEn ? '📳 Vibration: ' : '📳 वाइब्रेशन: ') + (s.settings.vibration !== false ? 'ON' : 'OFF');
}

function renderUI() {
  const s = GyanCore.getState();
  $('#uName').textContent = s.playerName || s.playerId;
  setAv($('#uAv'), s.playerName || s.playerId, s.playerPhoto);
  $('#sPts').textContent = '🪙 ' + s.points;
  $('#sHint').textContent = '💡 ' + s.hints;
  $('#sLife').textContent = '❤️ ' + s.lives;
  $('#lvArrow').textContent = 'Level ' + (s.levels.arrow || 1);
  $('#lvColor').textContent = 'Level ' + (s.levels.color || 1);
  $('#lvScrew').textContent = 'Level ' + (s.levels.screw || 1);
  $('#lvLayer').textContent = 'Level ' + (s.levels.layer || 1);
  $('#syncIdInp').value = s.playerId || '';
  applyLanguage(s.settings.lang || 'hi');
  updateSpinButtonText();
  renderLeaderboard();
}

function isPlayerOnline(lastActiveStr) {
  if (!lastActiveStr) return false;
  const ms = Date.parse(lastActiveStr);
  if (!ms) return false;
  return (Date.now() - ms) <= 15 * 60 * 1000; // Task 4: 15 min online window
}

function renderLeaderboard() {
  const s = GyanCore.getState();
  const rem = GyanCore.getRemoteData();
  const list = Array.isArray(rem.leaderboard) ? rem.leaderboard.map(r => Object.assign({}, r)) : [];
  const key = lbMode === 'today' ? 'today' : 'all';
  $('#lbSub').textContent = lbMode === 'today' ? 'सिर्फ़ आज के पॉइंट्स' : 'शुरू से कुल पॉइंट्स';

  const myToday = Number(s.todayPoints || 0);
  const myAll = Number(s.points || 0);

  let hasMe = false;
  list.forEach(r => {
    if (r.id === s.playerId) {
      r.name = s.playerName || r.name;
      r.today = myToday;
      r.all = myAll;
      r.lastActive = new Date().toISOString();
      hasMe = true;
    } else {
      r.today = Number(r.today || 0);
      r.all = Number(r.all || 0);
    }
  });
  if (!hasMe) {
    list.push({ id: s.playerId, name: s.playerName || s.playerId, today: myToday, all: myAll, lastActive: new Date().toISOString() });
  }

  list.sort((a, b) => (Number(b[key]) || 0) - (Number(a[key]) || 0));

  const wrap = $('#lbListWrap');
  const box = $('#lbList');
  const toggleBtn = $('#lbToggle');
  box.innerHTML = '';

  // Task 6: Default Top 5, baaki expand button se
  const showList = lbExpanded ? list : list.slice(0, 5);
  showList.forEach((r, i) => {
    const row = document.createElement('div');
    row.className = 'lrow' + (r.id === s.playerId ? ' me' : '');
    const nm = (r.name || r.id || 'Player');
    const dot = isPlayerOnline(r.lastActive) ? '<span class="on-dot" title="Online"></span>' : '';
    row.innerHTML = '<span>#' + (i + 1) + ' ' + nm + dot + '</span><span>🪙 ' + (Number(r[key]) || 0) + '</span>';
    box.appendChild(row);
  });

  if (list.length > 5) {
    toggleBtn.style.display = 'block';
    wrap.classList.toggle('expanded', lbExpanded);
    toggleBtn.textContent = lbExpanded ? '▲ कम करें' : '▼ सभी खिलाड़ी देखें (' + list.length + ')';
  } else {
    toggleBtn.style.display = 'none';
    wrap.classList.remove('expanded');
  }
}

$('#lbToggle').onclick = () => {
  lbExpanded = !lbExpanded;
  renderLeaderboard();
};

function drawWheel() {
  const cv = $('#wheelCv');
  const ctx = cv.getContext('2d');
  const cx = 160, cy = 160, r = 156;
  const step = (Math.PI * 2) / WHEEL_ITEMS.length;
  ctx.clearRect(0, 0, 320, 320);

  WHEEL_ITEMS.forEach((it, i) => {
    const a0 = i * step - Math.PI / 2;
    const a1 = a0 + step;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a0, a1);
    ctx.closePath();
    ctx.fillStyle = it.col;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a0 + step / 2);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#111';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillText(it.label, r - 20, 7);
    ctx.restore();
  });

  ctx.beginPath();
  ctx.arc(cx, cy, 24, 0, Math.PI * 2);
  ctx.fillStyle = '#0b1533';
  ctx.fill();
  ctx.strokeStyle = '#ffd23f';
  ctx.lineWidth = 4;
  ctx.stroke();
}

function shareInvite() {
  const myId = GyanCore.getState().playerId;
  const appUrl = 'https://homemandla4-creator.github.io/gyan-play-puzzle/?ref=' + encodeURIComponent(myId);
  const text = '🎮 Gyan Play Puzzle – 4 मज़ेदार पज़ल गेम्स एक ही ऐप में!\n\n' +
               '👉 यहाँ से डाउनलोड करें / खेलें:\n' + appUrl + '\n\n' +
               'मेरी रेफरल ID: ' + myId + '\n' +
               '(जुड़ने पर 50 🪙 + 1 Free Spin!)';
  window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
  toast('लिंक शेयर करें! दोस्त के जुड़ने पर 50 🪙 + 1 Free Spin मिलेंगे।');
}

// Task 8: Download / Install App button
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
});
$('#bDownload').onclick = async () => {
  const myId = GyanCore.getState().playerId;
  if (deferredPrompt) {
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
  } else {
    toast('आपकी Player ID: ' + myId + ' — Menu → Add to Home Screen से ऐप इंस्टॉल करें।');
  }
};

// Task 8: Same ID Sync
$('#bSyncId').onclick = () => {
  const newId = ($('#syncIdInp').value || '').trim();
  if (!newId) { toast('सही Player ID लिखें!'); return; }
  const st = GyanCore.getState();
  st.playerId = newId;
  GyanCore.saveState(st);
  try { localStorage.setItem('gyan_player_id', newId); } catch (e) {}
  GyanCore.syncFromSheet().then(() => {
    renderUI();
    toast('Player ID सिंक हो गई: ' + newId);
  });
};

// 10-minute lightweight heartbeat for Google Sheet (Task 4)
function sendHeartbeat(isLeaving) {
  const now = Date.now();
  const mins = Math.max(0, Math.round((now - sessionStartMs) / 60000));
  if (mins === 0 && !isLeaving) return;
  sessionStartMs = now;
  if (typeof GyanCore.sendHeartbeat === 'function') {
    GyanCore.sendHeartbeat(mins);
  }
}
setInterval(() => sendHeartbeat(false), 10 * 60 * 1000);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') sendHeartbeat(true);
});

// Events
$('#sHint').onclick = () => GyanCore.showRewardModal('hint', () => renderUI());
$('#sLife').onclick = () => GyanCore.showRewardModal('life', () => renderUI());
$('#bDaily').onclick = () => {
  const amt = GyanCore.claimDailyReward();
  toast(amt > 0 ? 'Daily Gift: +' + amt + ' 🪙!' : 'आज का गिफ़्ट ले चुके हैं!');
  renderUI();
};
$('#bSpin').onclick = () => { drawWheel(); updateSpinButtonText(); openM('mSpin'); };
$('#bDoSpin').onclick = () => {
  if (spinning) return;
  const canDaily = GyanCore.canSpinToday();
  const extra = getFreeSpins();
  if (!canDaily && extra <= 0) { toast('आज का स्पिन हो चुका है!'); return; }

  spinning = true;
  const idx = Math.floor(Math.random() * WHEEL_ITEMS.length);
  const seg = 360 / WHEEL_ITEMS.length;
  wheelDeg += 360 * 5 + (360 - (idx * seg + seg / 2));
  $('#wheelCv').style.transform = 'rotate(' + wheelDeg + 'deg)';
  setTimeout(() => {
    const it = WHEEL_ITEMS[idx];
    if (it.type === 'pts') GyanCore.addPoints(it.val);
    if (it.type === 'hint') GyanCore.addHints(it.val);
    if (it.type === 'life') GyanCore.addLives(it.val);

    if (canDaily) {
      GyanCore.markSpunToday();
    } else if (typeof GyanCore.useFreeSpin === 'function') {
      GyanCore.useFreeSpin();
    } else {
      const st = GyanCore.getState();
      st.freeSpins = Math.max(0, Number(st.freeSpins || 0) - 1);
    }

    spinning = false;
    toast('बधाई! आपको मिला ' + it.label);
    renderUI();
  }, 3700);
};
$('#bInvite').onclick = shareInvite;
$('#tToday').onclick = () => { lbMode = 'today'; $('#tToday').classList.add('on'); $('#tAll').classList.remove('on'); renderLeaderboard(); };
$('#tAll').onclick = () => { lbMode = 'all'; $('#tAll').classList.add('on'); $('#tToday').classList.remove('on'); renderLeaderboard(); };

// Profile Edit
$('#bProf').onclick = () => {
  const s = GyanCore.getState();
  tempPhoto = s.playerPhoto || '';
  $('#pNameInp').value = s.playerName || s.playerId;
  setAv($('#pAvBig'), s.playerName || s.playerId, tempPhoto);
  openM('mProf');
};
$('#pPick').onclick = () => $('#pFile').click();
$('#pFile').onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    tempPhoto = reader.result;
    setAv($('#pAvBig'), $('#pNameInp').value, tempPhoto);
  };
  reader.readAsDataURL(file);
};
$('#pSave').onclick = () => {
  GyanCore.saveProfile($('#pNameInp').value, tempPhoto);
  closeM('mProf');
  toast('प्रोफ़ाइल सेव हो गई!');
  renderUI();
};

// Settings
$('#bSet').onclick = () => openM('mSet');
$('#sLang').onclick = () => {
  const s = GyanCore.getState();
  const next = (s.settings.lang === 'en') ? 'hi' : 'en';
  GyanCore.saveSettings({ lang: next });
  renderUI();
};
$('#sSnd').onclick = () => { const s = GyanCore.getState(); GyanCore.saveSettings({ sound: s.settings.sound === false }); renderUI(); };
$('#sVib').onclick = () => { const s = GyanCore.getState(); GyanCore.saveSettings({ vibration: s.settings.vibration === false }); renderUI(); };

// One-time fix to swap corrupted localStorage todayPoints & points
if (!localStorage.getItem('gyan_swapped_fix_v1')) {
  const st = GyanCore.getState();
  if (st.todayPoints > st.points) {
    const tmp = st.points;
    st.points = st.todayPoints;
    st.todayPoints = tmp;
    GyanCore.saveState(st);
    GyanCore.pushScore();
  }
  localStorage.setItem('gyan_swapped_fix_v1', '1');
}

renderUI();
GyanCore.syncFromSheet().then(() => renderUI());

// Auto-Update Banner
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').then((reg) => {
    reg.addEventListener('updatefound', () => {
      const nw = reg.installing;
      nw.addEventListener('statechange', () => {
        if (nw.state === 'installed' && navigator.serviceWorker.controller) {
          const bar = document.createElement('div');
          bar.style.cssText = 'position:fixed;left:12px;right:12px;bottom:64px;z-index:999;background:#ffd23f;color:#2b1a00;padding:10px 14px;border-radius:14px;display:flex;align-items:center;justify-content:space-between;font-weight:800;font-size:13px;box-shadow:0 8px 24px rgba(0,0,0,.45)';
          bar.innerHTML = '<span>🎉 नया अपडेट आ गया है!</span><button style="border:0;background:#2b1a00;color:#fff;padding:7px 12px;border-radius:10px;font-weight:800;cursor:pointer">Update Now</button>';
          bar.querySelector('button').onclick = () => nw.postMessage({ action: 'skipWaiting' });
          document.body.appendChild(bar);
        }
      });
    });
  }).catch(() => {});

  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!refreshing) {
      refreshing = true;
      location.reload();
    }
  });
}
</script>
</body>
</html>
