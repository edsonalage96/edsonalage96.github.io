document.addEventListener('DOMContentLoaded', function () {
  // 1. Formulário de Contacto
  const cForm = document.getElementById('contactForm');
  if (cForm) {
    cForm.action = 'https://' + 'api.' + 'web3forms.com' + '/submit';
  }
  const redir = document.querySelector('input[name="redirect"]');
  if (redir) {
    redir.value = window.location.href;
  }

  // 2. Alternar entre as 3 Demos da Lista Ordenada
  const tabs = document.querySelectorAll('.demo-tab');
  const panels = document.querySelectorAll('.demo-panel');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('active'); });
      panels.forEach(function (p) { p.classList.remove('active'); });
      tab.classList.add('active');
      const target = document.getElementById(tab.getAttribute('data-target'));
      if (target) {
        target.classList.add('active');
      }
    });
  });

  // 3. Budget Estimator
  let sType = { price: 300, days: 4, label: 'Landing Page / Portfolio' };
  let sScale = { mult: 1, days: 0, label: 'Standard (MVP)' };
  let sSpeed = { mult: 1, days: 0, label: 'Standard Pace' };

  function updateEst() {
    const t = Math.round(sType.price * sScale.mult * sSpeed.mult);
    const d = Math.max(2, sType.days + sScale.days + sSpeed.days);
    const el = document.getElementById('estTotal');
    if (el) el.innerHTML = '€' + t + ' <span>• ~' + d + ' days</span>';
    return { t: t, d: d };
  }

  function bindEst(id, cb) {
    const btns = document.querySelectorAll('#' + id + ' .est-opt');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        btns.forEach(function (x) { x.classList.remove('selected'); });
        b.classList.add('selected');
        cb(b);
        updateEst();
      });
    });
  }

  bindEst('estType', function (b) { sType = { price: +b.dataset.price, days: +b.dataset.days, label: b.dataset.label }; });
  bindEst('estScale', function (b) { sScale = { mult: +b.dataset.mult, days: +b.dataset.days, label: b.dataset.label }; });
  bindEst('estSpeed', function (b) { sSpeed = { mult: +b.dataset.mult, days: +b.dataset.days, label: b.dataset.label }; });

  const applyBtn = document.getElementById('applyEstimateBtn');
  if (applyBtn) {
    applyBtn.addEventListener('click', function () {
      const est = updateEst();
      const msg = document.getElementById('message');
      const typeSel = document.getElementById('type');
      if (typeSel) typeSel.value = 'Freelance / Commercial Project';
      if (msg) {
        msg.value = 'Hi Edson, I used your estimator:\n- Type: ' + sType.label + '\n- Scope: ' + sScale.label + '\n- Timeline: ' + sSpeed.label + '\n- Estimate: ~€' + est.t + ' (~' + est.d + ' days)\n\nDetails: ';
        const contactSec = document.getElementById('contact');
        if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
        msg.focus();
      }
    });
  }

  // 4. Operation_Defuse Circuit
  const puzzles = [
    { clue: 'Defusal Sequence: Set DIP Switches 1, 3, and 5 to ON (UP).', code: [true, false, true, false, true] },
    { clue: 'Defusal Sequence: Set ONLY Switches 2 and 4 to ON (UP).', code: [false, true, false, true, false] },
    { clue: 'Defusal Sequence: Set Switches 1, 2, and 3 to ON (UP).', code: [true, true, true, false, false] },
    { clue: 'Defusal Sequence: Set Switches 1, 4, and 5 to ON (UP).', code: [true, false, false, true, true] }
  ];
  let swState = [false, false, false, false, false];
  let targetCode = [];
  let ledsLeft = 5;
  let simTimer = null;
  let isArmed = false;

  function renderLeds(c, safe) {
    const disp = document.getElementById('ledCountDisplay');
    if (disp) disp.textContent = 'LEDs: ' + c + ' / 5';
    for (let i = 0; i < 5; i++) {
      const led = document.getElementById('led' + i);
      if (led) led.setAttribute('fill', safe ? '#4ade80' : (i < c ? '#ef4444' : '#475569'));
    }
  }

  function endSim(won, msg) {
    clearInterval(simTimer);
    isArmed = false;
    const startB = document.getElementById('defuseStartBtn');
    if (startB) startB.textContent = 'Reset & Arm Again';
    const st = document.getElementById('defuseMsg');
    renderLeds(won ? 5 : 0, won);
    if (st) {
      st.style.color = won ? '#4ade80' : '#f87171';
      st.textContent = won ? '✅ CIRCUIT DEFUSED!' : '💥 DETONATED! ' + msg;
    }
  }

  document.querySelectorAll('.dip-toggle').forEach(function (el) {
    el.addEventListener('click', function () {
      if (!isArmed) return;
      const i = +el.dataset.idx;
      swState[i] = !swState[i];
      const k = document.getElementById('swKnob' + i);
      if (k) {
        k.setAttribute('y', swState[i] ? '336' : '348');
        k.setAttribute('fill', swState[i] ? '#38bdf8' : '#fff');
      }
      if (swState.every(function (v, idx) { return v === targetCode[idx]; })) {
        endSim(true);
      }
    });
  });

  const ldrSl = document.getElementById('ldrSlider');
  if (ldrSl) {
    ldrSl.addEventListener('input', function (e) {
      const v = +e.target.value;
      const txt = document.getElementById('ldrValText');
      if (txt) {
        txt.textContent = v < 350 ? v + ' lux (TAMPER!)' : v + ' lux (Safe)';
        txt.style.color = v < 350 ? '#f87171' : '#4ade80';
      }
      if (v < 350 && isArmed) endSim(false, 'LDR Anti-Tamper triggered!');
    });
  }

  const armB = document.getElementById('defuseStartBtn');
  if (armB) {
    armB.addEventListener('click', function () {
      clearInterval(simTimer);
      const p = puzzles[Math.floor(Math.random() * puzzles.length)];
      targetCode = p.code;
      swState = [false, false, false, false, false];
      ledsLeft = 5;
      isArmed = true;
      if (ldrSl) ldrSl.value = 820;
      const txt = document.getElementById('ldrValText');
      if (txt) { txt.textContent = '820 lux (Safe)'; txt.style.color = '#4ade80'; }
      for (let i = 0; i < 5; i++) {
        const k = document.getElementById('swKnob' + i);
        if (k) { k.setAttribute('y', '348'); k.setAttribute('fill', '#fff'); }
      }
      renderLeds(5, false);
      const clueEl = document.getElementById('defuseClue');
      if (clueEl) clueEl.innerHTML = '<strong>' + p.clue + '</strong>';
      const msgEl = document.getElementById('defuseMsg');
      if (msgEl) msgEl.textContent = '⚡ ARMED: Flip the DIP switches!';
      armB.textContent = 'Reset Circuit';
      simTimer = setInterval(function () {
        ledsLeft--;
        renderLeds(ledsLeft, false);
        if (ledsLeft <= 0) endSim(false, 'Timer LEDs expired!');
      }, 3000);
    });
  }

  // 5. QuickExchange Currency Converter (Offline + Live API)
  const ratesEUR = { EUR: 1, USD: 1.08, GBP: 0.85, BRL: 6.15, MZN: 69.0, JPY: 163.5 };
  async function convertCurrency() {
    const amtEl = document.getElementById('qxAmount');
    const fEl = document.getElementById('qxFrom');
    const tEl = document.getElementById('qxTo');
    const info = document.getElementById('qxRateInfo');
    const res = document.getElementById('qxConverted');
    if (!amtEl || !fEl || !tEl) return;

    const amt = parseFloat(amtEl.value) || 0;
    const f = fEl.value;
    const t = tEl.value;

    if (f === t) {
      info.textContent = '1 ' + f + ' = 1.0000 ' + t;
      res.textContent = amt.toFixed(2) + ' ' + t;
      return;
    }

    info.textContent = 'Fetching rate...';
    try {
      const host = 'open.' + 'er-api.com';
      const response = await fetch('https://' + host + '/v6/latest/' + f);
      const data = await response.json();
      const rate = data.rates[t];
      info.textContent = 'Live Rate: 1 ' + f + ' = ' + rate.toFixed(4) + ' ' + t;
      res.textContent = amt.toFixed(2) + ' ' + f + ' = ' + (amt * rate).toFixed(2) + ' ' + t;
    } catch (e) {
      const rate = ratesEUR[t] / ratesEUR[f];
      info.textContent = 'Market Ref Rate: 1 ' + f + ' = ' + rate.toFixed(4) + ' ' + t;
      res.textContent = amt.toFixed(2) + ' ' + f + ' = ' + (amt * rate).toFixed(2) + ' ' + t;
    }
  }

  const convBtn = document.getElementById('qxConvertBtn');
  if (convBtn) convBtn.addEventListener('click', convertCurrency);
  const swapBtn = document.getElementById('qxSwapBtn');
  if (swapBtn) {
    swapBtn.addEventListener('click', function () {
      const a = document.getElementById('qxFrom');
      const b = document.getElementById('qxTo');
      const tmp = a.value; a.value = b.value; b.value = tmp;
      convertCurrency();
    });
  }
  const qxAmt = document.getElementById('qxAmount');
  if (qxAmt) qxAmt.addEventListener('input', convertCurrency);
  const qxF = document.getElementById('qxFrom');
  if (qxF) qxF.addEventListener('change', convertCurrency);
  const qxT = document.getElementById('qxTo');
  if (qxT) qxT.addEventListener('change', convertCurrency);
  convertCurrency();
});
