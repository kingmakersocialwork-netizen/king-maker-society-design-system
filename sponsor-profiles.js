/* King Maker Society: sponsor profile cards.
   Tap a sponsor logo to open a card. Only add facts a sponsor has approved. */
(function () {
  'use strict';
  var REEL_FUEL = 'https://www.instagram.com/reel/De9-IQ-hgzp/';
  var REEL_BUSHIDO = 'https://www.instagram.com/reel/DgYVPxUI4CD/';

  // key = text in the logo's alt attribute (lowercase)
  var SPONSORS = {
    'fuel your fight camp': {
      name: 'Fuel Your Fight Camp',
      line: 'Weight management for fighters',
      about: 'Fuel Your Fight Camp helps fighters approach weight management through proper nutrition, hydration and performance focused planning. They report 350+ weight cuts across UFC, PFL, LFA and more.',
      perk: 'King Maker Society members can message @kingmakermma with the word FUEL to ask about the community discount.',
      video: REEL_FUEL, videoLabel: 'Watch The Partnership Video', work: 'fuel',
      ig: 'https://www.instagram.com/fuelyourfightcamp/', handle: '@fuelyourfightcamp'
    },
    "g'rilla box": {
      name: "G'rilla Box",
      line: 'Mouthguard care for fighters',
      about: "G'rilla Box makes an anti-microbial mouthguard case and G'rilla Juice cleaning solution. They sponsor Daniel from the King Maker Society team.",
      video: 'https://www.instagram.com/reel/DehyUfwyyOw/', videoLabel: 'Watch The Unboxing Video', work: 'grilla',
      ig: 'https://www.instagram.com/grilla.box/', handle: '@grilla.box'
    },
    'maxed martial arts': {
      name: 'Maxed Martial Arts',
      line: 'Online martial arts training',
      about: 'Maxed Martial Arts offers online training videos for martial artists, with 100+ videos in 7 languages.',
      perk: 'King Maker Society members can message @maxed_martial_arts and mention King Maker Society to ask about 30 days of free access.',
      work: 'maxed',
      ig: 'https://www.instagram.com/maxed_martial_arts/', handle: '@maxed_martial_arts'
    },
    'bushido fresh': {
      name: 'Bushido Fresh',
      line: '',
      about: 'Bushido Fresh makes a gym and gear spray to keep fighters\u2019 gear clean and fresh. They partnered with King Maker Society on community campaigns, with fighters from our community showing the products in their training.',
      video: REEL_BUSHIDO, videoLabel: 'Watch The Campaign Video', work: 'bushido',
      video2: 'https://www.instagram.com/reel/DgDU3M6Px8c/', video2Label: 'Watch Ryan Bailey\u2019s Collab',
      ig: 'https://www.instagram.com/bushido_fresh/', handle: '@bushido_fresh'
    }
  };

  var css = '' +
    '.sp-ov{position:fixed;inset:0;z-index:10050;background:rgba(0,0,0,.78);display:none;align-items:center;justify-content:center;padding:16px;overflow-y:auto}' +
    '.sp-ov.sp-open{display:flex}' +
    '.sp-card{position:relative;width:100%;max-width:440px;margin:auto;background:#0e0d0a;border:1px solid rgba(212,175,55,.55);border-radius:18px;padding:28px 22px 22px;color:#f4efe2;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.6)}' +
    '.sp-x{position:absolute;top:8px;right:12px;background:none;border:0;color:#d4af37;font-size:30px;line-height:1;cursor:pointer;padding:6px 10px}' +
    '.sp-logo{width:120px;height:120px;border-radius:50%;object-fit:cover;border:2px solid #d4af37;background:#000;margin:0 auto 12px;display:block}' +
    '.sp-card h3{margin:0 0 4px;font-size:1.5rem;color:#fff}' +
    '.sp-line:empty{display:none}' +
    '.sp-line{margin:0 0 14px;color:#d4af37;font-weight:600;letter-spacing:.02em}' +
    '.sp-about{margin:0 0 14px;line-height:1.55;color:#e8e2d2}' +
    '.sp-perk{margin:0 0 16px;padding:10px 12px;border:1px solid rgba(212,175,55,.35);border-radius:10px;font-size:.92rem;color:#f4efe2}' +
    '.sp-btns{display:grid;gap:10px}' +
    '.sp-btn{display:block;padding:14px 16px;border-radius:12px;font-weight:800;letter-spacing:.02em;text-decoration:none;text-align:center;border:1px solid #8a6a12;color:#140e00!important;text-shadow:none;background:linear-gradient(180deg,#ffe766 0%,#ffcc1a 50%,#f2b300 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 6px 16px rgba(0,0,0,.45);position:relative;overflow:hidden}' +
    '.sp-btn:hover,.sp-btn:focus-visible{filter:brightness(1.08)}' +
    '.sp-btn:after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.22),transparent);transform:skewX(-20deg);animation:spShine 3.2s ease-in-out infinite}' +
    '@keyframes spShine{0%,60%{left:-60%}100%{left:130%}}' +
    '@media (prefers-reduced-motion:reduce){.sp-btn:after{animation:none;display:none}}' +
    
    '.sp-note{margin:14px 0 0;font-size:.78rem;color:#b9b2a0}' +
    '.sponsor-logo-item.sp-tap{cursor:pointer}' +
    '@media (prefers-reduced-motion:no-preference){.sp-card{animation:spIn .18s ease-out}@keyframes spIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var ov = document.createElement('div');
  ov.className = 'sp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-labelledby', 'sp-name');
  ov.innerHTML = '<div class="sp-card"><button type="button" class="sp-x" aria-label="Close">&times;</button>' +
    '<img class="sp-logo" id="sp-logo" alt=""><h3 id="sp-name"></h3><p class="sp-line" id="sp-line"></p>' +
    '<p class="sp-about" id="sp-about"></p><p class="sp-perk" id="sp-perk" hidden></p><div id="sp-work"></div><div class="sp-btns" id="sp-btns"></div>' +
    '<p class="sp-note">Sponsorship and discounts are offered by the brand and may change. Opens in a new tab.</p></div>';
  document.body.appendChild(ov);

  var lastFocus = null, cat = null;
  function el(id) { return document.getElementById(id); }
  function link(cls, href, label) {
    var a = document.createElement('a'); a.className = 'sp-btn ' + cls; a.href = href; a.textContent = label;
    a.target = '_blank'; a.rel = 'noopener noreferrer'; return a;
  }
  function open(img) {
    var key = (img.getAttribute('alt') || '').toLowerCase().trim();
    var d = null, k;
    for (k in SPONSORS) { if (key.indexOf(k) === 0) { d = SPONSORS[k]; break; } }
    if (!d) d = { name: img.getAttribute('alt') || 'Sponsor', line: 'Community sponsor', about: 'A sponsor of King Maker Society. More details coming soon.' };
    lastFocus = document.activeElement;
    el('sp-logo').src = img.getAttribute('src'); el('sp-logo').alt = d.name + ' logo';
    el('sp-name').textContent = d.name; el('sp-line').textContent = d.line; el('sp-about').textContent = d.about;
    var perk = el('sp-perk'); perk.hidden = !d.perk; perk.textContent = d.perk || '';
    var wk = el('sp-work'); if (cat) { cat.destroy(); cat = null; } wk.innerHTML = '';
    if (d.work && window.KMSCatalog) cat = window.KMSCatalog.mount(wk, d.work, d.name);
    var box = el('sp-btns'); box.innerHTML = '';
    if (d.video) box.appendChild(link('sp-gold', d.video, d.videoLabel || 'Watch Video'));
    if (d.video2) box.appendChild(link('sp-gold', d.video2, d.video2Label || 'Watch Video'));
    if (d.ig) box.appendChild(link('', d.ig, 'Instagram ' + d.handle));
    ov.classList.add('sp-open'); document.body.style.overflow = 'hidden';
    ov.querySelector('.sp-x').focus();
  }
  function close() {
    ov.classList.remove('sp-open'); document.body.style.overflow = '';
    if (cat) { cat.destroy(); cat = null; }
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
  }
  ov.addEventListener('click', function (e) { if (e.target === ov || (e.target.closest && e.target.closest('.sp-x'))) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov.classList.contains('sp-open')) close(); });

  var imgs = document.querySelectorAll('.sponsor-logo-item');
  for (var i = 0; i < imgs.length; i++) {
    (function (img) {
      img.classList.add('sp-tap'); img.setAttribute('tabindex', '0'); img.setAttribute('role', 'button');
      img.setAttribute('aria-label', (img.getAttribute('alt') || 'Sponsor') + ', open profile');
      img.addEventListener('click', function () { open(img); });
      img.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img); } });
    })(imgs[i]);
  }
})();
