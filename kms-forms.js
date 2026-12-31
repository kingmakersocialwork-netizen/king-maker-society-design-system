/* King Maker Society forms: call questionnaire, checkout with months dial, story links.
   All settings are in CONFIG. Leads are sent to a Google Sheet through SHEET_ENDPOINT. */
(function () {
  'use strict';

  var CONFIG = {
    // Paste the Google Apps Script web app URL here (see the setup steps).
    SHEET_ENDPOINT: 'https://script.google.com/macros/s/AKfycbyNXOfA0DD6MGG7mK0vK_yWL4wtlMLQhB9NU2tlAd6nx4H1K8x6iL91G8t4lQ4dLW6Nwg/exec',
    CALENDARS: {
      jordan: 'https://calendly.com/jordanaliwork/1-1-call-w-jordan',
      daniel: 'https://calendly.com/daniel1redmond/30min'
    },
    NAMES: { jordan: 'Jordan Ali', daniel: 'Daniel', mohammed: 'Mohammed' },
    PLANS: {
      gold: { name: 'Gold', price: 75, shirt: false },
      platinum: { name: 'Platinum', price: 180, shirt: true },
      diamond: { name: 'Diamond', price: 300, shirt: true },
      crown: { name: 'Crown', price: 1000, shirt: true }
    },
    MONTHS: [1, 3, 6, 9, 12],
    DISCOUNTS: { 1: 0, 3: 5, 6: 10, 9: 15, 12: 20 },
    // Stripe payment links, one per plan and number of months. Leave '' until the link exists.
    LINKS: {
      gold: { 1: 'https://buy.stripe.com/cNi28sfbGgjN3taePD57W0R', 3: 'https://buy.stripe.com/bJebJ27Je7Nh9Ry4aZ57W0S', 6: 'https://buy.stripe.com/7sY4gA9RmgjN0gYazn57W0T', 9: 'https://buy.stripe.com/bJe8wQaVq2sXbZG0YN57W0U', 12: 'https://buy.stripe.com/bJe6oId3y8RlgfWbDr57W0V' },
      platinum: { 1: 'https://buy.stripe.com/9B67sM3sYd7B2p68rf57W0W', 3: 'https://buy.stripe.com/5kQ6oI8Ni8Rl4xe8rf57W0X', 6: 'https://buy.stripe.com/bJe3cwaVqc3x6Fm0YN57W0Y', 9: 'https://buy.stripe.com/aFa8wQ0gMgjN4xegXL57W0Z', 12: 'https://buy.stripe.com/8x25kEgfK9Vp8NubDr57W10' },
      diamond: { 1: 'https://buy.stripe.com/28E5kEd3y0kPe7O0YN57W0M', 3: 'https://buy.stripe.com/5kQfZibZu9Vp5BigXL57W0N', 6: 'https://buy.stripe.com/4gMdRa0gM8Rld3K4aZ57W0O', 9: 'https://buy.stripe.com/9B69AU1kQ7NhaVC36V57W0P', 12: 'https://buy.stripe.com/4gM28s9Rm0kPaVC8rf57W0Q' },
      crown: { 1: 'https://buy.stripe.com/3cI5kEe7CaZt6Fm5f357W0H', 3: 'https://buy.stripe.com/bJeaEY7Je4B5bZGbDr57W0I', 6: 'https://buy.stripe.com/6oU8wQ2oU7Nh9RycHv57W0J', 9: 'https://buy.stripe.com/aFa7sM1kQgjNbZGbDr57W0K', 12: 'https://buy.stripe.com/aFadRaaVq7Nh1l28rf57W0L' }
    }
  };

  var SOURCES = ['Instagram', 'TikTok', 'YouTube', 'A friend or teammate', 'A group call', 'Google search', 'Other'];
  var REFERRERS = ['Nobody / not sure', 'Jordan Ali', 'Daniel', 'Mohammed'];
  var GOALS = ['Grow my content', 'Get more sponsor attention', 'Build my personal fight brand', 'Community and support', 'Other'];
  var SIZES = ['S', 'M', 'L', 'XL', '2XL', '3XL'];

  /* ---------- helpers ---------- */
  function qs(name) {
    var m = new RegExp('[?&]' + name + '=([^&#]*)').exec(location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : '';
  }
  function store(k, v) { try { if (v) localStorage.setItem(k, v); } catch (e) {} }
  function load(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  var refParam = qs('ref').toLowerCase().replace(/[^a-z0-9_-]/g, '');
  if (refParam) store('kms_ref', refParam);
  var srcParam = qs('src').toLowerCase().replace(/[^a-z0-9_-]/g, '');
  if (srcParam) store('kms_src', srcParam);
  function storyRef() { return load('kms_ref'); }
  function enc(s) { return encodeURIComponent(s); }
  function money(n) {
    var s = (Math.round(n * 100) / 100).toFixed(2);
    if (s.slice(-3) === '.00') s = s.slice(0, -3);
    return '$' + s.replace(/\B(?=(\d{3})+(?!\d))/g, ',').replace(/(\.\d)$/, '$10');
  }
  function refName() { var r = storyRef(); return CONFIG.NAMES[r] || ''; }

  function send(data) {
    data.page = location.pathname.split('/').pop() || 'index.html';
    data.story_ref = storyRef();
    data.story_src = load('kms_src');
    data.ts = new Date().toISOString();
    if (!CONFIG.SHEET_ENDPOINT) {
      try { console.warn('KMS forms: SHEET_ENDPOINT is not set, so this lead was NOT saved.'); } catch (e) {}
      return;
    }
    var body = new URLSearchParams();
    for (var k in data) { if (Object.prototype.hasOwnProperty.call(data, k)) body.append(k, data[k]); }
    try { fetch(CONFIG.SHEET_ENDPOINT, { method: 'POST', mode: 'no-cors', body: body, keepalive: true }); } catch (e) {}
  }

  /* ---------- styles ---------- */
  var css = '' +
    '.kms-ov{position:fixed;inset:0;background:rgba(0,0,0,.8);display:none;align-items:flex-start;justify-content:center;z-index:10000;padding:16px;overflow:auto}' +
    '.kms-ov.open{display:flex}' +
    '.kms-box{background:#0e0d09;border:1px solid rgba(255,255,255,.18);border-radius:14px;max-width:540px;width:100%;margin:auto;padding:24px;color:#f3efe6;position:relative;font-family:inherit}' +
    '.kms-inline .kms-box{margin:0 auto}' +
    '.kms-x{position:absolute;top:10px;right:14px;background:none;border:0;color:#f3efe6;font-size:28px;line-height:1;cursor:pointer}' +
    '.kms-box h3{margin:0 0 6px;font-size:1.4rem;color:var(--gold,#f2c44a)}' +
    '.kms-box p.kms-sub{margin:0 0 16px;opacity:1;color:#fff;font-weight:600;font-size:1rem}' +
    '.kms-f{display:block;margin:0 0 12px}' +
    '.kms-f>span{display:block;font-size:.8rem;letter-spacing:.06em;text-transform:uppercase;opacity:1;color:#fff;font-weight:600;margin-bottom:4px}' +
    '.kms-f input,.kms-f select,.kms-f textarea{width:100%;box-sizing:border-box;background:#17150f;color:#f3efe6;border:1px solid rgba(255,255,255,.25);border-radius:8px;padding:10px 12px;font:inherit;font-size:1rem}' +
    '.kms-f textarea{min-height:72px;resize:vertical}' +
    '.kms-chk{display:flex;gap:10px;align-items:flex-start;font-size:.9rem;opacity:1;color:#fff;font-weight:600;margin:6px 0 14px}' +
    '.kms-chk input{margin-top:3px}' +
    '.kms-btn{display:block;width:100%;text-align:center;box-sizing:border-box;background:var(--gold-metal,linear-gradient(135deg,#7a5a12 0%,#c99a2e 14%,#f7e08a 30%,#fff6c9 42%,#e0b33f 56%,#a87a1c 74%,#f3d36b 90%,#8a6414 100%));color:#1a1200;border:1px solid #e8c25a;text-shadow:0 1px 0 rgba(255,255,255,.35);box-shadow:inset 0 1px 0 rgba(255,255,255,.65),inset 0 -2px 0 rgba(90,60,5,.35);border-radius:8px;padding:13px 16px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;text-decoration:none;font-size:.95rem}' +
    '.kms-btn[disabled]{opacity:.45;cursor:not-allowed}' +
    '.kms-err{color:#ff8a7a;font-size:.88rem;min-height:1.2em;margin:0 0 8px}' +
    '.kms-hp{position:absolute;left:-9999px;opacity:0;height:0;overflow:hidden}' +
    '.kms-plans{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin:0 0 14px}' +
    '.kms-plan{background:#17150f;color:#f3efe6;border:1px solid rgba(255,255,255,.25);border-radius:8px;padding:10px;cursor:pointer;text-align:left;font:inherit}' +
    '.kms-plan b{display:block;color:var(--gold,#f2c44a)}' +
    '.kms-plan.on{border-color:var(--gold,#f2c44a);box-shadow:0 0 0 1px var(--gold,#f2c44a) inset}' +
    '.kms-dial{margin:6px 0 4px}' +
    '.kms-dial input[type=range]{width:100%;accent-color:var(--gold,#f2c44a)}' +
    '.kms-ticks{display:flex;justify-content:space-between;font-size:.8rem;opacity:1;color:#fff;font-weight:600}' +
    '.kms-sum{background:#17150f;border:1px solid rgba(255,255,255,.18);border-radius:10px;padding:12px 14px;margin:10px 0 14px;font-size:.95rem}' +
    '.kms-sum div{display:flex;justify-content:space-between;gap:10px;padding:2px 0}' +
    '.kms-sum .tot{font-weight:800;font-size:1.1rem;border-top:1px solid rgba(255,255,255,.18);margin-top:6px;padding-top:8px}' +
    '.kms-badge{display:inline-block;background:var(--gold-metal,linear-gradient(135deg,#7a5a12 0%,#c99a2e 14%,#f7e08a 30%,#fff6c9 42%,#e0b33f 56%,#a87a1c 74%,#f3d36b 90%,#8a6414 100%));color:#1a1200;border-radius:99px;padding:2px 10px;font-size:.75rem;font-weight:800;margin-left:8px;vertical-align:middle}' +
    '.kms-note{font-size:.9rem;opacity:1;color:#fff;font-weight:600;margin:0 0 12px}' +
    '.kms-box,#team-profile-modal .modal,#call-choice-modal .modal{background:linear-gradient(rgba(8,7,4,.52),rgba(8,7,4,.74)),repeating-linear-gradient(0deg,rgba(255,255,255,.045) 0,rgba(255,255,255,.045) 1px,rgba(0,0,0,.06) 1px,rgba(0,0,0,.06) 3px),radial-gradient(120% 60% at 50% 0%,rgba(242,196,74,.22),rgba(242,196,74,0) 60%),linear-gradient(100deg,#15130e 0%,#3b3220 20%,#7d6a3a 30%,#c9b27a 36%,#6f5f35 44%,#1a160e 56%,#2f2819 70%,#6a5a30 82%,#17140d 100%);background-color:#0e0d09;border:1px solid rgba(242,196,74,.6);box-shadow:0 0 0 1px rgba(0,0,0,.7),0 30px 80px -20px rgba(0,0,0,.95),0 0 70px -18px rgba(242,196,74,.4),inset 0 1px 0 rgba(255,244,200,.28),inset 0 -1px 0 rgba(0,0,0,.6)}' +
    '.kms-box h3{text-shadow:0 2px 14px rgba(242,196,74,.35)}' +
    '.kms-f input,.kms-f select,.kms-f textarea{background:rgba(8,7,4,.62);border:1px solid rgba(242,196,74,.32);box-shadow:inset 0 1px 6px rgba(0,0,0,.55)}' +
    '.kms-f input:focus,.kms-f select:focus,.kms-f textarea:focus{outline:0;border-color:#f2c44a;box-shadow:0 0 0 2px rgba(242,196,74,.3),inset 0 1px 6px rgba(0,0,0,.55)}' +
    '.kms-plan{background:rgba(8,7,4,.62);border:1px solid rgba(242,196,74,.32)}' +
    '.kms-plan.on{background:linear-gradient(135deg,rgba(242,196,74,.22),rgba(8,7,4,.62));box-shadow:0 0 0 1px #f2c44a inset,0 0 22px -6px rgba(242,196,74,.55)}' +
    '.kms-sum{background:rgba(8,7,4,.66);border:1px solid rgba(242,196,74,.32)}' +
    '#call-choice-modal .ref-avatar{background:linear-gradient(135deg,#7a5a12 0%,#c99a2e 14%,#f7e08a 30%,#fff6c9 42%,#e0b33f 56%,#a87a1c 74%,#f3d36b 90%,#8a6414 100%);color:#1a1200;border:1px solid #e8c25a;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 4px 14px -4px rgba(242,196,74,.6);text-shadow:0 1px 0 rgba(255,255,255,.4)}' +
    '#call-choice-modal .ref-card{background:rgba(8,7,4,.62);border:1px solid rgba(242,196,74,.4)}' +
    '#call-choice-modal .ref-card:hover{border-color:#f2c44a;box-shadow:0 0 22px -6px rgba(242,196,74,.55)}' +
    '#call-choice-modal .modal-head h3,#team-profile-modal .modal-head h3{background:linear-gradient(135deg,#7a5a12 0%,#c99a2e 14%,#f7e08a 30%,#fff6c9 42%,#e0b33f 56%,#a87a1c 74%,#f3d36b 90%,#8a6414 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent}' +
    '#team-profile-modal #tp-photo{border-color:#e8c25a;box-shadow:0 0 0 3px rgba(0,0,0,.4),0 0 26px -4px rgba(242,196,74,.6)}' +
    '#team-profile-modal .modal{padding:2.25rem 1.5rem;overflow-x:hidden}' +
    '#team-profile-modal #tp-actions{grid-template-columns:minmax(0,1fr);width:100%;max-width:340px;margin:0 auto}' +
    '#team-profile-modal #tp-actions .btn{width:100%;max-width:100%;min-width:0;white-space:normal;text-align:center;letter-spacing:.12em;line-height:1.25;padding:15px 16px}' +
    '#team-profile-modal #tp-actions .btn-gold{background:var(--gold-metal,linear-gradient(135deg,#7a5a12 0%,#c99a2e 14%,#f7e08a 30%,#fff6c9 42%,#e0b33f 56%,#a87a1c 74%,#f3d36b 90%,#8a6414 100%));color:#1a1200;border-color:#e8c25a}' +
    '#team-profile-modal #tp-actions .btn-outline{background:rgba(8,7,4,.55)}' +
    '.kms-done{text-align:center}.kms-done h3{margin-bottom:10px}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- form pieces ---------- */
  function inp(name, label, type, req, extra) {
    return '<label class="kms-f"><span>' + label + (req ? ' *' : '') + '</span><input name="' + name + '" type="' + (type || 'text') + '"' + (req ? ' required' : '') + ' ' + (extra || '') + '></label>';
  }
  function sel(name, label, opts, req) {
    var o = '<option value="">Select one</option>';
    for (var i = 0; i < opts.length; i++) o += '<option>' + opts[i] + '</option>';
    return '<label class="kms-f"><span>' + label + (req ? ' *' : '') + '</span><select name="' + name + '"' + (req ? ' required' : '') + '>' + o + '</select></label>';
  }
  function area(name, label) {
    return '<label class="kms-f"><span>' + label + '</span><textarea name="' + name + '" maxlength="600"></textarea></label>';
  }
  var HONEYPOT = '<div class="kms-hp" aria-hidden="true"><label>Company<input name="company" tabindex="-1" autocomplete="off"></label></div>';
  var CONSENT = '<label class="kms-chk"><input type="checkbox" name="consent" required><span>I agree that King Maker Society can contact me about this request. I have read the <a href="#" data-modal="terms-modal" style="color:var(--gold,#f2c44a)">Terms</a> and <a href="#" data-modal="privacy-modal" style="color:var(--gold,#f2c44a)">Privacy Policy</a>.</span></label>';

  function makeOverlay(id) {
    var ov = document.createElement('div');
    ov.className = 'kms-ov';
    ov.id = id;
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.addEventListener('click', function (e) { if (e.target === ov) closeKms(); });
    document.body.appendChild(ov);
    return ov;
  }
  function closeKms() {
    var all = document.querySelectorAll('.kms-ov.open');
    for (var i = 0; i < all.length; i++) all[i].classList.remove('open');
    document.body.style.overflow = '';
  }
  function closeSiteModals() {
    var all = document.querySelectorAll('.modal-overlay.open');
    for (var i = 0; i < all.length; i++) all[i].classList.remove('open');
    document.body.style.overflow = '';
  }
  function openKms(ov) { ov.classList.add('open'); document.body.style.overflow = 'hidden'; }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeKms(); });

  function val(form, name) { var f = form.elements[name]; return f ? String(f.value || '').trim() : ''; }
  function validate(form) {
    if (val(form, 'company')) return 'spam';
    if (!val(form, 'first_name')) return 'Please enter your first name.';
    if (val(form, 'handle').length < 2) return 'Please enter your Instagram or TikTok handle.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val(form, 'email'))) return 'Please enter a valid email address.';
    if (form.elements.consent && !form.elements.consent.checked) return 'Please tick the box to continue.';
    return '';
  }
  function preselectReferrer(form) {
    var n = refName();
    if (n && form.elements.referrer) {
      for (var i = 0; i < form.elements.referrer.options.length; i++) {
        if (form.elements.referrer.options[i].text === n) form.elements.referrer.selectedIndex = i;
      }
    }
    var s = load('kms_src');
    if (s && form.elements.source_heard) {
      for (var j = 0; j < form.elements.source_heard.options.length; j++) {
        if (form.elements.source_heard.options[j].text.toLowerCase() === s) form.elements.source_heard.selectedIndex = j;
      }
    }
  }
  function questionFields() {
    return inp('first_name', 'First name', 'text', true, 'autocomplete="given-name"') +
      inp('handle', 'Instagram or TikTok handle', 'text', true, 'placeholder="@yourhandle"') +
      inp('email', 'Email address', 'email', true, 'autocomplete="email"') +
      inp('martial_art', 'Your martial art or sport', 'text', false) +
      sel('goal', 'Main goal right now', GOALS, false) +
      area('obstacle', 'What is your biggest obstacle right now?') +
      sel('source_heard', 'Where did you come from?', SOURCES, true) +
      sel('referrer', 'Did someone refer you?', REFERRERS, false);
  }

  /* ---------- call questionnaire (then calendar) ---------- */
  var callOv = null;
  function calendarUrl(who, first, email) {
    var base = CONFIG.CALENDARS[who] || CONFIG.CALENDARS.jordan;
    return base + (base.indexOf('?') < 0 ? '?' : '&') + 'name=' + enc(first) + '&email=' + enc(email);
  }
  function callFormHTML(who, inline) {
    var pick = CONFIG.CALENDARS[who] ? '' : sel('talk_to', 'Who do you want to talk to?', ['Jordan Ali', 'Daniel'], true);
    var title = CONFIG.NAMES[who] ? 'Before you book with ' + CONFIG.NAMES[who] : 'Before you book your call';
    return (inline ? '' : '<button class="kms-x" type="button" aria-label="Close">&times;</button>') +
      '<h3>' + title + '</h3>' +
      '<p class="kms-sub">A few quick questions so the call is useful for you. It takes about a minute, then you pick a time.</p>' +
      '<form novalidate>' + pick + questionFields() + HONEYPOT + CONSENT +
      '<p class="kms-err" role="alert"></p><button class="kms-btn" type="submit">Continue to calendar</button></form>';
  }
  function wireCallForm(box, who) {
    var form = box.querySelector('form');
    var x = box.querySelector('.kms-x');
    if (x) x.addEventListener('click', closeKms);
    preselectReferrer(form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var err = validate(form);
      var errEl = form.querySelector('.kms-err');
      if (err === 'spam') return;
      if (err) { errEl.textContent = err; return; }
      var target = who;
      if (!CONFIG.CALENDARS[target]) target = val(form, 'talk_to') === 'Daniel' ? 'daniel' : 'jordan';
      send({
        type: who && refParam ? 'story_link' : 'call', first_name: val(form, 'first_name'), handle: val(form, 'handle'),
        email: val(form, 'email'), talk_to: CONFIG.NAMES[target], referrer: val(form, 'referrer'),
        source_heard: val(form, 'source_heard'), martial_art: val(form, 'martial_art'), goal: val(form, 'goal'),
        obstacle: val(form, 'obstacle')
      });
      var url = calendarUrl(target, val(form, 'first_name'), val(form, 'email'));
      var done = '<div class="kms-done"><h3>You are almost booked in</h3><p class="kms-sub">Thanks, ' + val(form, 'first_name').replace(/[<>&"]/g, '') +
        '. Pick your time on the calendar.</p><a class="kms-btn" href="' + url + '" target="_blank" rel="noopener">Open the calendar</a></div>';
      box.innerHTML = (box.classList.contains('kms-inlinebox') ? '' : '<button class="kms-x" type="button" aria-label="Close">&times;</button>') + done;
      var x2 = box.querySelector('.kms-x');
      if (x2) x2.addEventListener('click', closeKms);
      try { window.open(url, '_blank', 'noopener'); } catch (er) {}
    });
  }
  function openCall(who) {
    if (!callOv) { callOv = makeOverlay('kms-call'); }
    var box = document.createElement('div');
    box.className = 'kms-box';
    box.innerHTML = callFormHTML(who, false);
    callOv.innerHTML = '';
    callOv.appendChild(box);
    wireCallForm(box, who);
    openKms(callOv);
  }

  /* ---------- checkout ---------- */
  var coOv = null, coPlan = 'platinum';
  function planFromEl(t) {
    var p = t.getAttribute('data-plan');
    if (p && CONFIG.PLANS[p]) return p;
    var card = t.closest ? t.closest('.price-card') : null;
    if (card) {
      var txt = card.textContent;
      if (/Crown/i.test(txt)) return 'crown';
      if (/Diamond/i.test(txt)) return 'diamond';
      if (/Platinum/i.test(txt)) return 'platinum';
      if (/Gold/i.test(txt)) return 'gold';
    }
    return null;
  }
  function openCheckout(plan) {
    if (plan && CONFIG.PLANS[plan]) coPlan = plan;
    if (!coOv) coOv = makeOverlay('kms-checkout');
    var chips = '';
    for (var k in CONFIG.PLANS) {
      if (Object.prototype.hasOwnProperty.call(CONFIG.PLANS, k)) {
        chips += '<button type="button" class="kms-plan" data-p="' + k + '"><b>' + CONFIG.PLANS[k].name + '</b>' + money(CONFIG.PLANS[k].price) + ' / month</button>';
      }
    }
    var ticks = '';
    for (var i = 0; i < CONFIG.MONTHS.length; i++) ticks += '<span>' + CONFIG.MONTHS[i] + ' mo</span>';
    coOv.innerHTML = '<div class="kms-box"><button class="kms-x" type="button" aria-label="Close">&times;</button>' +
      '<h3>Join King Maker Society</h3><p class="kms-sub">Tell us who you are, pick your plan and how many months to pay up front (discount included with multiple months).</p>' +
      '<form novalidate><div class="kms-plans">' + chips + '</div>' +
      inp('first_name', 'First name', 'text', true, 'autocomplete="given-name"') +
      inp('handle', 'Instagram or TikTok handle', 'text', true, 'placeholder="@yourhandle"') +
      inp('email', 'Email address', 'email', true, 'autocomplete="email"') +
      sel('source_heard', 'Where did you come from?', SOURCES, true) +
      sel('referrer', 'Did someone refer you?', REFERRERS, false) +
      '<div class="kms-shirt">' + sel('shirt_size', 'T-shirt size (for your free shirt)', SIZES, false) + '</div>' +
      '<div class="kms-f"><span>How many months would you like to pay up front? <small>(include discount with multiple months)</small></span>' +
      '<div class="kms-dial"><input type="range" name="dial" min="0" max="' + (CONFIG.MONTHS.length - 1) + '" step="1" value="0" aria-label="Months to pay up front"><div class="kms-ticks">' + ticks + '</div></div></div>' +
      '<div class="kms-sum"></div><p class="kms-note"></p>' + HONEYPOT + CONSENT +
      '<p class="kms-err" role="alert"></p><button class="kms-btn kms-pay" type="submit">Continue to payment</button></form></div>';
    var box = coOv.querySelector('.kms-box');
    var form = box.querySelector('form');
    box.querySelector('.kms-x').addEventListener('click', closeKms);
    preselectReferrer(form);

    function months() { return CONFIG.MONTHS[parseInt(form.elements.dial.value, 10)]; }
    function linkFor() { var l = CONFIG.LINKS[coPlan]; return l ? (l[months()] || '') : ''; }
    function render() {
      var p = CONFIG.PLANS[coPlan], m = months(), d = CONFIG.DISCOUNTS[m] || 0;
      var base = p.price * m, total = base * (100 - d) / 100, save = base - total;
      var chipsEl = box.querySelectorAll('.kms-plan');
      for (var c = 0; c < chipsEl.length; c++) chipsEl[c].classList.toggle('on', chipsEl[c].getAttribute('data-p') === coPlan);
      box.querySelector('.kms-shirt').style.display = p.shirt ? '' : 'none';
      var badge = m === 12 ? '<span class="kms-badge">Best Value</span>' : (d ? '<span class="kms-badge">Save ' + d + '%</span>' : '');
      box.querySelector('.kms-sum').innerHTML =
        '<div><span>' + p.name + ' for ' + m + ' month' + (m > 1 ? 's' : '') + badge + '</span><span></span></div>' +
        '<div><span>Original price</span><span>' + money(base) + '</span></div>' +
        '<div><span>Discount</span><span>' + d + '%</span></div>' +
        '<div><span>You save</span><span>' + money(save) + '</span></div>' +
        '<div><span>Effective monthly price</span><span>' + money(total / m) + '</span></div>' +
        '<div class="tot"><span>Total today</span><span>' + money(total) + '</span></div>';
      box.querySelector('.kms-note').textContent = (m > 1 ? 'One-time payment for ' + m + ' months. It does not renew automatically. ' : '') + (p.shirt ? (m > 1 || (coPlan === 'crown' || coPlan === 'diamond') ? 'A free King Maker Society t-shirt is included with this plan.' : 'You get a free King Maker Society t-shirt with your second month.') : '');
      var btn = box.querySelector('.kms-pay');
      if (linkFor()) { btn.disabled = false; btn.textContent = 'Continue to payment · ' + money(total); }
      else { btn.disabled = true; btn.textContent = 'Payment link coming soon'; }
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.kms-plan') : null;
      if (b) { coPlan = b.getAttribute('data-p'); render(); }
    });
    form.elements.dial.addEventListener('input', render);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var err = validate(form), errEl = form.querySelector('.kms-err');
      if (err === 'spam') return;
      if (err) { errEl.textContent = err; return; }
      var p = CONFIG.PLANS[coPlan];
      if (p.shirt && !val(form, 'shirt_size')) { errEl.textContent = 'Please pick a t-shirt size.'; return; }
      var link = linkFor();
      if (!link) { errEl.textContent = 'That payment option is not open yet. Please try another or book a call.'; return; }
      var m = months(), d = CONFIG.DISCOUNTS[m] || 0, total = p.price * m * (100 - d) / 100;
      send({
        type: 'checkout', first_name: val(form, 'first_name'), handle: val(form, 'handle'), email: val(form, 'email'),
        referrer: val(form, 'referrer'), source_heard: val(form, 'source_heard'), plan: p.name, months: m,
        discount_pct: d, total: total, shirt_size: p.shirt ? val(form, 'shirt_size') : ''
      });
      var refKey = (val(form, 'referrer') || 'none').toLowerCase().replace(/[^a-z0-9]/g, '');
      var cref = [coPlan, m + 'm', refKey, val(form, 'source_heard').toLowerCase().replace(/[^a-z0-9]/g, ''), val(form, 'handle').replace(/[^A-Za-z0-9_-]/g, '')].join('_').slice(0, 190);
      var url = link + (link.indexOf('?') < 0 ? '?' : '&') + 'prefilled_email=' + enc(val(form, 'email')) + '&client_reference_id=' + enc(cref);
      setTimeout(function () { location.href = url; }, 400);
    });
    render();
    openKms(coOv);
  }

  /* ---------- sponsor forms (Get Sponsored for fighters, Become A Sponsor for brands) ---------- */
  var spOv = null;
  var LEVELS = ['Amateur', 'Pro', 'Not competing right now'];
  var FOLLOWERS = ['Under 1,000', '1,000 to 5,000', '5,000 to 20,000', '20,000 to 100,000', '100,000 or more'];
  var BUDGETS = ['Under $500', '$500 to $2,000', '$2,000 to $10,000', '$10,000 or more', 'Not sure yet'];
  function sponsorHTML(kind) {
    var fighter = kind === 'fighter';
    var fields = fighter
      ? inp('first_name', 'First name', 'text', true, 'autocomplete="given-name"') +
        inp('handle', 'Instagram or TikTok handle', 'text', true, 'placeholder="@yourhandle"') +
        inp('email', 'Email address', 'email', true, 'autocomplete="email"') +
        inp('martial_art', 'Your martial art or sport', 'text', true) +
        sel('level', 'Amateur or pro', LEVELS, true) +
        inp('record', 'Your record and next fight (if any)', 'text', false, 'maxlength="120"') +
        sel('followers', 'Followers on your biggest page', FOLLOWERS, false) +
        area('wants', 'What kind of brands do you want to work with, and what content do you post?') +
        sel('source_heard', 'Where did you come from?', SOURCES, true)
      : inp('first_name', 'Your name', 'text', true, 'autocomplete="name"') +
        inp('business', 'Business or brand name', 'text', true, 'maxlength="120"') +
        inp('handle', 'Brand Instagram or website', 'text', true, 'placeholder="@yourbrand or yourbrand.com"') +
        inp('email', 'Email address', 'email', true, 'autocomplete="email"') +
        area('sells', 'What does your brand sell or offer?') +
        sel('budget', 'Rough monthly budget for fighter campaigns', BUDGETS, false) +
        area('wants', 'What kind of fighters or content are you looking for?') +
        sel('source_heard', 'Where did you hear about us?', SOURCES, true);
    var consent = '<label class="kms-chk"><input type="checkbox" name="consent" required><span>' +
      (fighter ? 'I am 18 or older. ' : '') +
      'I understand this is a request, not a promise. King Maker Society does not guarantee sponsors, deals, or income. I agree to be contacted about this request and I have read the <a href="#" data-modal="terms-modal" style="color:var(--gold,#f2c44a)">Terms</a> and <a href="#" data-modal="privacy-modal" style="color:var(--gold,#f2c44a)">Privacy Policy</a>.</span></label>';
    return '<button class="kms-x" type="button" aria-label="Close">&times;</button>' +
      '<h3>' + (fighter ? 'Get Sponsored' : 'Become A Sponsor') + '</h3>' +
      '<p class="kms-sub">' + (fighter
        ? 'Tell us about you so we can match you with brands and upcoming campaigns. It takes about two minutes.'
        : 'Tell us about your brand so we can set up a campaign with content creating fighters. It takes about two minutes.') + '</p>' +
      '<form novalidate>' + fields + HONEYPOT + consent +
      '<p class="kms-err" role="alert"></p><button class="kms-btn" type="submit">' + (fighter ? 'Send my application' : 'Send my request') + '</button></form>';
  }
  function openSponsor(kind) {
    if (!spOv) spOv = makeOverlay('kms-sponsor');
    var fighter = kind === 'fighter';
    var box = document.createElement('div');
    box.className = 'kms-box';
    box.innerHTML = sponsorHTML(kind);
    spOv.innerHTML = '';
    spOv.appendChild(box);
    var form = box.querySelector('form');
    box.querySelector('.kms-x').addEventListener('click', closeKms);
    preselectReferrer(form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var errEl = form.querySelector('.kms-err');
      if (val(form, 'company')) return;
      if (!val(form, 'first_name')) { errEl.textContent = 'Please enter your name.'; return; }
      if (val(form, 'handle').length < 2) { errEl.textContent = fighter ? 'Please enter your Instagram or TikTok handle.' : 'Please enter your brand Instagram or website.'; return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val(form, 'email'))) { errEl.textContent = 'Please enter a valid email address.'; return; }
      if (fighter && !val(form, 'martial_art')) { errEl.textContent = 'Please enter your martial art or sport.'; return; }
      if (fighter && !val(form, 'level')) { errEl.textContent = 'Please pick amateur or pro.'; return; }
      if (!val(form, 'source_heard')) { errEl.textContent = 'Please tell us where you came from.'; return; }
      if (!form.elements.consent.checked) { errEl.textContent = 'Please tick the box to continue.'; return; }
      var notes = fighter
        ? 'Level: ' + val(form, 'level') + ' | Record/next fight: ' + val(form, 'record') + ' | Followers: ' + val(form, 'followers') + ' | Wants: ' + val(form, 'wants')
        : 'Business: ' + val(form, 'business') + ' | Sells: ' + val(form, 'sells') + ' | Budget: ' + val(form, 'budget') + ' | Wants: ' + val(form, 'wants');
      send({
        type: fighter ? 'fighter_sponsor' : 'brand_sponsor', first_name: val(form, 'first_name'), handle: val(form, 'handle'),
        email: val(form, 'email'), martial_art: fighter ? val(form, 'martial_art') : '', goal: fighter ? 'Get sponsored' : 'Become a sponsor',
        obstacle: notes, source_heard: val(form, 'source_heard'), referrer: val(form, 'referrer')
      });
      box.innerHTML = '<button class="kms-x" type="button" aria-label="Close">&times;</button><div class="kms-done"><h3>' +
        (fighter ? 'Application received' : 'Request received') + '</h3><p class="kms-sub">Thanks, ' + val(form, 'first_name').replace(/[<>&"]/g, '') +
        '. We will review this and reach out by email. Nothing is guaranteed, but we will be in touch.</p></div>';
      box.querySelector('.kms-x').addEventListener('click', closeKms);
    });
    openKms(spOv);
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-kms-form]') : null;
    if (!t) return;
    e.preventDefault(); e.stopPropagation();
    closeSiteModals();
    openSponsor(t.getAttribute('data-kms-form') === 'brand' ? 'brand' : 'fighter');
  }, true);

  /* ---------- hooks ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-modal],#call-choice-modal a.ref-card') : null;
    if (!t) return;
    var dm = t.getAttribute('data-modal');
    if (dm && dm !== 'referral-modal' && t.closest && t.closest('.kms-ov, .kms-inline')) {
      var tgt = document.getElementById(dm);
      if (tgt) { e.preventDefault(); e.stopPropagation(); tgt.classList.add('open'); tgt.style.zIndex = '10001'; }
      return;
    }
    if (t.getAttribute('data-modal') === 'referral-modal') {
      e.preventDefault(); e.stopPropagation();
      closeSiteModals();
      openCheckout(planFromEl(t));
      return;
    }
    if (t.matches && t.matches('#call-choice-modal a.ref-card')) {
      var href = t.getAttribute('href') || '';
      var who = href.indexOf('daniel1redmond') > -1 ? 'daniel' : 'jordan';
      e.preventDefault(); e.stopPropagation();
      closeSiteModals();
      openCall(who);
    }
  }, true);

  /* ---------- standalone page (apply.html?ref=jordan) ---------- */
  function initApply() {
    var host = document.getElementById('kms-apply');
    if (!host) return;
    var who = storyRef();
    if (who !== 'jordan' && who !== 'daniel') who = '';
    var box = document.createElement('div');
    box.className = 'kms-box kms-inlinebox';
    box.innerHTML = callFormHTML(who, true);
    host.className = 'kms-inline';
    host.appendChild(box);
    wireCallForm(box, who);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApply); else initApply();
})();
