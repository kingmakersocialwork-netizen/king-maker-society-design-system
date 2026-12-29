/* King Maker Society: moving sponsor campaign slider (plain JS, no libraries).
   Injects a slow endless strip right under the sponsor logo row on sponsors.html.
   Tapping a slide opens its Instagram link in a new tab. */
(function () {
  'use strict';
  var SLIDES = [
    { img: 'assets/sponsors/slides/fuel.jpg', brand: 'Fuel Your Fight Camp', label: 'Official Partnership', href: 'https://www.instagram.com/reel/De9-IQ-hgzp/', alt: 'Official partnership flyer for Fuel Your Fight Camp', pos: 'center' },
    { img: 'assets/sponsors/slides/bushido-campaign.jpg', brand: 'Bushido Fresh', label: 'New Campaign', href: 'https://www.instagram.com/bushido_fresh/', alt: 'Bushido Fresh new community campaign flyer', pos: 'center top' },
    { img: 'assets/sponsors/slides/gormley.jpg', brand: 'Bushido Fresh', label: 'Gormley Story', href: 'https://www.instagram.com/reel/DgYVPxUI4CD/', alt: 'Fighter sharing Bushido Fresh gear in an Instagram story', pos: 'center' },
    { img: 'assets/sponsors/slides/grilla-daniel-box.jpg', brand: "G'rilla Box", label: 'Sponsor Announcement', href: 'https://www.instagram.com/reel/Dd_59pYO4WX/', alt: "New sponsor alert for the G'rilla Box mouthguard case", pos: 'center' },
    { img: 'assets/sponsors/slides/grilla-unboxing.jpg', brand: "G'rilla Box", label: 'Unboxing Video', href: 'https://www.instagram.com/reel/DehyUfwyyOw/', alt: "Unboxing a G'rilla Box product box", pos: 'center' },
    { img: 'assets/sponsors/slides/ryan-collab.jpg', brand: 'Bushido Fresh', label: 'Ryan\u2019s Collab', href: 'https://www.instagram.com/reel/DgDU3M6Px8c/', alt: 'Ryan Bailey Bushido Fresh collab', pos: 'center' },
    { img: 'assets/sponsors/slides/bushido-gear-spray.jpg', brand: 'Bushido Fresh', label: 'Gear Spray Video', href: 'https://www.instagram.com/reel/DgEATe1PJGh/', alt: 'Fighter using Bushido Fresh gear spray on a boxing glove', pos: 'center' },
    { img: 'assets/sponsors/slides/maxed.jpg', brand: 'Maxed Martial Arts', label: '30 Days Free Access', href: 'https://www.instagram.com/maxed_martial_arts/', alt: 'Maxed Martial Arts 30 days free access flyer', pos: 'center' }
  ];

  var css = '' +
    '.ss-wrap{margin:2.2rem auto 0;max-width:1100px;position:relative}' +
    '.ss-title{text-align:center;font-family:var(--font-label,inherit);font-weight:700;letter-spacing:.2em;text-transform:uppercase;font-size:.85rem;color:var(--gold,#f2c44a);margin:0 0 1rem}' +
    '.ss-scroll{overflow:hidden;-webkit-mask:linear-gradient(90deg,transparent 0%,#000 8%,#000 92%,transparent 100%);mask:linear-gradient(90deg,transparent 0%,#000 8%,#000 92%,transparent 100%)}' +
    '.ss-track{display:flex;gap:18px;width:max-content;animation:ssScroll 48s linear infinite;padding:6px 0}' +
    '.ss-scroll:hover .ss-track,.ss-scroll.ss-hold .ss-track,.ss-scroll:focus-within .ss-track{animation-play-state:paused}' +
    '@keyframes ssScroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}' +
    '.ss-item{position:relative;flex:0 0 auto;width:210px;height:300px;border-radius:14px;overflow:hidden;border:1px solid rgba(242,196,74,.5);box-shadow:0 14px 34px -14px rgba(0,0,0,.9),0 0 0 1px rgba(0,0,0,.6);display:block;transition:transform .3s ease,filter .3s ease,box-shadow .3s ease;background:#0e0d09}' +
    '.ss-item:hover,.ss-item:focus-visible{transform:scale(1.05);filter:brightness(1.1);box-shadow:0 18px 40px -14px rgba(0,0,0,.95),0 0 28px -6px rgba(242,196,74,.6);outline:0}' +
    '.ss-item img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.ss-cap{position:absolute;left:0;right:0;bottom:0;padding:34px 10px 10px;background:linear-gradient(transparent,rgba(0,0,0,.88));text-align:center;color:#fff}' +
    '.ss-cap b{display:block;font-size:.78rem;letter-spacing:.08em;text-transform:uppercase;font-weight:800}' +
    '.ss-cap span{display:inline-block;margin-top:4px;padding:3px 10px;border-radius:99px;font-size:.62rem;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:#1a1200;background:linear-gradient(135deg,#7a5a12 0%,#c99a2e 14%,#f7e08a 30%,#fff6c9 42%,#e0b33f 56%,#a87a1c 74%,#f3d36b 90%,#8a6414 100%)}' +
    '.ss-note{text-align:center;font-size:.8rem;color:rgba(255,255,255,.75);margin:.8rem 0 0}' +
    '@media(min-width:700px){.ss-item{width:250px;height:350px}}' +
    '@media(prefers-reduced-motion:reduce){.ss-track{animation:none}.ss-scroll{overflow-x:auto;-webkit-mask:none;mask:none}.ss-dup{display:none}}';

  function build() {
    var row = document.querySelector('.sponsor-logo-row');
    if (!row || document.getElementById('sponsor-slider')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var wrap = document.createElement('div'); wrap.className = 'ss-wrap'; wrap.id = 'sponsor-slider';
    var html = '<p class="ss-title">Recent Sponsor Campaigns</p><div class="ss-scroll"><div class="ss-track">';
    for (var pass = 0; pass < 2; pass++) {
      for (var i = 0; i < SLIDES.length; i++) {
        var s = SLIDES[i];
        html += '<a class="ss-item' + (pass ? ' ss-dup' : '') + '" href="' + s.href + '" target="_blank" rel="noopener noreferrer" aria-label="' + s.brand + ': ' + s.label + '. Opens Instagram in a new tab."' + (pass ? ' aria-hidden="true" tabindex="-1"' : '') + '>' +
          '<img src="' + s.img + '" alt="' + (pass ? '' : s.alt) + '" loading="lazy" style="object-position:' + s.pos + '">' +
          '<div class="ss-cap"><b>' + s.brand + '</b><span>' + s.label + '</span></div></a>';
      }
    }
    html += '</div></div><p class="ss-note">Tap a graphic to open it on Instagram. Opens in a new tab.</p>';
    wrap.innerHTML = html;
    row.parentNode.insertBefore(wrap, row.nextSibling);
    var sc = wrap.querySelector('.ss-scroll'), t;
    function hold() { sc.classList.add('ss-hold'); clearTimeout(t); t = setTimeout(function () { sc.classList.remove('ss-hold'); }, 4000); }
    sc.addEventListener('touchstart', hold, { passive: true });
    sc.addEventListener('touchmove', hold, { passive: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
