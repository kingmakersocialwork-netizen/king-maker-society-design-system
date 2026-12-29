/* King Maker Society: 3D campaign catalog (plain JS, no libraries).
   A slowly turning cylinder of campaign graphics. Drag to spin, tap one to enlarge. */
(function () {
  'use strict';
  var ITEMS = [
    { img: 'assets/sponsors/slides/gormley.jpg', label: 'Gormley Story', brand: 'Bushido Fresh', href: 'https://www.instagram.com/reel/DgYVPxUI4CD/' },
    { img: 'assets/sponsors/slides/grilla-daniel-box.jpg', label: 'Sponsor Announcement', brand: 'G\u2019rilla Box', href: 'https://www.instagram.com/reel/Dd_59pYO4WX/' },
    { img: 'assets/sponsors/slides/grilla-unboxing.jpg', label: 'Unboxing Video', brand: 'G\u2019rilla Box', href: 'https://www.instagram.com/reel/DehyUfwyyOw/' },
    { img: 'assets/sponsors/slides/ryan-collab.jpg', label: 'Ryan\u2019s Collab', brand: 'Bushido Fresh', href: 'https://www.instagram.com/reel/DgDU3M6Px8c/' },
    { img: 'assets/sponsors/slides/bushido-gear-spray.jpg', label: 'Gear Spray Video', brand: 'Bushido Fresh', href: 'https://www.instagram.com/reel/DgEATe1PJGh/' },
    { img: 'assets/sponsors/slides/bushido-gear-spray-2.jpg', label: 'Gear Spray Video', brand: 'Bushido Fresh', href: 'https://www.instagram.com/reel/DgK8vwkOCxl/' },
    { img: 'assets/sponsors/slides/bushido-campaign.jpg', label: 'New Campaign', brand: 'Bushido Fresh', href: '' },
    { img: 'assets/sponsors/slides/fuel.jpg', label: 'Official Partnership', brand: 'Fuel Your Fight Camp', href: '' },
    { img: 'assets/sponsors/slides/maxed.jpg', label: '30 Days Free Access', brand: 'Maxed Martial Arts', href: '' }
  ];

  var host = document.getElementById('how-it-works');
  if (!host || !host.parentNode) return;

  var css = '' +
    '.cc-wrap{max-width:1100px;margin:2.5rem auto 0;padding:0 16px;position:relative}' +
    '.cc-title{text-align:center;font-weight:900;letter-spacing:.2em;text-transform:uppercase;font-size:1.15rem;color:var(--gold,#f2c44a);text-shadow:0 1px 3px rgba(0,0,0,.6);margin:0 0 .4rem}' +
    '.cc-note{text-align:center;font-size:.95rem;font-weight:800;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.7);margin:0 0 .6rem}' +
    '.cc-stage{height:340px;perspective:1100px;overflow:hidden;touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none;display:flex;align-items:center;justify-content:center;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 8%,#000 92%,transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 8%,#000 92%,transparent 100%)}' +
    '.cc-stage.cc-drag{cursor:grabbing}' +
    '.cc-ring{position:relative;width:0;height:0;transform-style:preserve-3d}' +
    '.cc-face{position:absolute;left:0;top:0;width:150px;height:214px;margin:-107px 0 0 -75px;border-radius:14px;overflow:hidden;border:1px solid rgba(242,196,74,.55);box-shadow:0 12px 30px -10px rgba(0,0,0,.9);background:#0b0a08;backface-visibility:hidden;-webkit-backface-visibility:hidden}' +
    '.cc-face img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;-webkit-user-drag:none}' +
    '.cc-cap{position:absolute;left:0;right:0;bottom:0;padding:22px 6px 7px;background:linear-gradient(transparent,rgba(0,0,0,.9));text-align:center;color:#fff;font-size:.62rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}' +
    '.cc-ov{position:fixed;inset:0;z-index:10060;background:rgba(0,0,0,.85);display:none;align-items:center;justify-content:center;padding:16px;flex-direction:column;gap:12px}' +
    '.cc-ov.cc-open{display:flex}' +
    '.cc-ov img{max-width:100%;max-height:72vh;border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.8)}' +
    '.cc-ov-cap{color:#fff;font-weight:800;letter-spacing:.06em;text-transform:uppercase;font-size:.9rem;text-align:center}' +
    '.cc-ov a{display:inline-block;padding:12px 22px;border-radius:12px;font-weight:900;text-decoration:none;color:#140e00!important;border:1px solid #b07d00;background:linear-gradient(180deg,#ffe766 0%,#ffcc1a 50%,#f2b300 100%);box-shadow:0 6px 16px rgba(0,0,0,.45)}' +
    '.cc-x{position:absolute;top:10px;right:14px;background:none;border:0;color:#f2c44a;font-size:36px;line-height:1;cursor:pointer;padding:6px 12px}' +
    '@media (max-width:640px){.cc-stage{height:290px}.cc-face{width:118px;height:168px;margin:-84px 0 0 -59px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var wrap = document.createElement('section');
  wrap.className = 'cc-wrap'; wrap.id = 'campaign-catalog';
  wrap.innerHTML = '<h2 class="cc-title">Campaign Catalog</h2><p class="cc-note">Drag to spin. Tap a graphic to enlarge.</p><div class="cc-stage" id="cc-stage"><div class="cc-ring" id="cc-ring"></div></div>';
  host.parentNode.insertBefore(wrap, host);

  var stage = document.getElementById('cc-stage'), ring = document.getElementById('cc-ring');
  var n = ITEMS.length, step = 360 / n, faces = [];
  function radius() { var fw = window.innerWidth <= 640 ? 118 : 150; return Math.round((fw + 26) / (2 * Math.tan(Math.PI / n))); }
  var R = radius();
  ITEMS.forEach(function (it, i) {
    var f = document.createElement('div'); f.className = 'cc-face';
    var im = document.createElement('img'); im.src = it.img; im.alt = it.brand + ': ' + it.label; im.loading = 'lazy'; im.draggable = false;
    var cp = document.createElement('div'); cp.className = 'cc-cap'; cp.textContent = it.brand;
    f.appendChild(im); f.appendChild(cp); ring.appendChild(f); faces.push(f);
    f.addEventListener('click', function () { if (!moved) openBox(it); });
  });
  function layout() { R = radius(); faces.forEach(function (f, i) { f.style.transform = 'rotateY(' + (i * step) + 'deg) translateZ(' + R + 'px)'; }); }
  layout(); window.addEventListener('resize', layout);

  var rot = 0, vel = 0, dragging = false, lastX = 0, moved = false, hold = false;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function paint() { ring.style.transform = 'translateZ(' + (-R) + 'px) rotateY(' + rot + 'deg)'; }
  function tick() {
    if (!dragging) {
      if (Math.abs(vel) > 0.02) { rot += vel; vel *= 0.95; }
      else if (!hold && !reduce) { rot -= 0.12; }
    }
    paint(); requestAnimationFrame(tick);
  }
  stage.addEventListener('pointerdown', function (e) { dragging = true; moved = false; lastX = e.clientX; vel = 0; stage.classList.add('cc-drag'); try { stage.setPointerCapture(e.pointerId); } catch (x) {} });
  stage.addEventListener('pointermove', function (e) { if (!dragging) return; var dx = e.clientX - lastX; if (Math.abs(dx) > 1) moved = true; lastX = e.clientX; rot += dx * 0.35; vel = dx * 0.35; });
  function up() { dragging = false; stage.classList.remove('cc-drag'); setTimeout(function () { moved = false; }, 60); }
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
  stage.addEventListener('mouseenter', function () { hold = true; }); stage.addEventListener('mouseleave', function () { hold = false; });
  tick();

  var ov = document.createElement('div'); ov.className = 'cc-ov';
  ov.innerHTML = '<button class="cc-x" aria-label="Close">&times;</button><img alt=""><div class="cc-ov-cap"></div><a target="_blank" rel="noopener" style="display:none">Open on Instagram</a>';
  document.body.appendChild(ov);
  var oImg = ov.querySelector('img'), oCap = ov.querySelector('.cc-ov-cap'), oA = ov.querySelector('a');
  function openBox(it) {
    oImg.src = it.img; oImg.alt = it.brand + ': ' + it.label; oCap.textContent = it.brand + ' \u00b7 ' + it.label;
    if (it.href) { oA.href = it.href; oA.style.display = 'inline-block'; } else { oA.style.display = 'none'; }
    ov.classList.add('cc-open');
  }
  function closeBox() { ov.classList.remove('cc-open'); }
  ov.addEventListener('click', function (e) { if (e.target === ov || e.target.classList.contains('cc-x')) closeBox(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeBox(); });
})();
