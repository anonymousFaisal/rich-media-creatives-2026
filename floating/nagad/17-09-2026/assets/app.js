(function () {
  'use strict';

  const state = {
    loginPin: '',
    detailsPin: '',
    amount: '',
    recipient: '',
    balance: 2071.50,
    demoPin: '1234',
    currentScreen: 'login',
  };

  const SUGGESTED = { recipient: '01744678901', amount: '515', reference: 'Rent payment' };

  const SUGGESTIONS = {
    login: { text: 'PIN: <strong>1234</strong> — tap keypad, then LOGIN', action: 'fillLoginPin', hasUse: true },
    home: { text: 'Tap <strong>Send Money</strong> · Balance: 2,071.50 Tk.', action: 'goSendMoney', hasUse: true },
    'send-recipient': { text: 'Number: <strong>01744678901</strong> or enable contacts', action: 'fillRecipient', hasUse: true },
    'send-amount': { text: 'Amount: <strong>515 Tk.</strong> (min ৳10)', action: 'fillAmount', hasUse: true },
    'send-details': { text: 'PIN: <strong>1234</strong> · Ref: "Rent payment"', action: 'fillDetails', hasUse: true },
    'send-confirm': { text: 'PIN verified ✓ · Hold center button 1.5 sec', action: null, hasUse: false },
    'send-success': { text: 'Done! PIN <strong>1234</strong> was used · Go home', action: 'backHome', hasUse: true },
  };

  const CIRCUMFERENCE = 2 * Math.PI * 52;

  function formatPhone(num) {
    const clean = num.replace(/\D/g, '');
    return clean.length >= 5 ? clean.slice(0, 5) + '-' + clean.slice(5) : clean;
  }

  function maskPhone(num) {
    const clean = num.replace(/\D/g, '');
    return clean.length >= 5 ? clean.slice(0, 5) + '-*******' : num;
  }

  function formatMoney(n) {
    return n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + ' Tk.';
  }

  function calcCharge(amount) { return amount <= 1000 ? 5 : Math.ceil(amount * 0.01); }

  function updateSuggestion(screenId) {
    const bar = document.getElementById('suggestion-bar');
    const text = document.getElementById('suggestion-text');
    const btn = document.getElementById('use-suggestion');
    const cfg = SUGGESTIONS[screenId];
    if (!cfg) { bar.classList.add('hidden'); return; }
    bar.classList.remove('hidden');
    text.innerHTML = cfg.text;
    btn.classList.toggle('hidden', !cfg.hasUse);
  }

  function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const screen = document.getElementById('screen-' + id);
    if (screen) screen.classList.add('active');
    state.currentScreen = id;
    updateSuggestion(id);
  }

  function renderPinDots(el, length) { el.textContent = '●'.repeat(length); }

  function fillPin(target, pin) {
    if (target === 'login') { state.loginPin = pin; updateLoginUI(); }
    else { state.detailsPin = pin; updateDetailsUI(); }
  }

  function updateLoginUI() {
    renderPinDots(document.getElementById('login-pin-dots'), state.loginPin.length);
    document.getElementById('btn-login').disabled = state.loginPin.length < 4;
  }

  function updateDetailsUI() {
    renderPinDots(document.getElementById('details-pin-dots'), state.detailsPin.length);
    document.getElementById('details-next').disabled = state.detailsPin.length < 4;
  }

  function updateAmountUI() {
    document.getElementById('amount-display').textContent = state.amount || '0';
    const val = parseFloat(state.amount) || 0;
    document.getElementById('amount-next').disabled = val < 10 || val > state.balance;
  }

  function syncTransactionData() {
    const amount = parseFloat(state.amount) || 0;
    const charge = calcCharge(amount);
    const total = amount + charge;
    const formatted = formatPhone(state.recipient);
    document.getElementById('amount-recipient-display').textContent = formatted;
    document.getElementById('details-recipient-display').textContent = formatted;
    document.getElementById('confirm-recipient-display').textContent = formatted;
    document.getElementById('success-recipient').textContent = maskPhone(state.recipient);
    document.getElementById('summary-amount').textContent = formatMoney(amount);
    document.getElementById('summary-charge').textContent = charge + ' Tk.';
    document.getElementById('confirm-amount').textContent = formatMoney(amount);
    document.getElementById('confirm-charge').textContent = charge + ' Tk.';
    document.getElementById('confirm-total').textContent = formatMoney(total);
    document.getElementById('confirm-balance').textContent = formatMoney(state.balance - total);
    document.getElementById('success-amount').textContent = formatMoney(amount);
    document.getElementById('success-charge').textContent = charge + ' Tk.';
    document.getElementById('success-total').textContent = formatMoney(total);
  }

  function handleKeypad(target, key) {
    if (target === 'login-pin') {
      if (key === 'del') state.loginPin = state.loginPin.slice(0, -1);
      else if (key === 'done') { if (state.loginPin.length >= 4) attemptLogin(); return; }
      else if (state.loginPin.length < 6) state.loginPin += key;
      updateLoginUI();
    } else if (target === 'details-pin') {
      if (key === 'del') state.detailsPin = state.detailsPin.slice(0, -1);
      else if (key === 'done') { if (state.detailsPin.length >= 4) showScreen('send-confirm'); return; }
      else if (state.detailsPin.length < 6) state.detailsPin += key;
      updateDetailsUI();
    } else if (target === 'amount') {
      if (key === 'del') state.amount = state.amount.slice(0, -1);
      else if (key === 'done') { if ((parseFloat(state.amount) || 0) >= 10) proceedToDetails(); return; }
      else if (key === ',' || key === '.') { if (!state.amount.includes('.')) state.amount += '.'; }
      else if (state.amount.replace('.', '').length < 7) state.amount += key;
      updateAmountUI();
    }
  }

  function attemptLogin() {
    if (state.loginPin === state.demoPin) {
      showScreen('home');
      state.loginPin = '';
      updateLoginUI();
    } else {
      const el = document.getElementById('login-pin-dots');
      el.style.color = '#E53935';
      setTimeout(() => { el.style.color = ''; }, 600);
    }
  }

  function proceedToAmount() {
    if (state.recipient.replace(/\D/g, '').length < 11) return;
    syncTransactionData();
    showScreen('send-amount');
  }

  function proceedToDetails() {
    syncTransactionData();
    showScreen('send-details');
  }

  function completeTransaction() {
    const amount = parseFloat(state.amount) || 0;
    state.balance -= amount + calcCharge(amount);
    document.getElementById('txn-id').textContent =
      Math.random().toString(36).substring(2, 6).toUpperCase() +
      Math.random().toString(36).substring(2, 6).toUpperCase();
    const now = new Date();
    document.getElementById('success-time').textContent =
      now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) +
      ', ' + now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    syncTransactionData();
    showScreen('send-success');
    state.amount = '';
    state.detailsPin = '';
    state.recipient = '';
    updateAmountUI();
    updateDetailsUI();
  }

  const suggestionActions = {
    fillLoginPin() { fillPin('login', state.demoPin); },
    goSendMoney() { showScreen('send-recipient'); },
    fillRecipient() {
      state.recipient = SUGGESTED.recipient;
      document.getElementById('recipient-input').value = state.recipient;
      proceedToAmount();
    },
    fillAmount() { state.amount = SUGGESTED.amount; updateAmountUI(); },
    fillDetails() {
      document.getElementById('reference-input').value = SUGGESTED.reference;
      document.getElementById('ref-count').textContent = SUGGESTED.reference.length;
      fillPin('details', state.demoPin);
    },
    backHome() { showScreen('home'); },
  };

  document.getElementById('use-suggestion').addEventListener('click', () => {
    const cfg = SUGGESTIONS[state.currentScreen];
    if (cfg && cfg.action && suggestionActions[cfg.action]) suggestionActions[cfg.action]();
  });

  function runSplashAnimation() {
    const splash = document.getElementById('splash-overlay');
    const tagline = document.getElementById('splash-tagline');
    setTimeout(() => { tagline.textContent = 'Exploding into UI…'; splash.classList.add('exploding'); }, 900);
    setTimeout(() => { tagline.textContent = 'Assembling screens…'; splash.classList.add('building'); }, 1500);
    setTimeout(() => { tagline.textContent = 'Welcome to Nagad'; splash.classList.add('done'); showScreen('login'); }, 2400);
    setTimeout(() => { splash.remove(); }, 3000);
  }

  document.querySelectorAll('.keypad').forEach(pad => {
    const target = pad.dataset.target;
    pad.querySelectorAll('.key').forEach(key => {
      key.addEventListener('click', () => {
        key.classList.add('pressed');
        setTimeout(() => key.classList.remove('pressed'), 150);
        handleKeypad(target, key.dataset.key);
      });
    });
  });

  document.getElementById('btn-login').addEventListener('click', attemptLogin);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
  document.getElementById('balance-btn').addEventListener('click', function () {
    const text = this.querySelector('.balance-text');
    if (text.textContent === 'Tap for Balance') {
      text.textContent = '৳ ' + formatMoney(state.balance);
      setTimeout(() => { text.textContent = 'Tap for Balance'; }, 3000);
    }
  });
  document.querySelectorAll('[data-nav]').forEach(el => el.addEventListener('click', () => showScreen(el.dataset.nav)));
  document.querySelectorAll('.back-btn').forEach(btn => btn.addEventListener('click', () => showScreen(btn.dataset.back)));
  const recipientInput = document.getElementById('recipient-input');
  recipientInput.addEventListener('input', () => {
    state.recipient = recipientInput.value.replace(/\D/g, '');
    recipientInput.value = state.recipient;
  });
  document.getElementById('recipient-go').addEventListener('click', proceedToAmount);
  recipientInput.addEventListener('keydown', e => { if (e.key === 'Enter') proceedToAmount(); });
  document.getElementById('go-settings').addEventListener('click', () => {
    document.getElementById('contacts-permission').classList.add('hidden');
    document.getElementById('contacts-list').classList.remove('hidden');
  });
  document.querySelectorAll('.contact-item').forEach(item => {
    item.addEventListener('click', () => {
      state.recipient = item.dataset.number;
      recipientInput.value = state.recipient;
      proceedToAmount();
    });
  });
  document.getElementById('amount-next').addEventListener('click', proceedToDetails);
  document.getElementById('details-next').addEventListener('click', () => {
    if (state.detailsPin.length >= 4) showScreen('send-confirm');
  });
  const refInput = document.getElementById('reference-input');
  refInput.addEventListener('input', () => {
    document.getElementById('ref-count').textContent = refInput.value.length;
  });
  const holdBtn = document.getElementById('hold-btn');
  const progressCircle = document.getElementById('progress-circle');
  let holdTimer = null;
  let holdProgress = 0;
  function resetHold() {
    clearInterval(holdTimer);
    holdTimer = null;
    holdProgress = 0;
    progressCircle.style.strokeDashoffset = CIRCUMFERENCE;
  }
  function startHold() {
    resetHold();
    const duration = 1500;
    const interval = 30;
    holdTimer = setInterval(() => {
      holdProgress += interval;
      progressCircle.style.strokeDashoffset = Math.max(0, CIRCUMFERENCE - (holdProgress / duration) * CIRCUMFERENCE);
      if (holdProgress >= duration) { resetHold(); completeTransaction(); }
    }, interval);
  }
  holdBtn.addEventListener('mousedown', startHold);
  holdBtn.addEventListener('touchstart', e => { e.preventDefault(); startHold(); });
  holdBtn.addEventListener('mouseup', resetHold);
  holdBtn.addEventListener('mouseleave', resetHold);
  holdBtn.addEventListener('touchend', resetHold);
  document.getElementById('back-home').addEventListener('click', () => showScreen('home'));
  let promoIndex = 0;
  setInterval(() => {
    const slides = document.querySelectorAll('.promo-slide');
    const dots = document.querySelectorAll('.promo-dots .dot');
    if (!slides.length) return;
    slides[promoIndex].classList.remove('active');
    dots[promoIndex].classList.remove('active');
    promoIndex = (promoIndex + 1) % slides.length;
    slides[promoIndex].classList.add('active');
    dots[promoIndex].classList.add('active');
  }, 4000);
  progressCircle.style.strokeDasharray = CIRCUMFERENCE;
  progressCircle.style.strokeDashoffset = CIRCUMFERENCE;
  updateLoginUI();
  runSplashAnimation();
})();
