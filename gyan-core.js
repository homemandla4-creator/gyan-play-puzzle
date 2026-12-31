window.GyanCore = (function () {
  const KEY = 'gyan_play_puzzle_v1';
  const CFG_KEY = 'gyan_play_puzzle_cfg_v1';
  const REF_KEY = 'gyan_play_puzzle_ref_by';
  const ID_KEY = 'gyan_player_id';
  const COOKIE_ID_KEY = 'gyan_player_id';
  const MAX_AD_LIVES = 20;
  const API_URL = 'https://script.google.com/macros/s/AKfycbwnG_whtbiwNLWPhJ5_BZKkQFrqwxLTbJfSyYdWMjR3fFVC1RG--p2AsYnR7gIvYXkK/exec';

  function setCookie(name, value, days) {
    try {
      const d = new Date();
      d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000));
      document.cookie = name + '=' + encodeURIComponent(value) + ';expires=' + d.toUTCString() + ';path=/;SameSite=Lax';
    } catch (e) {}
  }

  function getCookie(name) {
    try {
      const eq = name + '=';
      const parts = document.cookie.split(';');
      for (let i = 0; i < parts.length; i++) {
        let c = parts[i].trim();
        if (c.indexOf(eq) === 0) return decodeURIComponent(c.substring(eq.length));
      }
    } catch (e) {}
    return '';
  }

  function getPinnedPlayerId() {
    let id = '';
    try { id = localStorage.getItem(ID_KEY) || ''; } catch (e) {}
    if (!id) id = getCookie(COOKIE_ID_KEY);
    if (!id) {
      try {
        const raw = localStorage.getItem(KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.playerId) id = parsed.playerId;
        }
      } catch (e) {}
    }
    if (!id) {
      const rand = Math.floor(1000 + Math.random() * 8999);
      id = 'GP-' + rand;
    }
    try { localStorage.setItem(ID_KEY, id); } catch (e) {}
    setCookie(COOKIE_ID_KEY, id, 365);
    return id;
  }

  (function captureRef() {
    try {
      const p = new URLSearchParams(location.search);
      const ref = (p.get('ref') || '').trim();
      if (ref && !localStorage.getItem(REF_KEY)) {
        localStorage.setItem(REF_KEY, ref);
      }
    } catch (e) {}
  })();

  function todayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  function defaultState() {
    const id = getPinnedPlayerId();
    const num = id.replace(/\D/g, '') || '1001';
    return {
      playerId: id,
      playerName: 'Player ' + num,
      playerPhoto: '',
      points: 100,
      todayPoints: 0,
      todayDate: todayStr(),
      claimedBonusPoints: 0,
      pendingBonusPoints: 0,
      hints: 3,
      lives: 3,
      freeSpins: 0,
      spinProgress: 0,
      dailyDay: 0,
      lastDaily: '',
      lastSpinDate: '',
      levels: { arrow: 1, color: 1, screw: 1, layer: 1 },
      settings: { sound: true, music: true, vibration: true, lang: 'hi' }
    };
  }

  function defaultConfig() {
    return {
      config: {
        Hint_Cost: 100,
        Life_Cost: 200,
        Invite_Bonus: 50,
        Day1_Reward: 5, Day2_Reward: 10, Day3_Reward: 15,
        Day4_Reward: 20, Day5_Reward: 25, Day6_Reward: 30, Day7_Reward: 50,
        Spin_Free_Per_Day: 1,
        Spin_Rewards: '20,10,15,25,1Hint,1Life'
      },
      leaderboard: [],
      adConfig: {
        Adsterra_Banner: { status: 'OFF', code: '' },
        Adsterra_Rewarded: { status: 'OFF', code: '' }
      }
    };
  }

  function getRemoteData() {
    try {
      const raw = localStorage.getItem(CFG_KEY);
      const data = raw ? Object.assign(defaultConfig(), JSON.parse(raw)) : defaultConfig();
      data.config.Hint_Cost = 100;
      data.config.Life_Cost = 200;
      return data;
    } catch (e) {
      return defaultConfig();
    }
  }

  function getState() {
    try {
      const raw = localStorage.getItem(KEY);
      const s = raw ? Object.assign(defaultState(), JSON.parse(raw)) : defaultState();
      const pinned = getPinnedPlayerId();
      if (s.playerId !== pinned) {
        s.playerId = pinned;
        saveState(s);
      }
      if (s.todayDate !== todayStr()) {
        s.todayPoints = 0;
        s.todayDate = todayStr();
        saveState(s);
      }
      if (typeof s.freeSpins !== 'number') s.freeSpins = 0;
      if (typeof s.spinProgress !== 'number') s.spinProgress = 0;
      if (typeof s.claimedBonusPoints !== 'number') s.claimedBonusPoints = 0;
      if (typeof s.pendingBonusPoints !== 'number') s.pendingBonusPoints = 0;
      return s;
    } catch (e) {
      return defaultState();
    }
  }

  function saveState(s) {
    if (s && s.playerId) {
      try { localStorage.setItem(ID_KEY, s.playerId); } catch (e) {}
      setCookie(COOKIE_ID_KEY, s.playerId, 365);
    }
    localStorage.setItem(KEY, JSON.stringify(s));
    updateFreeLifeButton();
    updateGiftBonusButton();
  }

  function saveProfile(name, photo) {
    const s = getState();
    if (typeof name === 'string' && name.trim()) s.playerName = name.trim().slice(0, 24);
    if (typeof photo === 'string') s.playerPhoto = photo;
    saveState(s);
    pushScore();
  }

  // बोनस क्लेम करने का पॉप-अप (जब खिलाड़ी खुद 🎁 बटन पर टच करेगा)
  function openBonusGiftModal() {
    const s = getState();
    const pending = Number(s.pendingBonusPoints || 0);
    const old = document.getElementById('gyan-bonus-popup');
    if (old) old.remove();

    const wrap = document.createElement('div');
    wrap.id = 'gyan-bonus-popup';
    wrap.style.cssText = 'position:fixed;inset:0;z-index:999999;background:rgba(5,8,24,.9);display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,sans-serif;';

    if (pending > 0) {
      wrap.innerHTML = `
        <div style="width:100%;max-width:340px;background:linear-gradient(145deg,#1b2a66,#2f1860);border:2px solid #ffd23f;border-radius:24px;padding:22px 18px;text-align:center;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.65);">
          <div style="font-size:52px;margin-bottom:6px;">🎁</div>
          <h3 style="margin:0 0 8px;font-size:21px;color:#ffd23f;">आपको बोनस इनाम मिला है!</h3>
          <p style="margin:0 0 16px;font-size:14px;color:#dbe6ff;line-height:1.5;">
            बढ़िया गेम खेलने के लिए आपके पास <b style="color:#ffd23f;font-size:22px;">+${pending} 🪙</b> बोनस जमा है।
          </p>
          <button id="g-bonus-claim" style="width:100%;border:0;border-radius:14px;padding:13px;font-size:16px;font-weight:900;background:linear-gradient(135deg,#ffd23f,#ff9f1c);color:#2b1a00;cursor:pointer;margin-bottom:8px;">✨ Claim करें (+${pending} 🪙)</button>
          <button id="g-bonus-close" style="width:100%;border:0;border-radius:14px;padding:10px;font-size:13px;font-weight:700;background:#243366;color:#dbe6ff;cursor:pointer;">बाद में लें</button>
        </div>
      `;
      document.body.appendChild(wrap);
      wrap.querySelector('#g-bonus-claim').onclick = () => {
        const cur = getState();
        const amt = Number(cur.pendingBonusPoints || 0);
        if (amt > 0) {
          cur.claimedBonusPoints = Number(cur.claimedBonusPoints || 0) + amt;
          cur.points = Number(cur.points || 0) + amt;
          cur.todayPoints = Number(cur.todayPoints || 0) + amt;
          cur.pendingBonusPoints = 0;
          saveState(cur);
          pushScore();
          if (typeof window.syncGyanHUD === 'function') window.syncGyanHUD();
          if (typeof window.renderStats === 'function') window.renderStats();
          if (typeof window.renderLeaderboard === 'function') window.renderLeaderboard();
        }
        wrap.remove();
      };
      wrap.querySelector('#g-bonus-close').onclick = () => wrap.remove();
    } else {
      wrap.innerHTML = `
        <div style="width:100%;max-width:340px;background:linear-gradient(145deg,#1b2a66,#221a4d);border:1px solid rgba(255,255,255,.25);border-radius:24px;padding:22px 18px;text-align:center;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.65);">
          <div style="font-size:44px;margin-bottom:6px;">🎁</div>
          <h3 style="margin:0 0 8px;font-size:19px;color:#ffd23f;">अभी कोई नया बोनस नहीं</h3>
          <p style="margin:0 0 16px;font-size:13px;color:#b8c7f5;line-height:1.5;">
            रोज़ ज़्यादा लेवल खेलें! हर रात 12 बजे आपके लेवल के हिसाब से यहाँ नया बोनस इनाम आएगा।<br><br>
            <b>5–9 Lv:</b> +15 🪙 | <b>10–19 Lv:</b> +35 🪙<br>
            <b>20–34 Lv:</b> +65 🪙 | <b>35+ Lv:</b> +100 🪙 + 1 Spin
          </p>
          <button id="g-bonus-close" style="width:100%;border:0;border-radius:14px;padding:11px;font-size:14px;font-weight:800;background:#2e4180;color:#fff;cursor:pointer;">ठीक है</button>
        </div>
      `;
      document.body.appendChild(wrap);
      wrap.querySelector('#g-bonus-close').onclick = () => wrap.remove();
    }
  }

  function updateGiftBonusButton() {
    const btn = document.getElementById('gyan-gift-bonus-btn');
    if (!btn) return;
    const pending = Number(getState().pendingBonusPoints || 0);
    if (pending > 0) {
      btn.textContent = '🎁 +' + pending;
      btn.style.background = 'linear-gradient(135deg,#ffd23f,#ff9f1c)';
      btn.style.color = '#2b1a00';
      btn.style.borderColor = '#fff';
      btn.style.boxShadow = '0 0 14px rgba(255,210,63,0.9)';
    } else {
      btn.textContent = '🎁 Gift';
      btn.style.background = 'linear-gradient(135deg,#1d2e6b,#3c1d70)';
      btn.style.color = '#dbe6ff';
      btn.style.borderColor = 'rgba(255,210,63,.5)';
      btn.style.boxShadow = '0 4px 12px rgba(0,0,0,.35)';
    }
  }

  function mountGiftBonusButton() {
    try {
      if (document.getElementById('gyan-gift-bonus-btn')) return;
      const btn = document.createElement('button');
      btn.id = 'gyan-gift-bonus-btn';
      btn.type = 'button';
      const p = (location.pathname || '').toLowerCase();
      const isHome = p.endsWith('/') || p.endsWith('/index.html') || p === '';
      btn.style.cssText = 'position:fixed;top:calc(env(safe-area-inset-top,0px) + ' + (isHome ? '58px' : '96px') + ');right:10px;z-index:46;border:1px solid rgba(255,210,63,.5);border-radius:999px;padding:6px 12px;font-size:11px;font-weight:900;cursor:pointer;';
      btn.onclick = openBonusGiftModal;
      document.body.appendChild(btn);
      updateGiftBonusButton();
    } catch (e) {}
  }

  async function syncFromSheet(forceRestore) {
    if (!navigator.onLine) return getRemoteData();
    try {
      const s = getState();
      const res = await fetch(API_URL + '?id=' + encodeURIComponent(s.playerId) + '&t=' + Date.now());
      const data = await res.json();
      if (data && data.config) {
        data.config.Hint_Cost = 100;
        data.config.Life_Cost = 200;
        localStorage.setItem(CFG_KEY, JSON.stringify(data));

        let changed = false;

        // Auto-Restore: अगर यूज़र ने ID सिंक किया है, तो शीट से नाम, पॉइंट्स और लेवल वापस लाएँ
        if (forceRestore && Array.isArray(data.leaderboard)) {
          const me = data.leaderboard.find(r => r.id === s.playerId);
          if (me) {
            if (me.name) s.playerName = me.name;
            if (typeof me.today === 'number' || me.today) s.todayPoints = Number(me.today) || 0;
            if (typeof me.all === 'number' || me.all) s.points = Number(me.all) || 0;
            if (me.arrowLv) s.levels.arrow = Number(me.arrowLv) || 1;
            if (me.colorLv) s.levels.color = Number(me.colorLv) || 1;
            if (me.screwLv) s.levels.screw = Number(me.screwLv) || 1;
            if (me.layerLv) s.levels.layer = Number(me.layerLv) || 1;
            changed = true;
          }
        }

        if (typeof data.myFreeSpins === 'number' && data.myFreeSpins > s.freeSpins) {
          s.freeSpins = data.myFreeSpins;
          changed = true;
        }

        // अब बोनस अपने-आप स्कोर में नहीं जुड़ेगा—सिर्फ़ 🎁 बटन में पेंडिंग रहेगा
        if (typeof data.myBonusPoints === 'number') {
          const totalFromSheet = data.myBonusPoints;
          const alreadyClaimed = Number(s.claimedBonusPoints || 0);
          const pending = Math.max(0, totalFromSheet - alreadyClaimed);
          if (pending !== Number(s.pendingBonusPoints || 0)) {
            s.pendingBonusPoints = pending;
            changed = true;
          }
        }

        if (changed) {
          saveState(s);
        }
        // ध्यान दें: forceRestore के समय pushScore() नहीं चलाना है ताकि शीट का डेटा ओवरराइट न हो
        if (!forceRestore && localStorage.getItem(REF_KEY)) {
          pushScore();
        }
        return data;
      }
    } catch (e) {}
    return getRemoteData();
  }

  async function pushScore() {
    if (!navigator.onLine) return;
    const s = getState();
    const refBy = localStorage.getItem(REF_KEY) || '';
    const lv = s.levels || {};
    try {
      await fetch(API_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'score',
          id: s.playerId,
          name: s.playerName || s.playerId,
          today: s.todayPoints,
          all: s.points,
          freeSpins: s.freeSpins || 0,
          arrowLv: lv.arrow || 1,
          colorLv: lv.color || 1,
          screwLv: lv.screw || 1,
          layerLv: lv.layer || 1,
          refBy: refBy
        })
      });
    } catch (e) {}
  }

  async function sendHeartbeat(playMinutes) {
    if (!navigator.onLine) return;
    const s = getState();
    const lv = s.levels || {};
    try {
      await fetch(API_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'heartbeat',
          id: s.playerId,
          name: s.playerName || s.playerId,
          playMinutes: Number(playMinutes) || 0,
          today: s.todayPoints,
          all: s.points,
          arrowLv: lv.arrow || 1,
          colorLv: lv.color || 1,
          screwLv: lv.screw || 1,
          layerLv: lv.layer || 1
        })
      });
    } catch (e) {}
  }

  function addPoints(n) {
    const s = getState();
    s.points += n;
    s.todayPoints += n;
    saveState(s);
    pushScore();
  }

  function spendPoints(n) {
    const s = getState();
    if (s.points < n) return false;
    s.points -= n;
    s.todayPoints = Math.max(0, s.todayPoints - n);
    saveState(s);
    pushScore();
    return true;
  }

  function addHints(n) {
    const s = getState();
    s.hints = Math.max(0, s.hints + n);
    saveState(s);
  }

  function useHint() {
    const s = getState();
    if (s.hints <= 0) return false;
    s.hints -= 1;
    saveState(s);
    return true;
  }

  function addLives(n) {
    const s = getState();
    s.lives = Math.max(0, s.lives + n);
    saveState(s);
  }

  function useLife() {
    const s = getState();
    if (s.lives <= 0) return false;
    s.lives -= 1;
    saveState(s);
    return true;
  }

  function addFreeSpins(n) {
    const s = getState();
    s.freeSpins = Math.max(0, (s.freeSpins || 0) + n);
    saveState(s);
    pushScore();
  }

  function useFreeSpin() {
    const s = getState();
    if ((s.freeSpins || 0) <= 0) return false;
    s.freeSpins -= 1;
    saveState(s);
    pushScore();
    return true;
  }

  function getSpinProgress() {
    return Number(getState().spinProgress || 0);
  }

  function addSpinProgress(step) {
    const s = getState();
    let p = Number(s.spinProgress || 0) + (step || 1);
    let earned = false;
    if (p >= 10) {
      p = p % 10;
      s.freeSpins = (s.freeSpins || 0) + 1;
      earned = true;
      pushScore();
    }
    s.spinProgress = p;
    saveState(s);
    return { progress: p, earned: earned, freeSpins: s.freeSpins };
  }

  function saveSettings(opts) {
    const s = getState();
    s.settings = Object.assign(s.settings, opts);
    saveState(s);
  }

  function claimDailyReward() {
    const s = getState();
    const today = todayStr();
    if (s.lastDaily === today) return 0;
    const cfg = getRemoteData().config;
    const dayNum = (s.dailyDay % 7) + 1;
    const amt = Number(cfg['Day' + dayNum + '_Reward']) || [5, 10, 15, 20, 25, 30, 50][s.dailyDay % 7];
    s.points += amt;
    s.todayPoints += amt;
    s.lastDaily = today;
    s.dailyDay = (s.dailyDay + 1) % 7;
    saveState(s);
    pushScore();
    return amt;
  }

  function canSpinToday() {
    return getState().lastSpinDate !== todayStr();
  }

  function markSpunToday() {
    const s = getState();
    s.lastSpinDate = todayStr();
    saveState(s);
  }

  function setLevel(gameKey, lvl) {
    const s = getState();
    s.levels[gameKey] = Math.max(s.levels[gameKey] || 1, lvl);
    saveState(s);
    pushScore();
  }

  function updateFreeLifeButton() {
    const btn = document.getElementById('gyan-free-life-btn');
    if (!btn) return;
    const lives = Number(getState().lives || 0);
    if (lives >= MAX_AD_LIVES) {
      btn.textContent = '❤️ ' + lives + '/' + MAX_AD_LIVES + ' Max';
      btn.style.opacity = '0.65';
    } else {
      btn.textContent = '🎬 +1 ❤️ (' + lives + '/' + MAX_AD_LIVES + ')';
      btn.style.opacity = '1';
    }
  }

  function mountFreeLifeButton() {
    try {
      const p = (location.pathname || '').toLowerCase();
      if (p.endsWith('/') || p.endsWith('/index.html') || p === '') return;
      if (document.getElementById('gyan-free-life-btn')) return;

      const btn = document.createElement('button');
      btn.id = 'gyan-free-life-btn';
      btn.type = 'button';
      btn.style.cssText = 'position:fixed;top:calc(env(safe-area-inset-top,0px) + 58px);right:10px;z-index:45;border:1px solid rgba(255,210,63,.65);background:linear-gradient(135deg,#1d2e6b,#3c1d70);color:#ffd23f;border-radius:999px;padding:6px 11px;font-size:11px;font-weight:800;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.35);';
      btn.onclick = () => {
        const lives = Number(getState().lives || 0);
        if (lives >= MAX_AD_LIVES) {
          alert('अभी आपके पास अधिकतम ' + MAX_AD_LIVES + ' Life जमा हैं। कुछ Life इस्तेमाल होने के बाद फिर से ऐड देख सकते हैं!');
          return;
        }
        showRewardModal('life', () => {
          updateFreeLifeButton();
          if (typeof window.syncGyanHUD === 'function') window.syncGyanHUD();
        });
      };
      document.body.appendChild(btn);
      updateFreeLifeButton();
    } catch (e) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      mountFreeLifeButton();
      mountGiftBonusButton();
    });
  } else {
    mountFreeLifeButton();
    mountGiftBonusButton();
  }

  function showRewardModal(type, onDone, onRestart) {
    const old = document.getElementById('gyan-ad-modal');
    if (old) old.remove();

    const isSlot = type === 'slot';
    const adDuration = isSlot ? 40 : 20;
    const cost = type === 'hint' ? 100 : (isSlot ? 150 : 200);
    const label = type === 'hint' ? '💡 Hint' : (isSlot ? '🔩 +1 Slot' : '❤️ Life');
    const adLink = '';
    const adOn = false;
    const heading = isSlot
      ? 'पार्किंग फुल हो गई! (Full!)'
      : (type === 'life' && getState().lives <= 0 ? 'आज की लाइफ़ खत्म! ❤️' : (label + ' खत्म!'));
    const msgText = isSlot
      ? '+1 खाली पार्किंग स्लॉट खोलने के लिए Coins इस्तेमाल करें ताकि आप आगे खेल सकें!'
      : '+1 ' + label + ' लेने के लिए Coins इस्तेमाल करें।';

    const wrap = document.createElement('div');
    wrap.id = 'gyan-ad-modal';
    wrap.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(5,8,24,.92);display:flex;align-items:center;justify-content:center;padding:14px;font-family:system-ui,sans-serif;';
    wrap.innerHTML = `
      <div id="g-ad-box" style="width:100%;max-width:360px;background:#162044;border:1px solid rgba(255,255,255,.22);border-radius:22px;padding:18px;text-align:center;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.6);">
        <h3 style="margin:0 0 8px;font-size:20px;">${heading}</h3>
        <p id="g-ad-msg" style="margin:0 0 14px;font-size:13px;color:#b8c7f5;">${msgText}</p>
        ${adOn ? `<button id="g-ad-watch" style="width:100%;border:0;border-radius:14px;padding:12px;font-size:15px;font-weight:800;background:linear-gradient(135deg,#ffd23f,#ff9f1c);color:#2b1a00;cursor:pointer;margin-bottom:8px;">🎬 Watch Ad (${adDuration} sec) → ${label}</button>` : ''}
        <button id="g-ad-buy" style="width:100%;border:0;border-radius:14px;padding:12px;font-size:15px;font-weight:800;background:linear-gradient(135deg,#00e5ff,#0088ff);color:#041e36;cursor:pointer;margin-bottom:8px;">🪙 ${cost} Coins → ${label}</button>
        ${onRestart ? `<button id="g-ad-restart" style="width:100%;border:0;border-radius:14px;padding:11px;font-size:14px;font-weight:800;background:#3a4f8c;color:#fff;cursor:pointer;margin-bottom:8px;">🔄 Restart Level</button>` : ''}
        <button id="g-ad-close" style="width:100%;border:0;border-radius:14px;padding:10px;font-size:13px;font-weight:700;background:#243366;color:#dbe6ff;cursor:pointer;">बंद करें</button>
      </div>
    `;
    document.body.appendChild(wrap);

    let timer = null;
    const close = () => { if (timer) clearInterval(timer); wrap.remove(); };
    wrap.querySelector('#g-ad-close').onclick = close;

    const rBtn = wrap.querySelector('#g-ad-restart');
    if (rBtn && onRestart) {
      rBtn.onclick = () => {
        close();
        onRestart();
      };
    }

    wrap.querySelector('#g-ad-buy').onclick = () => {
      if (spendPoints(cost)) {
        if (type === 'hint') addHints(1);
        else if (type === 'life') addLives(1);
        close();
        if (onDone) onDone(true);
      } else {
        wrap.querySelector('#g-ad-msg').textContent = cost + ' Coins कम हैं!';
      }
    };

    const wBtn = wrap.querySelector('#g-ad-watch');
    if (wBtn && adLink) {
      wBtn.onclick = () => {
        const box = wrap.querySelector('#g-ad-box');
        let left = adDuration;
        box.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span style="font-size:13px;font-weight:800;color:#ffd23f;">⏳ Ad चल रहा है: <b id="g-sec">${left}</b>s</span>
            <button id="g-ad-cancel" disabled style="display:none;border:0;background:#243366;color:#fff;padding:5px 10px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;">✕</button>
          </div>
          <div style="width:100%;height:340px;background:#fff;border-radius:12px;overflow:hidden;">
            <iframe src="${adLink}" style="width:100%;height:100%;border:0;" sandbox="allow-scripts allow-same-origin allow-forms allow-popups"></iframe>
          </div>
          <p style="margin:8px 0 0;font-size:11px;color:#b8c7f5;">${adDuration} second बाद Ad अपने आप बंद होकर ${label} मिल जाएगा</p>
        `;

        const cancelBtn = box.querySelector('#g-ad-cancel');
        cancelBtn.onclick = close;

        timer = setInterval(() => {
          left--;
          const secEl = document.getElementById('g-sec');
          if (left > 0) {
            if (secEl) secEl.textContent = left;
          } else {
            clearInterval(timer);
            cancelBtn.disabled = false;
            cancelBtn.style.display = 'inline-block';
            if (type === 'hint') addHints(1);
            else if (type === 'life') addLives(1);
            close();
            if (onDone) onDone(true);
          }
        }, 1000);
      };
    }
  }

  return {
    getState, saveState, saveProfile, getRemoteData, syncFromSheet, pushScore,
    sendHeartbeat, addPoints, spendPoints, addHints, useHint, addLives, useLife,
    addFreeSpins, useFreeSpin, getSpinProgress, addSpinProgress,
    saveSettings, claimDailyReward, canSpinToday, markSpunToday,
    setLevel, showRewardModal, updateFreeLifeButton, updateGiftBonusButton, openBonusGiftModal, MAX_AD_LIVES
  };
})();
