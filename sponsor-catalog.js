/* King Maker Society: sponsor work catalog (plain JS, no libraries).
   Used inside each sponsor profile. 4 or more items turn as a 3D ring (drag to spin).
   Fewer items show as a simple row. Tap any graphic to enlarge. */
(function () {
  'use strict';
  var S = 'assets/sponsors/slides/';
  var WORK = {
    bushido: [
      { img: S + 'gormley.jpg', label: 'Gormley Story', href: 'https://www.instagram.com/reel/DgYVPxUI4CD/' },
      { img: S + 'ryan-collab.jpg', label: 'Ryan\u2019s Collab', href: 'https://www.instagram.com/reel/DgDU3M6Px8c/' },
      { img: S + 'bushido-gear-spray.jpg', label: 'Gear Spray Video', href: 'https://www.instagram.com/reel/DgEATe1PJGh/' },
      { img: S + 'bushido-gear-spray-2.jpg', label: 'Gear Spray Video', href: 'https://www.instagram.com/reel/DgK8vwkOCxl/' },
      { img: S + 'bushido-campaign.jpg', label: 'New Campaign', href: '' }
    ],
    grilla: [
      { img: S + 'grilla-daniel-box.jpg', label: 'Sponsor Announcement', href: 'https://www.instagram.com/reel/Dd_59pYO4WX/' },
      { img: S + 'grilla-unboxing.jpg', label: 'Unboxing Video', href: 'https://www.instagram.com/reel/DehyUfwyyOw/' }
    ],
    fuel: [ { img: S + 'fuel.jpg', label: 'Official Partnership', href: '' } ],
    maxed: [ { img: S + 'maxed.jpg', label: '30 Days Free Access', href: '' } ]
  };

  var css = '' +
    '.cc-wrap{margin:16px 0 4px}' +
    '.cc-title{text-align:center;font-weight:900;letter-spacing:.18em;text-transform:uppercase;font-size:.95rem;color:#f2c44a;text-shadow:0 1px 3px rgba(0,0,0,.7);margin:0 0 4px}' +
    '.cc-note{text-align:center;font-size:.8rem;font-weight:800;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.7);margin:0 0 6px}' +
    '.cc-stage{height:230px;perspective:800px;overflow:hidden;touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none;display:flex;align-items:center;justify-content:center}' +
    '.cc-stage.cc-drag{cursor:grabbing}' +
    '.cc-ring{position:relative;width:0;height:0;transform-style:preserve-3d}' +
    '.cc-face{position:absolute;left:0;top:0;width:110px;height:156px;margin:-78px 0 0 -55px;border-radius:12px;overflow:hidden;border:1px solid rgba(242,196,74,.55);box-shadow:0 10px 24px -8px rgba(0,0,0,.9);background:#0b0a08;backface-visibility:hidden;-webkit-backface-visibility:hidden;cursor:pointer}' +
    '.cc-face img,.cc-tile img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;-webkit-user-drag:none}' +
    '.cc-cap{position:absolute;left:0;right:0;bottom:0;padding:18px 4px 5px;background:linear-gradient(transparent,rgba(0,0,0,.9));text-align:center;color:#fff;font-size:.56rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;pointer-events:none}' +
    '.cc-row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}' +
    '.cc-tile{position:relative;width:130px;height:184px;border-radius:12px;overflow:hidden;border:1px solid rgba(242,196,74,.55);box-shadow:0 10px 24px -8px rgba(0,0,0,.9);background:#0b0a08;cursor:pointer}' +
    '.cc-ov{position:fixed;inset:0;z-index:10060;background:rgba(0,0,0,.88);display:none;align-items:center;justify-content:center;padding:16px;flex-direction:column;gap:12px}' +
    '.cc-ov.cc-open{display:flex}' +
    '.cc-ov img{max-width:100%;max-height:72vh;border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.8)}' +
    '.cc-ov-cap{color:#fff;font-weight:800;letter-spacing:.06em;text-transform:uppercase;font-size:.9rem;text-align:center}' +
    '.cc-ov a{display:inline-block;padding:12px 22px;border-radius:12px;font-weight:900;text-decoration:none;color:#140e00!important;border:1px solid #b07d00;background:linear-gradient(180deg,#ffe766 0%,#ffcc1a 50%,#f2b300 100%);box-shadow:0 6px 16px rgba(0,0,0,.45)}' +
    '.cc-x{position:absolute;top:10px;right:14px;background:none;border:0;color:#f2c44a;font-size:36px;line-height:1;cursor:pointer;padding:6px 12px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var ov = document.createElement('div'); ov.className = 'cc-ov';
  ov.innerHTML = '<button class="cc-x" aria-label="Close">&times;</button><img alt=""><div class="cc-ov-cap"></div><a target="_blank" rel="noopener" style="display:none">Open on Instagram</a>';
  document.body.appendChild(ov);
  var oImg = ov.querySelector('img'), oCap = ov.querySelector('.cc-ov-cap'), oA = ov.querySelector('a');
  function openBox(brand, it) {
    oImg.src = it.img; oImg.alt = brand + ': ' + it.label; oCap.textContent = brand + ' \u00b7 ' + it.label;
    if (it.href) { oA.href = it.href; oA.style.display = 'inline-block'; } else { oA.style.display = 'none'; }
    ov.classList.add('cc-open');
  }
  function closeBox() { ov.classList.remove('cc-open'); }
  ov.addEventListener('click', function (e) { if (e.target === ov || e.target.classList.contains('cc-x')) closeBox(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeBox(); });

  function mount(container, key, brand) {
    var items = WORK[key]; container.innerHTML = '';
    if (!items || !items.length) return { destroy: function () {} };
    var wrap = document.createElement('div'); wrap.className = 'cc-wrap';
    var spin = items.length >= 4;
    wrap.innerHTML = '<h4 class="cc-title">Our Work Together</h4><p class="cc-note">' + (spin ? 'Drag to spin. ' : '') + 'Tap a graphic to enlarge.</p>';
    container.appendChild(wrap);
    var alive = true;
    if (!spin) {
      var row = document.createElement('div'); row.className = 'cc-row'; wrap.appendChild(row);
      items.forEach(function (it) {
        var t = document.createElement('div'); t.className = 'cc-tile';
        t.innerHTML = '<img alt="" loading="lazy"><div class="cc-cap"></div>';
        t.querySelector('img').src = it.img; t.querySelector('img').alt = brand + ': ' + it.label; t.querySelector('.cc-cap').textContent = it.label;
        t.addEventListener('click', function () { openBox(brand, it); }); row.appendChild(t);
      });
      return { destroy: function () {} };
    }
    var stage = document.createElement('div'); stage.className = 'cc-stage';
    var ring = document.createElement('div'); ring.className = 'cc-ring'; stage.appendChild(ring); wrap.appendChild(stage);
    var n = items.length, step = 360 / n, faces = [];
    var R = Math.round((110 + 22) / (2 * Math.tan(Math.PI / n)));
    var rot = 0, vel = 0, dragging = false, lastX = 0, moved = false, hold = false;
    items.forEach(function (it, i) {
      var f = document.createElement('div'); f.className = 'cc-face';
      f.innerHTML = '<img alt="" loading="lazy"><div class="cc-cap"></div>';
      f.querySelector('img').src = it.img; f.querySelector('img').alt = brand + ': ' + it.label; f.querySelector('.cc-cap').textContent = it.label;
      f.style.transform = 'rotateY(' + (i * step) + 'deg) translateZ(' + R + 'px)';
      f.addEventListener('click', function () { if (!moved) openBox(brand, it); });
      ring.appendChild(f); faces.push(f);
    });
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function paint() { ring.style.transform = 'translateZ(' + (-R) + 'px) rotateY(' + rot + 'deg)'; }
    function tick() {
      if (!alive) return;
      if (!dragging) { if (Math.abs(vel) > 0.02) { rot += vel; vel *= 0.95; } else if (!hold && !reduce) { rot -= 0.15; } }
      paint(); requestAnimationFrame(tick);
    }
    stage.addEventListener('pointerdown', function (e) { dragging = true; moved = false; lastX = e.clientX; vel = 0; stage.classList.add('cc-drag'); try { stage.setPointerCapture(e.pointerId); } catch (x) {} });
    stage.addEventListener('pointermove', function (e) { if (!dragging) return; var dx = e.clientX - lastX; if (Math.abs(dx) > 1) moved = true; lastX = e.clientX; rot += dx * 0.35; vel = dx * 0.35; });
    function up() { dragging = false; stage.classList.remove('cc-drag'); setTimeout(function () { moved = false; }, 60); }
    stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
    stage.addEventListener('mouseenter', function () { hold = true; }); stage.addEventListener('mouseleave', function () { hold = false; });
    tick();
    return { destroy: function () { alive = false; } };
  }
  window.KMSCatalog = { mount: mount };
})();
