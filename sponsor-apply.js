/* King Maker Society: Get Sponsored application (sponsorship waitlist).
   Opens from any element with data-sponsor-app. Answers stay in memory only and are sent once, on submit.
   Set ENDPOINT to the Apps Script web app URL for "KMS | Sponsorship Waitlist". */
(function () {
  'use strict';

  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbwpo7TjGdIGvvFKmG-uv5sA3MqaUL1D2lXzSV2CVJSr4KcZ94p_kJvgHFOJwqnuGArW/exec';
  var CALENDLY = 'https://calendly.com/jordanaliwork/1-1-call-w-jordan';

  var MEMBER = ['Paid Member', 'Free Community Member', 'Not Yet'];
  var PLATFORMS = ['TikTok', 'YouTube', 'Facebook', 'X', 'Other'];
  var FOLLOWERS = ['Under 1,000', '1,000-4,999', '5,000-9,999', '10,000-24,999', '25,000-49,999', '50,000-99,999', '100,000-499,999', '500,000-999,999', '1 Million+', 'No Current Audience'];
  var ARTS = ['MMA', 'Boxing', 'Muay Thai', 'Kickboxing', 'Brazilian Jiu-Jitsu', 'Wrestling', 'Karate', 'Taekwondo', 'Judo', 'Other'];
  var LEVELS = ['Recreational', 'Aspiring Competitor', 'Amateur', 'Professional', 'Coach / Instructor', 'Retired Competitor'];
  var INTERESTS = ['Paid Partnerships', 'Free Products', 'Affiliate Commissions', 'Long-Term Ambassadorships', 'Competition Sponsorships', 'UGC / Content Creation', 'Open to Everything'];
  var INDUSTRIES = ['Martial Arts Equipment', 'Apparel & Fashion', 'Supplements & Nutrition', 'Recovery & Wellness', 'Food & Beverages', 'Technology & Apps', 'Fitness Equipment', 'Lifestyle & Personal Care', 'Entertainment', 'Open to Everything'];
  var COUNTRIES = ['United States', 'Canada', 'United Kingdom', 'Ireland', 'Australia', 'New Zealand', 'Mexico', 'Brazil', 'Argentina', 'Colombia', 'Chile', 'Peru', 'Spain', 'Portugal', 'France', 'Germany', 'Italy', 'Netherlands', 'Belgium', 'Sweden', 'Norway', 'Denmark', 'Poland', 'Romania', 'Greece', 'Turkey', 'Russia', 'Ukraine', 'Georgia', 'Armenia', 'Kazakhstan', 'United Arab Emirates', 'Saudi Arabia', 'Israel', 'Egypt', 'Nigeria', 'South Africa', 'Kenya', 'India', 'Pakistan', 'Philippines', 'Thailand', 'Vietnam', 'Indonesia', 'Malaysia', 'Singapore', 'Japan', 'South Korea', 'China'];

  var state = { step: 0, direction: 1, a: {}, opened: 0, busy: false, done: false };
  var ov = null, shell = null, stage = null;

  /* ---------- styles ---------- */
  var css = '' +
    '.sa-ov{position:fixed;inset:0;z-index:10000;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(3,3,2,0);overflow:auto;-webkit-overflow-scrolling:touch;transition:background .4s cubic-bezier(.22,.61,.36,1)}' +
    '.sa-ov.open{display:flex}.sa-ov.show{background:rgba(3,3,2,.86)}' +
    '.sa-shell{position:relative;width:100%;max-width:640px;margin:auto;color:#f3efe6;border-radius:20px;padding:40px 40px 32px;background:linear-gradient(160deg,rgba(28,26,20,.97),rgba(10,10,8,.985));border:1px solid rgba(232,194,90,.28);box-shadow:0 30px 80px -20px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.07);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);opacity:0;transform:translate3d(0,18px,0);transition:opacity .4s cubic-bezier(.22,.61,.36,1),transform .4s cubic-bezier(.22,.61,.36,1);font-family:inherit}' +
    '.sa-ov.show .sa-shell{opacity:1;transform:none}' +
    '.sa-crown{display:block;width:150px;max-width:60%;height:auto;margin:0 auto 14px;object-fit:contain;opacity:0;transform:scale(.9);transition:opacity .45s .12s,transform .45s .12s}' +
    '.sa-ov.show .sa-crown{opacity:1;transform:none}' +
    '.sa-x{position:absolute;top:12px;right:14px;width:44px;height:44px;background:none;border:0;color:#f3efe6;font-size:30px;line-height:1;cursor:pointer;border-radius:50%;opacity:.8}' +
    '.sa-x:hover{opacity:1}' +
    '.sa-h{margin:0;text-align:center;font-size:clamp(1.9rem,6vw,2.6rem);letter-spacing:.14em;text-transform:uppercase;font-weight:800;background:linear-gradient(180deg,#fff,#c9ccd1 55%,#8e939b);-webkit-background-clip:text;background-clip:text;color:transparent;line-height:1.1}' +
    '.sa-sub{margin:10px 0 0;text-align:center;color:#e8c25a;letter-spacing:.08em;text-transform:uppercase;font-size:.85rem;font-weight:700}' +
    '.sa-p{margin:16px auto 0;max-width:46ch;text-align:center;color:#fff;line-height:1.6;font-size:1.05rem;font-weight:700}' +
    '.sa-ben{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:26px 0 8px}' +
    '.sa-ben div{display:flex;align-items:center;gap:12px;border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:12px 14px;font-size:.95rem;font-weight:700;color:#fff;background:rgba(255,255,255,.05)}' +
    '.sa-ben div:last-child{grid-column:1/-1}' +
    '.sa-ben svg{flex:none;width:22px;height:22px;stroke:#e8c25a;fill:none;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}' +
    '.sa-fine{margin:12px 0 0;text-align:center;color:#fff;font-weight:700;font-size:.9rem;line-height:1.6}' +
    '.sa-btn{position:relative;display:block;width:100%;box-sizing:border-box;margin-top:22px;padding:16px 18px;border:1px solid #e8c25a;border-radius:12px;cursor:pointer;text-align:center;text-decoration:none;font:inherit;font-weight:800;letter-spacing:.14em;text-transform:uppercase;font-size:.95rem;color:#1a1200;background:linear-gradient(135deg,#7a5a12 0%,#c99a2e 14%,#f7e08a 30%,#fff6c9 42%,#e0b33f 56%,#a87a1c 74%,#f3d36b 90%,#8a6414 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 -2px 0 rgba(90,60,5,.35),0 10px 24px -12px rgba(232,194,90,.5);overflow:hidden;transition:transform .15s,filter .2s,box-shadow .2s;-webkit-tap-highlight-color:transparent}' +
    '.sa-btn:hover{filter:brightness(1.07)}.sa-btn:active{transform:scale(.98)}' +
    '.sa-btn[disabled]{opacity:.55;cursor:not-allowed;filter:none}' +
    '.sa-btn.sa-ghost{background:transparent;color:#f3efe6;border-color:rgba(255,255,255,.3);box-shadow:none}' +
    '.sa-row{display:flex;gap:12px;margin-top:22px}.sa-row .sa-btn{margin-top:0}.sa-row .sa-ghost{flex:0 0 34%}' +
    '.sa-top{margin:0 0 22px}' +
    '.sa-count{display:flex;justify-content:space-between;align-items:center;font-size:.8rem;letter-spacing:.2em;color:#c9c4b6;margin-bottom:8px}' +
    '.sa-count b{color:#e8c25a;font-weight:700}' +
    '.sa-track{height:3px;background:rgba(255,255,255,.12);border-radius:3px;overflow:hidden}' +
    '.sa-fill{height:100%;width:100%;transform-origin:left center;transform:scaleX(.33);background:linear-gradient(90deg,#a87a1c,#f7e08a,#e0b33f);transition:transform .4s cubic-bezier(.22,.61,.36,1);will-change:transform}' +
    '.sa-stage{position:relative}' +
    '.sa-panel{transition:transform .3s cubic-bezier(.22,.61,.36,1),opacity .3s cubic-bezier(.22,.61,.36,1);will-change:transform,opacity}' +
    '.sa-panel.pre{opacity:0}.sa-panel.out{opacity:0}' +
    '.sa-stephead{text-align:center;margin:0 0 22px}' +
    '.sa-stephead h3{margin:0;font-size:1.35rem;letter-spacing:.12em;text-transform:uppercase;color:#f3efe6}' +
    '.sa-stephead p{margin:6px 0 0;color:#e8c25a;font-size:.9rem;letter-spacing:.05em}' +
    '.sa-q{margin:0 0 22px;border:0;padding:0;min-width:0}' +
    '.sa-q>legend,.sa-q>label.sa-lab{display:block;padding:0;margin:0 0 9px;font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;color:#e9e4d6;font-weight:700}' +
    '.sa-q small{display:block;margin:-4px 0 9px;color:#bdb8aa;font-size:.82rem}' +
    '.sa-in{position:relative}' +
    '.sa-in input,.sa-in select{width:100%;box-sizing:border-box;background:rgba(255,255,255,.04);color:#f3efe6;border:1px solid rgba(255,255,255,.22);border-radius:10px;padding:14px 14px;font:inherit;font-size:1rem;outline:0;transition:border-color .2s,box-shadow .2s,background .2s;-webkit-appearance:none;appearance:none}' +
    '.sa-in input:focus,.sa-in select:focus{border-color:#e8c25a;box-shadow:0 0 0 3px rgba(232,194,90,.18);background:rgba(255,255,255,.06)}' +
    '.sa-in input::placeholder{color:#8f8a7c}' +
    '.sa-in.pre input{padding-left:36px}.sa-in .at{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:#e8c25a;font-weight:700;pointer-events:none}' +
    '.sa-loc{display:grid;grid-template-columns:1fr 1fr;gap:10px}.sa-loc .full{grid-column:1/-1}' +
    '.sa-cards{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}' +
    '.sa-cards.one{grid-template-columns:1fr}.sa-cards.three{grid-template-columns:repeat(3,1fr)}' +
    '.sa-card{position:relative;display:flex;align-items:center;gap:10px;min-height:52px;padding:12px 14px;text-align:left;font:inherit;font-size:.95rem;color:#eee9dc;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.16);border-radius:12px;cursor:pointer;transition:border-color .18s,background-color .18s,box-shadow .18s,color .18s;-webkit-tap-highlight-color:transparent}' +
    '.sa-card:hover{border-color:rgba(232,194,90,.5)}' +
    '.sa-card .dot{flex:none;width:18px;height:18px;border-radius:50%;border:1.5px solid rgba(255,255,255,.4);display:grid;place-items:center;transition:border-color .18s,background-color .18s}' +
    '.sa-card.multi .dot{border-radius:5px}' +
    '.sa-card .dot svg{width:11px;height:11px;stroke:#1a1200;fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:20;stroke-dashoffset:20;transition:stroke-dashoffset .2s ease-out}' +
    '.sa-card[aria-checked=true]{border-color:#e8c25a;background:rgba(232,194,90,.1);color:#fff;box-shadow:0 0 0 1px rgba(232,194,90,.55) inset,0 0 18px -6px rgba(232,194,90,.5)}' +
    '.sa-card[aria-checked=true] .dot{background:#e8c25a;border-color:#e8c25a}.sa-card[aria-checked=true] .dot svg{stroke-dashoffset:0}' +
    '.sa-toggle{display:inline-flex;margin-top:10px;background:none;border:0;padding:6px 0;color:#e8c25a;font:inherit;font-size:.9rem;cursor:pointer;text-decoration:underline;text-underline-offset:3px}' +
    '.sa-reveal{overflow:hidden;max-height:0;opacity:0;transition:max-height .3s ease,opacity .25s ease,margin .3s ease}.sa-reveal.on{max-height:420px;opacity:1;margin-top:12px}' +
    '.sa-chk{display:flex;gap:12px;align-items:flex-start;padding:14px;margin:0 0 10px;border:1px solid rgba(255,255,255,.14);border-radius:12px;cursor:pointer;font-size:.9rem;line-height:1.55;color:#d9d5ca;background:rgba(255,255,255,.03);transition:border-color .2s}' +
    '.sa-chk:hover{border-color:rgba(232,194,90,.45)}' +
    '.sa-chk input{position:absolute;opacity:0;width:1px;height:1px}' +
    '.sa-box{flex:none;width:22px;height:22px;margin-top:1px;border:1.5px solid rgba(255,255,255,.45);border-radius:6px;display:grid;place-items:center;transition:background-color .2s,border-color .2s}' +
    '.sa-box svg{width:14px;height:14px;stroke:#1a1200;fill:none;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:24;stroke-dashoffset:24;transition:stroke-dashoffset .22s ease-out}' +
    '.sa-chk input:checked+.sa-box{background:#e8c25a;border-color:#e8c25a}.sa-chk input:checked+.sa-box svg{stroke-dashoffset:0}' +
    '.sa-chk input:focus-visible+.sa-box,.sa-card:focus-visible,.sa-btn:focus-visible,.sa-x:focus-visible,.sa-toggle:focus-visible{outline:2px solid #fff;outline-offset:2px}' +
    '.sa-chk a{color:#e8c25a;text-decoration:underline}' +
    '.sa-err{min-height:1.3em;margin:10px 0 0;color:#ff9a8a;font-size:.9rem;text-align:center}' +
    '.sa-load{display:flex;flex-direction:column;align-items:center;gap:18px;padding:70px 0}' +
    '.sa-ring{width:54px;height:54px;border-radius:50%;border:3px solid rgba(255,255,255,.12);border-top-color:#f7e08a;border-right-color:#c99a2e;animation:sa-spin .9s linear infinite}' +
    '@keyframes sa-spin{to{transform:rotate(360deg)}}' +
    '.sa-win{text-align:center;padding:6px 0 4px}' +
    '.sa-winwrap{position:relative;display:inline-block;width:92px;height:92px;margin:0 auto 6px;overflow:hidden;opacity:0;transform:scale(.92);animation:sa-in .5s .15s forwards}' +
    '.sa-winwrap img{width:100%;height:100%;object-fit:contain;display:block}' +
    '.sa-winwrap:after{content:"";position:absolute;top:0;left:-70%;width:45%;height:100%;background:linear-gradient(110deg,transparent,rgba(255,255,255,.7),transparent);transform:skewX(-18deg);animation:sa-sweep .9s .5s ease-in-out forwards}' +
    '@keyframes sa-sweep{to{left:130%}}@keyframes sa-in{to{opacity:1;transform:none}}' +
    '.sa-tick{display:block;margin:0 auto;width:46px;height:46px}.sa-tick circle{fill:none;stroke:#e8c25a;stroke-width:2;stroke-dasharray:140;stroke-dashoffset:140;animation:sa-draw .55s .55s ease-out forwards}' +
    '.sa-tick path{fill:none;stroke:#f7e08a;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:40;stroke-dashoffset:40;animation:sa-draw .4s 0.95s ease-out forwards}' +
    '@keyframes sa-draw{to{stroke-dashoffset:0}}' +
    '.sa-fade{opacity:0;transform:translate3d(0,8px,0);animation:sa-in .5s 1.1s forwards}' +
    '.sa-id{display:inline-block;margin-top:14px;padding:8px 16px;border:1px solid rgba(232,194,90,.4);border-radius:99px;color:#e8c25a;font-size:.85rem;letter-spacing:.12em}' +
    '@media (max-width:640px){.sa-ov{padding:0;align-items:flex-start}.sa-shell{max-width:none;min-height:100%;border-radius:0;border:0;padding:26px 18px 28px;margin:0;background:#0a0a08}.sa-btn{letter-spacing:.08em;font-size:.9rem;padding-left:10px;padding-right:10px}.sa-row .sa-ghost{flex-basis:30%}.sa-ben{grid-template-columns:1fr}.sa-cards.three{grid-template-columns:1fr}.sa-loc{grid-template-columns:1fr}}' +
    '@media (prefers-reduced-motion:reduce){.sa-ov,.sa-shell,.sa-crown,.sa-panel,.sa-fill,.sa-card,.sa-box svg,.sa-reveal,.sa-btn{transition:none!important}.sa-winwrap,.sa-fade{animation:none!important;opacity:1;transform:none}.sa-winwrap:after{display:none}.sa-tick circle,.sa-tick path{animation:none!important;stroke-dashoffset:0}.sa-ring{animation-duration:2s}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- helpers ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var CHECK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg>';
  function icon(p) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>'; }
  var ICONS = {
    paid: icon('<circle cx="12" cy="12" r="9"/><path d="M14.5 9.2c-.5-.8-1.4-1.2-2.5-1.2-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1.1 0-2-.4-2.5-1.2M12 6.5V8M12 16v1.5"/>'),
    gift: icon('<rect x="3" y="9" width="18" height="12" rx="1.5"/><path d="M12 9v12M3 13h18M12 9c-2-4-6-3-5 0 .5 1.3 3 1 5 0zm0 0c2-4 6-3 5 0-.5 1.3-3 1-5 0z"/>'),
    link: icon('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
    trophy: icon('<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a3 3 0 0 0 4 3M16 6h4v1a3 3 0 0 1-4 3M12 13v4M8 20h8M9.5 17h5"/>'),
    cam: icon('<rect x="3" y="7" width="13" height="10" rx="2"/><path d="M16 11l5-3v8l-5-3z"/>')
  };

  function card(group, val, multi, checked) {
    return '<button type="button" class="sa-card' + (multi ? ' multi' : '') + '" role="' + (multi ? 'checkbox' : 'radio') + '" aria-checked="' + (checked ? 'true' : 'false') + '" data-g="' + group + '" data-v="' + esc(val) + '"><span class="dot">' + CHECK + '</span><span>' + esc(val) + '</span></button>';
  }
  function cards(group, list, multi, cls) {
    var h = '<div class="sa-cards ' + (cls || '') + '" role="' + (multi ? 'group' : 'radiogroup') + '">';
    for (var i = 0; i < list.length; i++) {
      var sel = multi ? (state.a[group] || []).indexOf(list[i]) > -1 : state.a[group] === list[i];
      h += card(group, list[i], multi, sel);
    }
    return h + '</div>';
  }
  function chk(id, html, checked, req) {
    return '<label class="sa-chk"><input type="checkbox" id="' + id + '"' + (checked ? ' checked' : '') + (req ? ' aria-required="true"' : '') + '><span class="sa-box">' + CHECK + '</span><span>' + html + '</span></label>';
  }

  /* ---------- screens ---------- */
  function landing() {
    return '<h2 class="sa-h" id="sa-title">Get Sponsored</h2><p class="sa-sub">Your talent deserves recognition.</p>' +
      '<p class="sa-p">Join the King Maker Society sponsorship waitlist and get considered for upcoming brand partnerships, paid campaigns and exclusive opportunities.</p>' +
      '<div class="sa-ben"><div>' + ICONS.paid + 'Paid Partnerships</div><div>' + ICONS.gift + 'Complimentary Products</div><div>' + ICONS.link + 'Affiliate Opportunities</div><div>' + ICONS.trophy + 'Competition Sponsorships</div><div>' + ICONS.cam + 'Content Creation Opportunities</div></div>' +
      '<button type="button" class="sa-btn" data-act="start">Apply Now &rarr;</button>' +
      '<p class="sa-fine">Free to apply &bull; Open to all martial artists<br>Membership is not required. Sponsorship is not guaranteed.</p>';
  }
  function step1() {
    var a = state.a;
    return '<div class="sa-stephead"><h3>Your Identity</h3><p>Let\u2019s get to know you.</p></div>' +
      '<div class="sa-q"><label class="sa-lab" for="sa-name">Full name</label><div class="sa-in"><input id="sa-name" autocomplete="name" maxlength="80" value="' + esc(a.name || '') + '"></div></div>' +
      '<div class="sa-q"><label class="sa-lab" for="sa-email">Email address</label><div class="sa-in"><input id="sa-email" type="email" inputmode="email" autocomplete="email" maxlength="120" value="' + esc(a.email || '') + '"></div></div>' +
      '<div class="sa-q"><span class="sa-lab" style="display:block;margin:0 0 9px;font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;color:#e9e4d6;font-weight:700">Location</span><div class="sa-loc">' +
      '<div class="sa-in"><input id="sa-city" placeholder="City" autocomplete="address-level2" maxlength="60" aria-label="City" value="' + esc(a.city || '') + '"></div>' +
      '<div class="sa-in"><input id="sa-region" placeholder="State / Region" autocomplete="address-level1" maxlength="60" aria-label="State or region" value="' + esc(a.region || '') + '"></div>' +
      '<div class="sa-in full"><input id="sa-country" list="sa-countries" placeholder="Country" autocomplete="country-name" maxlength="60" aria-label="Country" value="' + esc(a.country || '') + '"><datalist id="sa-countries">' + COUNTRIES.map(function (c) { return '<option value="' + esc(c) + '">'; }).join('') + '</datalist></div></div></div>' +
      '<fieldset class="sa-q"><legend>Are you a King Maker Society member?</legend>' + cards('member', MEMBER, false, 'one') + '</fieldset>';
  }
  function step2() {
    var a = state.a, other = a.noIG;
    return '<div class="sa-stephead"><h3>Your Presence</h3><p>Show us what you\u2019re building.</p></div>' +
      '<div class="sa-q"><label class="sa-lab" for="sa-user" id="sa-userlab">' + (other ? 'Social media username or link' : 'Instagram username') + '</label><div class="sa-in' + (other ? '' : ' pre') + '" id="sa-userwrap">' + (other ? '' : '<span class="at">@</span>') + '<input id="sa-user" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="120" value="' + esc(a.username || '') + '"></div>' +
      '<button type="button" class="sa-toggle" data-act="noig" aria-expanded="' + (other ? 'true' : 'false') + '">' + (other ? 'Use Instagram instead' : 'I don\u2019t use Instagram') + '</button>' +
      '<div class="sa-reveal' + (other ? ' on' : '') + '" id="sa-platwrap"><fieldset class="sa-q" style="margin:0"><legend>Your main platform</legend>' + cards('platform', PLATFORMS, false, 'three') + '</fieldset></div></div>' +
      '<fieldset class="sa-q"><legend>Follower count</legend><small>On your main social media platform.</small>' + cards('followers', FOLLOWERS, false) + '</fieldset>' +
      '<fieldset class="sa-q"><legend>Primary martial art</legend>' + cards('art', ARTS, false) + '<div class="sa-reveal' + (a.art === 'Other' ? ' on' : '') + '" id="sa-artother"><div class="sa-in"><input id="sa-artotherin" placeholder="Which martial art?" maxlength="40" aria-label="Which martial art" value="' + esc(a.art_other || '') + '"></div></div></fieldset>' +
      '<fieldset class="sa-q"><legend>Athletic level</legend>' + cards('level', LEVELS, false) + '</fieldset>';
  }
  function step3() {
    var a = state.a;
    return '<div class="sa-stephead"><h3>Your Opportunities</h3><p>What opportunities interest you?</p></div>' +
      '<fieldset class="sa-q"><legend>Sponsorship interests</legend><small>Choose all that apply.</small>' + cards('interests', INTERESTS, true) + '</fieldset>' +
      '<fieldset class="sa-q"><legend>Preferred brand industries</legend><small>Choose all that apply.</small>' + cards('industries', INDUSTRIES, true) + '</fieldset>' +
      '<fieldset class="sa-q"><legend>Would you like a complimentary personal brand evaluation?</legend><small>Optional. It does not affect your eligibility for sponsorship.</small>' + cards('eval', ['Yes, I\u2019m Interested', 'No, Thank You'], false, 'one') + '</fieldset>' +
      chk('sa-consent', 'I consent to the collection and use of my information.<br><span style="color:#bdb8aa">I authorize King Maker Society LLC to collect, store and review the information provided in this application for sponsorship evaluation, brand matching and communication regarding current and future sponsorship opportunities. I acknowledge that I have read the <a href="#" data-modal="privacy-modal">Privacy Policy</a> and understand that submitting an application does not guarantee sponsorship.</span>', a.consent, true) +
      chk('sa-age', 'I am 18 years of age or older.', a.age18, true) +
      chk('sa-mkt', 'I would also like to receive updates about King Maker Society memberships, exclusive opportunities, events and services.', a.marketing, false);
  }

  /* ---------- rendering ---------- */
  function chrome(inner, showBar) {
    var n = state.step;
    return '<button type="button" class="sa-x" data-act="close" aria-label="Close">&times;</button>' +
      '<img class="sa-crown" src="assets/logo.png?v=4" alt="King Maker Society crown">' +
      (showBar ? '<div class="sa-top"><div class="sa-count"><span>STEP</span><b id="sa-num">0' + n + ' / 03</b></div><div class="sa-track"><div class="sa-fill" id="sa-fill" style="transform:scaleX(' + (n / 3) + ')"></div></div></div>' : '') +
      '<div class="sa-stage" id="sa-stage" aria-live="polite">' + inner + '</div>';
  }
  function navHTML(n) {
    return '<p class="sa-err" id="sa-err" role="alert"></p><div class="sa-row">' + (n > 1 ? '<button type="button" class="sa-btn sa-ghost" data-act="back">&larr; Back</button>' : '') +
      '<button type="button" class="sa-btn" data-act="' + (n === 3 ? 'submit' : 'next') + '" id="sa-go">' + (n === 3 ? 'Join The Waitlist &rarr;' : 'Continue &rarr;') + '</button></div>';
  }
  function show(html, opts) {
    opts = opts || {};
    var prev = stage && stage.firstElementChild;
    var dir = state.direction;
    function mount() {
      stage.innerHTML = '<div class="sa-panel pre" id="sa-panel" style="transform:translate3d(' + (dir * 26) + 'px,0,0)">' + html + '</div>';
      var p = document.getElementById('sa-panel');
      void p.offsetWidth;
      p.className = 'sa-panel'; p.style.transform = '';
      if (ov && ov.scrollTo) ov.scrollTo(0, 0);
      var f = p.querySelector('input,.sa-card,button[data-act]');
      if (f && !opts.noFocus) { try { f.focus({ preventScroll: true }); } catch (e) {} }
    }
    if (prev && !opts.instant) {
      prev.className = 'sa-panel out'; prev.style.transform = 'translate3d(' + (-dir * 26) + 'px,0,0)';
      setTimeout(mount, 240);
    } else mount();
  }
  function renderStep(n) {
    state.step = n;
    shell.innerHTML = chrome('', n > 0 && n < 4);
    stage = document.getElementById('sa-stage');
    var inner = n === 0 ? landing() : (n === 1 ? step1() : n === 2 ? step2() : step3()) + navHTML(n);
    show(inner, { instant: true });
  }
  function goStep(n) {
    var from = state.step;
    state.direction = n > from ? 1 : -1;
    state.step = n;
    var html = n === 1 ? step1() + navHTML(1) : n === 2 ? step2() + navHTML(2) : step3() + navHTML(3);
    var num = document.getElementById('sa-num'), fill = document.getElementById('sa-fill');
    if (!fill) {
      shell.innerHTML = chrome('', true); stage = document.getElementById('sa-stage');
      fill = document.getElementById('sa-fill'); num = document.getElementById('sa-num');
      fill.style.transform = 'scaleX(' + (from / 3) + ')'; void fill.offsetWidth;
      show(html, { instant: true });
    } else show(html);
    fill.style.transform = 'scaleX(' + (n / 3) + ')';
    if (num) num.textContent = '0' + n + ' / 03';
  }

  /* ---------- reading + validating answers ---------- */
  function v(id) { var e = document.getElementById(id); return e ? e.value.replace(/\s+/g, ' ').trim() : ''; }
  function save(n) {
    var a = state.a;
    if (n === 1) { a.name = v('sa-name'); a.email = v('sa-email'); a.city = v('sa-city'); a.region = v('sa-region'); a.country = v('sa-country'); }
    if (n === 2) { a.username = v('sa-user'); a.art_other = v('sa-artotherin'); }
    if (n === 3) { a.consent = document.getElementById('sa-consent').checked; a.age18 = document.getElementById('sa-age').checked; a.marketing = document.getElementById('sa-mkt').checked; }
  }
  function problem(n) {
    var a = state.a;
    if (n === 1) {
      if (a.name.length < 2) return ['Please enter your full name.', 'sa-name'];
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(a.email)) return ['Please enter a valid email address.', 'sa-email'];
      if (!a.city) return ['Please enter your city.', 'sa-city'];
      if (!a.country) return ['Please enter your country.', 'sa-country'];
      if (!a.member) return ['Please choose one option for membership.'];
    }
    if (n === 2) {
      var u = a.username.replace(/^@+/, '');
      if (u.length < 2) return ['Please enter your ' + (a.noIG ? 'username or link.' : 'Instagram username.'), 'sa-user'];
      if (a.noIG && !a.platform) return ['Please choose your main platform.'];
      if (!a.noIG && !/^[A-Za-z0-9._-]{1,40}$/.test(u.replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/[\/?#].*$/, ''))) return ['Usernames can only use letters, numbers, periods, underscores and dashes.', 'sa-user'];
      if (!a.followers) return ['Please choose your follower count.'];
      if (!a.art) return ['Please choose your primary martial art.'];
      if (a.art === 'Other' && a.art_other.length < 2) return ['Please tell us which martial art.', 'sa-artotherin'];
      if (!a.level) return ['Please choose your athletic level.'];
    }
    if (n === 3) {
      if (!(a.interests && a.interests.length)) return ['Please choose at least one sponsorship interest.'];
      if (!(a.industries && a.industries.length)) return ['Please choose at least one brand industry.'];
      if (!a.consent) return ['Please tick the consent box to continue.', 'sa-consent'];
      if (!a.age18) return ['You must be 18 or older to apply.', 'sa-age'];
    }
    return null;
  }
  function showErr(msg, focusId) {
    var e = document.getElementById('sa-err'); if (e) e.textContent = msg;
    if (focusId) { var f = document.getElementById(focusId); if (f) { try { f.focus(); } catch (x) {} } }
  }

  /* ---------- submit ---------- */
  function payload() {
    var a = state.a, u = a.username.replace(/^@+/, ''), ref = /[?&]ref=([a-z0-9_-]+)/i.exec(location.search);
    return {
      name: a.name, email: a.email, city: a.city, region: a.region, country: a.country, member: a.member,
      platform: a.noIG ? a.platform : 'Instagram', username: u, followers: a.followers, art: a.art, art_other: a.art_other || '',
      level: a.level, interests: a.interests, industries: a.industries, eval: a.eval === 'Yes, I\u2019m Interested' ? 'Yes' : 'No',
      consent: a.consent === true, age18: a.age18 === true, marketing: a.marketing === true,
      source: 'sponsors.html' + (ref ? '?ref=' + ref[1] : ''),
      elapsed_ms: Date.now() - state.opened, company: ''
    };
  }
  function submit() {
    if (state.busy) return;
    save(3);
    var p = problem(3); if (p) { showErr(p[0], p[1]); return; }
    if (!ENDPOINT) { showErr('Applications are not open yet. Please check back soon.'); return; }
    state.busy = true;
    var go = document.getElementById('sa-go'); if (go) go.disabled = true;
    stage.innerHTML = '<div class="sa-load" role="status"><div class="sa-ring"></div><div style="letter-spacing:.14em;text-transform:uppercase;font-size:.85rem;color:#d9d5ca">Submitting</div></div>';
    var ctl = window.AbortController ? new AbortController() : null, to = setTimeout(function () { if (ctl) ctl.abort(); }, 25000);
    fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload()), signal: ctl ? ctl.signal : undefined, redirect: 'follow' })
      .then(function (r) { return r.json(); })
      .then(function (j) { clearTimeout(to); state.busy = false; result(j); })
      .catch(function () { clearTimeout(to); state.busy = false; retry('We could not reach the server. Your answers are saved here, please try again.'); });
  }
  function retry(msg) {
    state.step = 3;
    stage.innerHTML = '<div class="sa-panel" id="sa-panel">' + step3() + navHTML(3) + '</div>';
    showErr(msg);
  }
  function result(j) {
    if (j && j.ok === true && j.id) return success(j.id);
    var code = j && j.code;
    if (code === 'duplicate') { retry('It looks like an application with these details is already on file. Our team will reach out when an opportunity matches. No need to apply again.'); return; }
    if (code === 'rate') { retry('Too many attempts. Please wait a few minutes and try again.'); return; }
    if (code === 'invalid') {
      var map = { name: 1, email: 1, location: 1, member: 1, username: 2, platform: 2, followers: 2, art: 2, art_other: 2, level: 2, interests: 3, industries: 3, consent: 3 };
      var s = map[j.field] || 3;
      if (s !== 3) { state.step = 3; goStep(s); setTimeout(function () { showErr('Please check this information and continue.'); }, 400); return; }
      retry('Please check your answers and try again.'); return;
    }
    retry('Something went wrong and your application was not saved. Your answers are still here, please try again.');
  }
  function success(id) {
    state.done = true;
    var first = esc((state.a.name || '').split(' ')[0].toUpperCase());
    var wantsCall = state.a.eval === 'Yes, I\u2019m Interested';
    var book = CALENDLY + '?name=' + encodeURIComponent(state.a.name) + '&email=' + encodeURIComponent(state.a.email);
    shell.innerHTML = '<button type="button" class="sa-x" data-act="close" aria-label="Close">&times;</button><div class="sa-win" role="status">' +
      '<div class="sa-winwrap"><img src="assets/logo.png?v=4" alt="King Maker Society crown"></div>' +
      '<svg class="sa-tick" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22"/><path d="M14 25l7 7 13-15"/></svg>' +
      '<div class="sa-fade"><h2 class="sa-h" style="margin-top:18px">Welcome, ' + first + '.</h2><p class="sa-sub">You\u2019re officially on the waitlist.</p>' +
      '<p class="sa-p">Your fighter profile has been received. Our team will contact you when a sponsorship opportunity aligns with your profile.</p>' +
      '<div class="sa-id">Application ID: ' + esc(id) + '</div>' +
      '<a class="sa-btn" href="index.html">Explore The Society &rarr;</a>' +
      (wantsCall ? '<a class="sa-btn sa-ghost" href="' + esc(book) + '" target="_blank" rel="noopener">Book Your Free 1-1 Call &rarr;</a>' : '') + '</div></div>';
    state.a = {};
  }

  /* ---------- events ---------- */
  function open() {
    if (!ov) {
      ov = document.createElement('div');
      ov.className = 'kms-ov sa-ov';
      ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-labelledby', 'sa-title');
      shell = document.createElement('div'); shell.className = 'sa-shell';
      ov.appendChild(shell); document.body.appendChild(ov);
      ov.addEventListener('click', onClick);
      ov.addEventListener('input', function (e) { if (e.target.id === 'sa-artotherin') state.a.art_other = e.target.value; });
      ov.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'checkbox' && state.step > 0 && state.step < 3) { e.preventDefault(); next(); } });
    }
    if (state.done) { state.done = false; state.step = 0; }
    if (!state.opened || state.step === 0) state.opened = Date.now();
    renderStep(state.step || 0);
    ov.classList.add('open'); document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () { requestAnimationFrame(function () { ov.classList.add('show'); }); });
  }
  function close() {
    if (!ov) return;
    if (state.step > 0 && state.step < 4 && !state.done) { try { save(state.step); } catch (e) {} }
    ov.classList.remove('show'); ov.classList.remove('open'); document.body.style.overflow = '';
  }
  function next() {
    save(state.step);
    var p = problem(state.step); if (p) { showErr(p[0], p[1]); return; }
    goStep(state.step + 1);
  }
  function back() { save(state.step); goStep(state.step - 1); }
  function onClick(e) {
    var t = e.target.closest ? e.target.closest('[data-act],.sa-card') : null;
    if (!t) return;
    if (t.classList.contains('sa-card')) {
      var g = t.getAttribute('data-g'), val = t.getAttribute('data-v'), multi = t.classList.contains('multi');
      if (multi) {
        var arr = state.a[g] || (state.a[g] = []), i = arr.indexOf(val);
        if (i > -1) arr.splice(i, 1); else {
          if (val === 'Open to Everything') { arr.length = 0; }
          else { var j = arr.indexOf('Open to Everything'); if (j > -1) arr.splice(j, 1); }
          arr.push(val);
        }
        var sibs = t.parentNode.querySelectorAll('.sa-card');
        for (var k = 0; k < sibs.length; k++) sibs[k].setAttribute('aria-checked', arr.indexOf(sibs[k].getAttribute('data-v')) > -1 ? 'true' : 'false');
      } else {
        state.a[g] = val;
        var s2 = t.parentNode.querySelectorAll('.sa-card');
        for (var m = 0; m < s2.length; m++) s2[m].setAttribute('aria-checked', s2[m] === t ? 'true' : 'false');
        if (g === 'art') { var r = document.getElementById('sa-artother'); if (r) r.classList.toggle('on', val === 'Other'); }
      }
      var er = document.getElementById('sa-err'); if (er) er.textContent = '';
      return;
    }
    var act = t.getAttribute('data-act');
    if (act === 'close') return close();
    if (act === 'start') return goStep(1);
    if (act === 'next') return next();
    if (act === 'back') return back();
    if (act === 'submit') return submit();
    if (act === 'noig') {
      state.a.noIG = !state.a.noIG; state.a.username = v('sa-user');
      var lab = document.getElementById('sa-userlab'), w = document.getElementById('sa-userwrap'), pw = document.getElementById('sa-platwrap');
      lab.textContent = state.a.noIG ? 'Social media username or link' : 'Instagram username';
      w.className = 'sa-in' + (state.a.noIG ? '' : ' pre');
      var at = w.querySelector('.at'); if (state.a.noIG && at) at.remove(); else if (!state.a.noIG && !at) { var sp = document.createElement('span'); sp.className = 'at'; sp.textContent = '@'; w.insertBefore(sp, w.firstChild); }
      pw.classList.toggle('on', state.a.noIG);
      t.textContent = state.a.noIG ? 'Use Instagram instead' : 'I don\u2019t use Instagram';
      t.setAttribute('aria-expanded', state.a.noIG ? 'true' : 'false');
    }
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-sponsor-app]') : null;
    if (!t) return;
    e.preventDefault(); e.stopPropagation();
    open();
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov && ov.classList.contains('open')) close(); });
  window.KMSSponsorApp = { open: open };
})();
