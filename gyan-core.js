window.GyanCore = (function () {
  const KEY = 'gyan_play_puzzle_v1';
  const CFG_KEY = 'gyan_play_puzzle_cfg_v1';
  const API_URL = 'https://script.google.com/macros/s/AKfycbwnG_whtbiwNLWPhJ5_BZKkQFrqwxLTbJfSyYdWMjR3fFVC1RG--p2AsYnR7gIvYXkK/exec';

  function defaultState() {
    const rand = Math.floor(1000 + Math.random() * 8999);
    return {
      playerId: 'GP-' + rand,
      points: 150,
      todayPoints: 0,
      hints: 3,
      lives: 3,
      lastLifeTime: Date.now(),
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
        Life_Cost: 100,
        Life_Refill_Minutes: 15,
        Invite_Bonus: 50,
        Day1_Reward: 10, Day2_Reward: 20, Day3_Reward: 30,
        Day4_Reward: 40, Day5_Reward: 50, Day6_Reward: 75, Day7_Reward: 100,
        Spin_Free_Per_Day: 1,
        Spin_Rewards: '10,25,50,100,1Hint,1Life'
      },
      leaderboard: [],
      adConfig: {
        Adsterra_Banner: { status: 'ON', code: '' },
        Adsterra_Rewarded: { status: 'ON', code: '' }
      }
    };
  }

  function getRemoteData() {
    try {
      const raw = localStorage.getItem(CFG_KEY);
      return raw ? Object.assign(defaultConfig(), JSON.parse(raw)) : defaultConfig();
    } catch (e) {
      return defaultConfig();
    }
  }

  function getState() {
    try {
      const raw = localStorage.getItem(KEY);
      const s = raw ? Object.assign(defaultState(), JSON.parse(raw)) : defaultState();
      const refillMs = (Number(getRemoteData().config.Life_Refill_Minutes) || 15) * 60000;
      if (s.lives < 3) {
        const diff = Date.now() - (s.lastLifeTime || Date.now());
        if (diff >= refillMs) {
          const add = Math.floor(diff / refillMs);
          s.lives = Math.min(3, s.lives + add);
          s.lastLifeTime = Date.now();
          saveState(s);
        }
      }
      return s;
    } catch (e) {
      return defaultState();
    }
  }

  function saveState(s) {
    localStorage.setItem(KEY, JSON.stringify(s));
  }

  async function syncFromSheet() {
    if (!navigator.onLine) return getRemoteData();
    try {
      const res = await fetch(API_URL + '?t=' + Date.now());
      const data = await res.json();
      if (data && data.config) {
        localStorage.setItem(CFG_KEY, JSON.stringify(data));
        return data;
      }
    } catch (e) {}
    return getRemoteData();
  }

  async function pushScore() {
    if (!navigator.onLine) return;
    const s = getState();
    try {
      await fetch(API_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: s.playerId,
          today: s.todayPoints,
          all: s.points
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
    if (s.lives >= 3) s.lastLifeTime = Date.now();
    saveState(s);
  }

  function useLife() {
    const s = getState();
    if (s.lives <= 0) return false;
    s.lives -= 1;
    if (s.lives === 2) s.lastLifeTime = Date.now();
    saveState(s);
    return true;
  }

  function saveSettings(opts) {
    const s = getState();
    s.settings = Object.assign(s.settings, opts);
    saveState(s);
  }

  function claimDailyReward() {
    const s = getState();
    const today = new Date().toISOString().slice(0, 10);
    if (s.lastDaily === today) return 0;
    const cfg = getRemoteData().config;
    const dayNum = (s.dailyDay % 7) + 1;
    const amt = Number(cfg['Day' + dayNum + '_Reward']) || [10, 20, 30, 40, 50, 75, 100][s.dailyDay % 7];
    s.points += amt;
    s.todayPoints += amt;
    s.lastDaily = today;
    s.dailyDay = (s.dailyDay + 1) % 7;
    saveState(s);
    pushScore();
    return amt;
  }

  function canSpinToday() {
    const s = getState();
    const today = new Date().toISOString().slice(0, 10);
    return s.lastSpinDate !== today;
  }

  function markSpunToday() {
    const s = getState();
    s.lastSpinDate = new Date().toISOString().slice(0, 10);
    saveState(s);
  }

  function setLevel(gameKey, lvl) {
    const s = getState();
    s.levels[gameKey] = Math.max(s.levels[gameKey] || 1, lvl);
    saveState(s);
  }

  // Common 15-20 sec Rewarded Ad / Buy Popup for all 4 games
  function showRewardModal(type, onDone) {
    const old = document.getElementById('gyan-ad-modal');
    if (old) old.remove();

    const rem = getRemoteData();
    const cost = type === 'hint'
      ? (Number(rem.config.Hint_Cost) || 100)
      : (Number(rem.config.Life_Cost) || 100);
    const label = type === 'hint' ? '💡 Hint' : '❤️ Life';
    const adObj = rem.adConfig && rem.adConfig.Adsterra_Rewarded;
    const adLink = adObj && adObj.code && adObj.code.startsWith('http') ? adObj.code : '';
    const adOn = !adObj || adObj.status === 'ON';

    const wrap = document.createElement('div');
    wrap.id = 'gyan-ad-modal';
    wrap.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(5,8,24,.86);display:flex;align-items:center;justify-content:center;padding:18px;font-family:system-ui,sans-serif;';
    wrap.innerHTML = `
      <div style="width:100%;max-width:340px;background:#162044;border:1px solid rgba(255,255,255,.22);border-radius:22px;padding:20px;text-align:center;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.6);">
        <h3 style="margin:0 0 8px;font-size:20px;">${label} khatam!</h3>
        <p id="g-ad-msg" style="margin:0 0 14px;font-size:13px;color:#b8c7f5;">+1 ${label} lene ke liye Ad dekhein ya Points use karein.</p>
        ${adOn ? `<button id="g-ad-watch" style="width:100%;border:0;border-radius:14px;padding:12px;font-size:15px;font-weight:800;background:linear-gradient(135deg,#ffd23f,#ff9f1c);color:#2b1a00;cursor:pointer;margin-bottom:8px;">🎬 Watch Ad (15 sec) → +1 ${label}</button>` : ''}
        <button id="g-ad-buy" style="width:100%;border:0;border-radius:14px;padding:12px;font-size:15px;font-weight:800;background:linear-gradient(135deg,#00e5ff,#0088ff);color:#041e36;cursor:pointer;margin-bottom:8px;">🪙 ${cost} Points → +1 ${label}</button>
        <button id="g-ad-close" style="width:100%;border:0;border-radius:14px;padding:10px;font-size:13px;font-weight:700;background:#243366;color:#dbe6ff;cursor:pointer;">Band karein</button>
      </div>
    `;
    document.body.appendChild(wrap);

    let timer = null;
    const close = () => { if (timer) clearInterval(timer); wrap.remove(); };
    wrap.querySelector('#g-ad-close').onclick = close;

    wrap.querySelector('#g-ad-buy').onclick = () => {
      if (spendPoints(cost)) {
        if (type === 'hint') addHints(1); else addLives(1);
        close();
        if (onDone) onDone(true);
      } else {
        wrap.querySelector('#g-ad-msg').textContent = 'Points kam hain! Ad dekhein.';
      }
    };

    const wBtn = wrap.querySelector('#g-ad-watch');
    if (wBtn) {
      wBtn.onclick = () => {
        if (adLink) window.open(adLink, '_blank');
        wBtn.disabled = true;
        wBtn.style.opacity = '0.7';
        let left = 15;
        wBtn.textContent = `⏳ Ad chal raha hai... ${left}s`;
        timer = setInterval(() => {
          left--;
          if (left > 0) {
            wBtn.textContent = `⏳ Ad chal raha hai... ${left}s`;
          } else {
            clearInterval(timer);
            if (type === 'hint') addHints(1); else addLives(1);
            close();
            if (onDone) onDone(true);
          }
        }, 1000);
      };
    }
  }

  return {
    getState, saveState, getRemoteData, syncFromSheet, pushScore,
    addPoints, spendPoints, addHints, useHint, addLives, useLife,
    saveSettings, claimDailyReward, canSpinToday, markSpunToday, setLevel,
    showRewardModal
  };
})();
