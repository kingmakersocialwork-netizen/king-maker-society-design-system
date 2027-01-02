/* King Maker Society: sponsor sign-up flow (style C, one question at a time).
   Fighters: [data-sponsor-app] -> Get Sponsored (posts to the Sponsorship Waitlist Apps Script, same fields as before).
   Brands:   [data-kms-form="brand"] -> Become A Sponsor (posts to the Leads sheet, same fields as before).
   Answers stay in memory only and are sent once, on submit. */
(function () {
  'use strict';

  var WAITLIST = 'https://script.google.com/macros/s/AKfycbwpo7TjGdIGvvFKmG-uv5sA3MqaUL1D2lXzSV2CVJSr4KcZ94p_kJvgHFOJwqnuGArW/exec';
  var LEADS = 'https://script.google.com/macros/s/AKfycbyNXOfA0DD6MGG7mK0vK_yWL4wtlMLQhB9NU2tlAd6nx4H1K8x6iL91G8t4lQ4dLW6Nwg/exec';
  var CALENDLY = 'https://calendly.com/jordanaliwork/1-1-call-w-jordan';

  var MEMBER = ['Paid Member', 'Free Community Member', 'Not Yet'];
  var PLATFORMS = ['TikTok', 'YouTube', 'Facebook', 'X', 'Other'];
  var FOLLOWERS = ['Under 1,000', '1,000-4,999', '5,000-9,999', '10,000-24,999', '25,000-49,999', '50,000-99,999', '100,000-499,999', '500,000-999,999', '1 Million+', 'No Current Audience'];
  var ARTS = ['MMA', 'Boxing', 'Muay Thai', 'Kickboxing', 'Brazilian Jiu-Jitsu', 'Wrestling', 'Karate', 'Taekwondo', 'Judo', 'Other'];
  var LEVELS = ['Recreational', 'Aspiring Competitor', 'Amateur', 'Professional', 'Coach / Instructor', 'Retired Competitor'];
  var INTERESTS = ['Paid Partnerships', 'Free Products', 'Affiliate Commissions', 'Long-Term Ambassadorships', 'Competition Sponsorships', 'UGC / Content Creation', 'Open to Everything'];
  var INDUSTRIES = ['Martial Arts Equipment', 'Apparel & Fashion', 'Supplements & Nutrition', 'Recovery & Wellness', 'Food & Beverages', 'Technology & Apps', 'Fitness Equipment', 'Lifestyle & Personal Care', 'Entertainment', 'Open to Everything'];
  var COUNTRIES = ['United States', 'Canada', 'United Kingdom', 'Ireland', 'Australia', 'New Zealand', 'Mexico', 'Brazil', 'Argentina', 'Colombia', 'Chile', 'Peru', 'Spain', 'Portugal', 'France', 'Germany', 'Italy', 'Netherlands', 'Belgium', 'Sweden', 'Norway', 'Denmark', 'Poland', 'Romania', 'Greece', 'Turkey', 'Russia', 'Ukraine', 'Georgia', 'Armenia', 'Kazakhstan', 'United Arab Emirates', 'Saudi Arabia', 'Israel', 'Egypt', 'Nigeria', 'South Africa', 'Kenya', 'India', 'Pakistan', 'Philippines', 'Thailand', 'Vietnam', 'Indonesia', 'Malaysia', 'Singapore', 'Japan', 'South Korea', 'China'];
  var OFFERS = ['Apparel', 'Supplements', 'Recovery', 'Gear', 'Food and drink', 'Gym or academy', 'Tech or apps', 'Something else'];
  var BUDGETS = ['Under $500', '$500 to $2,000', '$2,000 to $10,000', '$10,000 or more', 'Not sure yet'];
  var BWANTS = ['Reels and posts', 'Product features', 'Shoutouts', 'Ambassadors', 'Affiliate sales', 'Event presence'];

  var FLOWS = {
    fighter: {
      title: 'GET SPONSORED', hero: ['GET', 'SPONSORED'], tag: 'Your talent deserves recognition.', ben: [['paid','Paid Partnerships'],['gift','Complimentary Products'],['link','Affiliate Opportunities'],['trophy','Competition Sponsorships'],['cam','Content Creation Opportunities']], lead: 'Join the King Maker Society sponsorship waitlist and get considered for upcoming brand partnerships, paid campaigns and exclusive opportunities.',
      intro: 'Join the sponsorship waitlist and get considered for brand partnerships, paid campaigns and exclusive opportunities. About three minutes.',
      fine: 'Free to apply. Membership is not required. Sponsorship is not guaranteed.',
      steps: [
        { k: 'who', q: 'Who are you?', s: 'Your full name and the email we can reach you at.', parts: [{ t: 'fields', f: [['name', 'Full name', 'text', 'name'], ['email', 'Email address', 'email', 'email']] }] },
        { k: 'where', q: 'Where are you based?', s: 'City and country help us match local brands.', parts: [{ t: 'fields', f: [['city', 'City', 'text', 'address-level2'], ['region', 'State or region (optional)', 'text', 'address-level1'], ['country', 'Country', 'text', 'country-name']] }, { t: 'one', k: 'member', lab: 'Are you a King Maker Society member?', o: MEMBER }] },
        { k: 'page', q: 'Where do brands find you?', s: 'Your Instagram username is best.', parts: [{ t: 'handle' }, { t: 'one', k: 'followers', lab: 'Followers on your biggest page', o: FOLLOWERS }] },
        { k: 'craft', q: 'Tell us about your craft.', s: 'Your main martial art and your level.', parts: [{ t: 'one', k: 'art', lab: 'Main martial art', o: ARTS, other: 'art_other' }, { t: 'one', k: 'level', lab: 'Your level', o: LEVELS }] },
        { k: 'opps', q: 'What are you looking for?', s: 'Pick all that apply in both.', parts: [{ t: 'multi', k: 'interests', lab: 'Opportunities that interest you', o: INTERESTS }, { t: 'multi', k: 'industries', lab: 'Brands that fit you', o: INDUSTRIES }] },
        { k: 'final', q: 'Last step.', s: 'Confirm and send your application.', parts: [{ t: 'final' }] }
      ],
      win: ['APPLICATION', 'RECEIVED'],
      winp: 'Thanks for applying. Our team reviews every application personally and will contact you when an opportunity lines up with your profile. Nothing is guaranteed, but you are on the list.',
      next: ['We review your application.', 'If it fits, we email you about brands and campaigns.', 'Want to move faster? Book a quick call.']
    },
    brand: {
      title: 'BECOME A SPONSOR', hero: ['BECOME A', 'SPONSOR'], tag: 'Put your brand behind real fighters.', ben: [['cam','Fighter Content Campaigns'],['gift','Product Features'],['link','Affiliate Sales'],['trophy','Event Presence'],['paid','Ambassador Partnerships']], lead: 'Tell us about your brand and we will set up a campaign with content creating fighters from the King Maker Society community.',
      intro: 'Tell us about your brand so we can set up a campaign with content creating fighters. About two minutes.',
      fine: 'Free to request. Results are not guaranteed and everything is agreed in writing before it goes live.',
      steps: [
        { k: 'who', q: 'Who are we talking to?', s: 'Your name and your brand name.', parts: [{ t: 'fields', f: [['first_name', 'Your name', 'text', 'name'], ['business', 'Brand name', 'text', 'organization']] }] },
        { k: 'handle', q: 'Where can we see it?', s: 'Brand Instagram or website.', parts: [{ t: 'fields', f: [['handle', '@yourbrand or yourbrand.com', 'text', 'off']] }] },
        { k: 'sells', q: 'What does your brand offer?', s: '', parts: [{ t: 'one', k: 'sells', o: OFFERS }] },
        { k: 'budget', q: 'Monthly budget for fighter campaigns?', s: 'A rough range helps us match the right creators.', parts: [{ t: 'one', k: 'budget', o: BUDGETS }] },
        { k: 'wants', q: 'What do you want from fighters?', s: 'Pick all that apply.', parts: [{ t: 'multi', k: 'wants', o: BWANTS }] },
        { k: 'final', q: 'Last step. Where do we reach you?', s: 'Your email address.', parts: [{ t: 'final' }] }
      ],
      win: ['REQUEST', 'RECEIVED'],
      winp: 'Thanks for reaching out. We review every brand personally and will match you with fighters who fit. Everything is agreed in writing before anything goes live.',
      next: ['We review your brand.', 'We look for fighters who fit.', 'Want to talk now? Book a quick partner call.']
    }
  };

  var state = { kind: 'fighter', i: -1, a: {}, opened: 0, busy: false, done: false, dir: 1 };
  var ov = null, box = null;
  var tilt = { x: 0, y: 0, has: false, raf: 0 };

  /* ---------- styles ---------- */
  var css = '' +
    '.kf-ov{touch-action:manipulation;-webkit-tap-highlight-color:transparent;position:fixed;inset:0;z-index:10000;display:none;overflow:auto;-webkit-overflow-scrolling:touch;background:#000;font-family:inherit}' +
    '.kf-ov.open{display:block}' +
    '.kf-intro{flex:1;display:flex;flex-direction:column;width:100%;max-width:560px;margin:0 auto;padding-top:10px}' +
    '.kf-crown{display:block;width:150px;max-width:55%;height:auto;margin:6px auto 14px;object-fit:contain;filter:drop-shadow(0 6px 18px rgba(0,0,0,.6))}' +
    '.kf-ih{margin:0;text-align:center;font-family:Roboto,"Helvetica Neue",Arial,sans-serif;font-size:clamp(1.9rem,8vw,2.6rem);letter-spacing:.14em;text-transform:uppercase;font-weight:800;background:linear-gradient(180deg,#fff,#c9ccd1 55%,#8e939b);-webkit-background-clip:text;background-clip:text;color:transparent;line-height:1.1}' +
    '.kf-itag{margin:10px 0 0;text-align:center;color:#e8c25a;letter-spacing:.08em;text-transform:uppercase;font-size:.85rem;font-weight:700;font-family:Roboto,"Helvetica Neue",Arial,sans-serif}' +
    '.kf-ilead{margin:18px 0 0;text-align:center;color:#fff;font-size:1.05rem;line-height:1.6;font-weight:500;font-family:Roboto,"Helvetica Neue",Arial,sans-serif}' +
    '.kf-ben{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:22px 0 22px}' +
    '.kf-ben div{display:flex;align-items:center;gap:12px;border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:12px 14px;font-size:.95rem;font-weight:700;color:#fff;background:rgba(255,255,255,.05);font-family:Roboto,"Helvetica Neue",Arial,sans-serif}' +
    '.kf-ben div:last-child{grid-column:1/-1}.kf-ben svg{flex:none;width:22px;height:22px;stroke:#e8c25a;fill:none;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}' +
    '@media (max-width:640px){.kf-ben{grid-template-columns:1fr}}' +
    '.kf-app{position:relative;width:100%;max-width:460px;min-height:100%;margin:0 auto;padding:22px 24px max(24px,env(safe-area-inset-bottom));display:flex;flex-direction:column;overflow:hidden;color:#fff;background:linear-gradient(180deg,#000,#0b0905 55%,#1a1203)}' +
    '.kf-app:before{content:"";position:absolute;left:-90px;top:-70px;width:400px;height:400px;background:radial-gradient(circle,rgba(242,196,74,.33),transparent 65%);pointer-events:none}' +
    '.kf-app>*{position:relative}' +
    '.kf-top{display:flex;justify-content:space-between;align-items:center;color:#f2c44a;font-size:10px;letter-spacing:.3em;font-weight:600}' +
    '.kf-close{background:none;border:0;color:#cfc8b3;font:inherit;font-size:11px;letter-spacing:.22em;cursor:pointer;padding:12px 0 12px 16px;font-weight:600}' +
    '.kf-bar{height:2px;background:rgba(255,255,255,.12)}.kf-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#a9771a,#fff3b0);transition:width .5s}' +
    '.kf-view{flex:1;display:flex;flex-direction:column;animation:kf-in .4s cubic-bezier(.2,.8,.2,1)}' +
    '@keyframes kf-in{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}' +
    '.kf-of{font-size:11px;letter-spacing:.3em;color:#a9a392;margin-top:4px;font-weight:600}' +
    '.kf-q{margin:22px 0 8px;font-family:"Bebas Neue",Impact,"Arial Narrow",sans-serif;font-weight:400;font-size:clamp(44px,13vw,56px);line-height:.95;letter-spacing:.01em;color:#fff}' +
    '.kf-desc,.kf-sub{font-family:"Cormorant Garamond",Georgia,"Times New Roman",serif;font-style:italic;font-weight:700;letter-spacing:.015em}' +
    '.kf-sub{font-size:19px;color:#e6dfc8;line-height:1.4;margin:0 0 20px;min-height:20px}' +
    '.kf-desc{font-size:23px;line-height:1.42;color:#fff8e6;text-shadow:0 1px 14px rgba(0,0,0,.6);position:relative;padding-top:22px;margin:0}' +
    '.kf-desc:before{content:"";position:absolute;top:0;left:0;width:64px;height:1px;background:linear-gradient(90deg,#f2c44a,transparent)}' +
    '.kf-row{display:flex;flex-wrap:wrap;gap:8px}' +
    '.kf-opt{padding:14px 18px;border-radius:999px;border:1px solid rgba(255,255,255,.3);background:none;color:#fff;font:inherit;font-weight:500;font-size:15px;cursor:pointer;min-height:48px;transition:.15s;text-align:left;-webkit-tap-highlight-color:transparent}' +
    '.kf-opt:hover{border-color:#f2c44a}' +
    '.kf-opt.on{background:linear-gradient(180deg,#fff3b0,#f2c44a 50%,#a9771a);color:#120c00;border-color:transparent;font-weight:700}' +
    '.kf-in{width:100%;box-sizing:border-box;background:none;border:0;border-bottom:1px solid rgba(242,196,74,.55);color:#fff;font:inherit;font-weight:500;font-size:22px;padding:12px 0;outline:none;margin:0 0 14px;border-radius:0;-webkit-appearance:none;appearance:none}' +
    '.kf-in:focus{border-bottom-color:#fff3b0}.kf-in::placeholder{color:#7d786b}' +
    '.kf-at{position:relative}.kf-at span{position:absolute;left:0;top:12px;font-size:22px;color:#f2c44a;font-weight:700}.kf-at .kf-in{padding-left:28px}' +
    '.kf-link{background:none;border:0;color:#f2c44a;font:inherit;font-size:14px;text-decoration:underline;text-underline-offset:3px;cursor:pointer;padding:6px 0;margin:0 0 14px}' +
    '.kf-chk{display:flex;gap:12px;align-items:flex-start;margin:0 0 14px;font-size:13px;line-height:1.5;color:#cfc8b3;cursor:pointer}' +
    '.kf-chk input{accent-color:#f2c44a;width:20px;height:20px;margin:1px 0 0;flex:none}' +
    '.kf-chk a{color:#f2c44a;text-decoration:underline}' +
    '.kf-lab{display:block;font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:#f2c44a;font-weight:700;margin:6px 0 10px}' +
    '.kf-err{color:#ff9a8a;font-size:14px;min-height:20px;margin:10px 0 0;line-height:1.4}' +
    '.kf-foot{margin-top:auto;padding-top:18px}' +
    '.kf-back{background:none;border:0;color:#a9a392;font:inherit;font-size:13px;letter-spacing:.2em;margin:0 0 12px;cursor:pointer;padding:6px 0;font-weight:600}' +
    '.kf-btn{display:flex;justify-content:space-between;align-items:center;border:0;border-top:1px solid rgba(242,196,74,.55);padding:14px 0 0;cursor:pointer;background:none;color:#fff;width:100%;text-align:left;font:inherit}' +
    '.kf-btn[disabled]{opacity:.5;cursor:wait}' +
    '.kf-btn>span:first-child{font-family:"Bebas Neue",Impact,"Arial Narrow",sans-serif;font-size:32px;letter-spacing:.06em}' +
    '.kf-arr{width:54px;height:54px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(180deg,#fff3b0,#f2c44a 50%,#a9771a);color:#120c00;font-size:24px;font-weight:700}' +
    '.kf-fine{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:600;font-size:14px;color:#b3ac96;text-align:center;margin:14px 0 0;line-height:1.4}' +
    '.kf-steps{display:grid;gap:12px;margin:22px 0 24px}' +
    '.kf-steps div{display:flex;gap:14px;align-items:baseline;font-family:"Cormorant Garamond",Georgia,serif;font-size:21px;font-weight:700;color:#fff8e6}' +
    '.kf-steps b{font-family:"Bebas Neue",Impact,sans-serif;font-weight:400;font-size:28px;color:#f2c44a;min-width:28px}' +
    '.kf-cal{display:block;text-align:center;text-decoration:none;padding:18px;border-radius:999px;font-weight:700;font-size:15px;letter-spacing:.08em;text-transform:uppercase;color:#120c00;background:linear-gradient(180deg,#fff3b0,#f2c44a 50%,#a9771a);box-shadow:0 10px 30px rgba(242,196,74,.2);border:0;width:100%;box-sizing:border-box;cursor:pointer}' +
    '.kf-id{display:inline-block;margin:0 0 18px;padding:8px 16px;border:1px solid rgba(242,196,74,.4);border-radius:99px;color:#f2c44a;font-size:13px;letter-spacing:.12em;align-self:flex-start}' +
    '.kf-load{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:70px 0}' +
    '.kf-ring{width:54px;height:54px;border-radius:50%;border:3px solid rgba(255,255,255,.12);border-top-color:#f7e08a;border-right-color:#c99a2e;animation:kf-spin .9s linear infinite}' +
    '@keyframes kf-spin{to{transform:rotate(360deg)}}' +
    '.kf-conf i{position:absolute;top:-10px;width:7px;height:13px;opacity:.9;animation:kf-fall 2.8s linear forwards;pointer-events:none}' +
    '@keyframes kf-fall{to{transform:translateY(1100px) rotate(540deg);opacity:0}}' +
    '.kf-opt,.kf-arr,.kf-cal{position:relative;overflow:hidden;isolation:isolate}' +
    '.kf-opt{background:linear-gradient(180deg,rgba(255,255,255,.16) 0%,rgba(255,255,255,.04) 48%,rgba(0,0,0,.28) 52%,rgba(255,255,255,.06) 100%);border-color:rgba(255,255,255,.22);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),inset 0 -1px 0 rgba(0,0,0,.7),0 8px 18px -8px rgba(0,0,0,.8)}' +
    '.kf-opt:hover{border-color:rgba(242,196,74,.7);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 -1px 0 rgba(0,0,0,.7),0 0 18px -4px rgba(242,196,74,.45)}' +
    '.kf-opt.on,.kf-arr,.kf-cal{background:linear-gradient(172deg,#7a520a 0%,#fff7c8 13%,#f0c846 30%,#d9a21f 46%,#b9841a 52%,#e2b23a 60%,#fff6cf 74%,#f2c44a 82%,#8a5f0a 100%);color:#120c00;text-shadow:0 1px 0 rgba(255,255,255,.55);border-color:#fff3b0;box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 -2px 0 rgba(90,60,5,.55),0 10px 26px -10px rgba(242,196,74,.7),0 0 0 1px rgba(255,243,176,.25)}' +
    '.kf-opt.on:before,.kf-arr:before,.kf-cal:before{content:"";position:absolute;left:0;right:0;top:0;height:46%;background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,.08));border-radius:inherit;pointer-events:none;z-index:1}' +
    '.kf-opt.on:after,.kf-arr:after,.kf-cal:after{content:"";position:absolute;top:-20%;bottom:-20%;left:0;width:40%;background:linear-gradient(105deg,transparent,rgba(255,255,255,.95),transparent);transform:translateX(-160%) skewX(-20deg);animation:kf-glint 3.6s ease-in-out infinite;pointer-events:none;z-index:2;will-change:transform}' +
    '@keyframes kf-glint{0%,55%{transform:translateX(-160%) skewX(-20deg)}100%{transform:translateX(420%) skewX(-20deg)}}' +
    '.kf-btn:hover .kf-arr{filter:brightness(1.1)}.kf-btn:active .kf-arr,.kf-opt:active,.kf-cal:active{transform:scale(.97)}' +
    '.kf-cols{flex:1;display:flex;flex-direction:column}.kf-left{display:block}.kf-right{flex:1;display:flex;flex-direction:column;min-width:0}' +
    /* 3D gold titles */
    '.kf-t3{pointer-events:none;position:relative;display:block;width:max-content;max-width:100%;transform-style:preserve-3d;transform:perspective(650px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));will-change:transform;-webkit-box-reflect:below -4px linear-gradient(transparent 52%,rgba(255,240,180,.3));font-family:"Bebas Neue",Impact,"Arial Narrow",sans-serif;line-height:.9;letter-spacing:.01em}' +
    '.kf-t3 .kf-l{display:block}.kf-t3 .kf-ex,.kf-t3 .kf-sh{position:absolute;left:0;top:0;width:100%}' +
    '.kf-t3 .kf-ex{color:#3d2803;text-shadow:1px 1px #6b4705,2px 2px #5a3d05,3px 3px #6b4705,4px 4px #4d3304,5px 5px #5a3d05,6px 6px #3d2803,7px 7px #4d3304,8px 8px #2e1e02,9px 9px #3d2803,10px 10px #241701,12px 14px 18px rgba(0,0,0,.85),0 0 40px rgba(242,196,74,.22)}' +
    '.kf-t3 .kf-fc{position:relative;display:block;background:linear-gradient(172deg,#7a520a 0%,#fff7c8 9%,#e9b92c 20%,#8a5f0a 31%,#3d2803 37%,#c8961a 43%,#fffbe4 49%,#f2c44a 55%,#8a5f0a 67%,#ffe27a 80%,#fff3b0 86%,#a9771a 100%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}' +
    '.kf-t3 .kf-sh{background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,0) 44%,rgba(255,255,255,.95) 50%,rgba(255,255,255,0) 56%,transparent 62%);background-size:260% 100%;background-position:120% 0;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;animation:kf-shine 4.2s cubic-bezier(.4,0,.2,1) infinite}' +
    '@keyframes kf-shine{0%{background-position:130% 0}55%,100%{background-position:-40% 0}}' +
    '.kf-t3 .kf-sp{position:absolute;width:16px;height:16px;pointer-events:none;opacity:0;background:radial-gradient(circle,#fff 0,#fff 12%,transparent 13%),linear-gradient(#fff,#fff) center/1.5px 100% no-repeat,linear-gradient(#fff,#fff) center/100% 1.5px no-repeat;filter:drop-shadow(0 0 6px #fff3b0);animation:kf-tw 3.2s ease-in-out infinite}' +
    '@keyframes kf-tw{0%,100%{opacity:0;transform:scale(.3) rotate(0)}45%{opacity:1;transform:scale(1.1) rotate(45deg)}70%{opacity:0;transform:scale(.4) rotate(90deg)}}' +
    '.kf-t3.kf-num{margin:30px 0 64px -4px;font-size:140px}.kf-t3.kf-hero{font-size:min(12.5vw,66px);margin:56px 0 64px}.kf-t3.kf-win{font-size:min(10vw,58px);margin:44px 0 60px}' +
    '@media (min-width:900px){.kf-app{max-width:none;padding:0}.kf-view{width:100%;max-width:1180px;margin:0 auto;padding:34px 56px 44px;min-height:100vh;box-sizing:border-box}.kf-app:before{left:4%;top:-120px;width:760px;height:760px}.kf-cols{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);column-gap:72px;align-items:center;padding:18px 0 10px}.kf-right{align-self:center;justify-content:center;max-width:560px;width:100%}.kf-right .kf-foot{margin-top:28px}.kf-t3.kf-num{font-size:min(16vw,230px);margin:10px 0 70px -6px}.kf-t3.kf-hero{font-size:min(5.6vw,80px);margin:10px 0 80px}.kf-t3.kf-win{font-size:min(5vw,72px);margin:10px 0 80px}.kf-q{font-size:min(5.8vw,84px);margin-top:26px}.kf-sub{font-size:24px}.kf-desc{font-size:28px;max-width:560px}.kf-steps div{font-size:24px}.kf-in{font-size:26px}.kf-opt{font-size:16px}.kf-top{font-size:12px}.kf-close{font-size:12px}.kf-chk{font-size:14px}.kf-cal{max-width:420px}.kf-right .kf-steps{margin-top:0}}' +
    '@media (min-width:900px) and (max-height:780px){.kf-t3.kf-num{font-size:min(16vw,170px);margin-bottom:50px}.kf-t3.kf-hero{font-size:min(7vw,90px);margin-bottom:60px}.kf-t3.kf-win{font-size:min(5.2vw,70px);margin-bottom:60px}.kf-q{font-size:min(5vw,64px)}}' +
    '@media (prefers-reduced-motion:reduce){.kf-opt:after,.kf-arr:after,.kf-cal:after{animation:none;display:none}.kf-view,.kf-bar i,.kf-opt{animation:none!important;transition:none!important}.kf-t3 .kf-sh{animation:none}.kf-t3 .kf-sp{animation:none;opacity:.7}.kf-conf{display:none}.kf-ring{animation-duration:2s}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var fl = document.createElement('link'); fl.rel = 'stylesheet';
  fl.href = 'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Cormorant+Garamond:ital,wght@0,700;1,600;1,700&display=swap';
  document.head.appendChild(fl);

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function F() { return FLOWS[state.kind]; }
  function T(lines, cls) {
    var h = lines.map(function (x) { return '<span class="kf-l">' + esc(x) + '</span>'; }).join(''), sp = '';
    [[8, 12], [82, 8], [30, 70], [64, 58], [92, 80]].forEach(function (a, n) { sp += '<i class="kf-sp" style="left:' + a[0] + '%;top:' + a[1] + '%;animation-delay:' + (n * 0.65) + 's"></i>'; });
    return '<div class="kf-t3 ' + cls + '" aria-hidden="true"><span class="kf-ex">' + h + '</span><span class="kf-fc">' + h + '</span><span class="kf-sh">' + h + '</span>' + sp + '</div>';
  }
  function topBar(pct) {
    return '<div class="kf-top"><span>' + F().title + '</span><button type="button" class="kf-close" data-act="close" aria-label="Close">CLOSE</button></div><div class="kf-bar"><i style="width:' + pct + '%"></i></div>';
  }
  function opts(step) {
    var multi = step.t === 'multi', cur = state.a[step.k], h = (step.lab ? '<span class="kf-lab">' + esc(step.lab) + '</span>' : '') + '<div class="kf-row" role="' + (multi ? 'group' : 'radiogroup') + '">';
    step.o.forEach(function (o) {
      var on = multi ? (cur || []).indexOf(o) > -1 : cur === o;
      h += '<button type="button" class="kf-opt' + (on ? ' on' : '') + '" role="' + (multi ? 'checkbox' : 'radio') + '" aria-checked="' + on + '" data-k="' + step.k + '" data-o="' + esc(o) + '">' + esc(o) + '</button>';
    });
    return h + '</div>';
  }
  function chk(id, html, checked) { return '<label class="kf-chk"><input type="checkbox" id="' + id + '"' + (checked ? ' checked' : '') + '><span>' + html + '</span></label>'; }

  /* ---------- screens ---------- */
  function ic(p){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>';}
  var ICO={paid:ic('<circle cx="12" cy="12" r="9"/><path d="M14.5 9.2c-.5-.8-1.4-1.2-2.5-1.2-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1.1 0-2-.4-2.5-1.2M12 6.5V8M12 16v1.5"/>'),gift:ic('<rect x="3" y="9" width="18" height="12" rx="1.5"/><path d="M12 9v12M3 13h18M12 9c-2-4-6-3-5 0 .5 1.3 3 1 5 0zm0 0c2-4 6-3 5 0-.5 1.3-3 1-5 0z"/>'),link:ic('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),trophy:ic('<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a3 3 0 0 0 4 3M16 6h4v1a3 3 0 0 1-4 3M12 13v4M8 20h8M9.5 17h5"/>'),cam:ic('<rect x="3" y="7" width="13" height="10" rx="2"/><path d="M16 11l5-3v8l-5-3z"/>')};
  function renderIntro() {
    var f = F(), b = f.ben.map(function (x) { return '<div>' + ICO[x[0]] + esc(x[1]) + '</div>'; }).join('');
    box.innerHTML = '<div class="kf-view">' + topBar(0) + '<div class="kf-intro"><img class="kf-crown" src="assets/logo.png?v=4" alt="King Maker Society crown"><h2 class="kf-ih">' + esc(f.title) + '</h2><p class="kf-itag">' + esc(f.tag) + '</p><p class="kf-ilead">' + esc(f.lead) + '</p><div class="kf-ben">' + b + '</div>' +
      '<div class="kf-foot"><button type="button" class="kf-btn" data-act="start"><span>APPLY NOW</span><span class="kf-arr" aria-hidden="true">&rarr;</span></button><p class="kf-fine">' + esc(f.fine) + '</p></div></div></div>';
    focusFirst();
  }
  function partHTML(p) {
    var a = state.a, h = '';
    if (p.t === 'fields') {
      p.f.forEach(function (x) {
        h += '<input class="kf-in" id="kf-' + x[0] + '" type="' + x[2] + '" placeholder="' + esc(x[1]) + '" aria-label="' + esc(x[1]) + '" autocomplete="' + x[3] + '" maxlength="120" value="' + esc(a[x[0]] || '') + '"' + (x[0] === 'country' ? ' list="kf-countries"' : '') + (x[2] === 'email' ? ' inputmode="email"' : '') + '>';
      });
      if (p.f[0][0] === 'city') h += '<datalist id="kf-countries">' + COUNTRIES.map(function (c) { return '<option value="' + esc(c) + '">'; }).join('') + '</datalist>';
    } else if (p.t === 'handle') {
      var other = a.noIG;
      h += '<div class="' + (other ? '' : 'kf-at') + '" id="kf-atw">' + (other ? '' : '<span>@</span>') + '<input class="kf-in" id="kf-username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="120" aria-label="' + (other ? 'Social media username or link' : 'Instagram username') + '" placeholder="' + (other ? 'Username or link' : 'yourhandle') + '" value="' + esc(a.username || '') + '"></div>' +
        '<button type="button" class="kf-link" data-act="noig">' + (other ? 'Use Instagram instead' : 'I don\u2019t use Instagram') + '</button>';
      if (other) h += '<span class="kf-lab">Your main platform</span><div class="kf-row" style="margin-bottom:18px" role="radiogroup">' + PLATFORMS.map(function (q) { var on = a.platform === q; return '<button type="button" class="kf-opt' + (on ? ' on' : '') + '" role="radio" aria-checked="' + on + '" data-plat="' + esc(q) + '">' + esc(q) + '</button>'; }).join('') + '</div>';
    } else if (p.t === 'one' || p.t === 'multi') {
      h += '<div style="margin:0 0 22px">' + opts(p);
      if (p.other) h += '<div id="kf-oth" style="margin-top:16px;' + (a[p.k] === 'Other' ? '' : 'display:none') + '"><input class="kf-in" id="kf-' + p.other + '" placeholder="Which martial art?" aria-label="Which martial art" maxlength="40" value="' + esc(a[p.other] || '') + '"></div>';
      h += '</div>';
    } else if (p.t === 'final') {
      if (state.kind === 'fighter') {
        h += '<span class="kf-lab">Free personal brand evaluation (optional)</span><div class="kf-row" style="margin-bottom:22px" role="radiogroup">' +
          ['Yes, I\u2019m Interested', 'No, Thank You'].map(function (o) { var on = a.eval === o; return '<button type="button" class="kf-opt' + (on ? ' on' : '') + '" role="radio" aria-checked="' + on + '" data-eval="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') + '</div>' +
          chk('kf-consent', 'I consent to King Maker Society LLC collecting and using this information to review my application, match me with brands and contact me about current and future opportunities. I have read the <a href="#" data-modal="privacy-modal">Privacy Policy</a>. I understand submitting does not guarantee sponsorship.', a.consent) +
          chk('kf-age', 'I am 18 years of age or older.', a.age18) +
          chk('kf-mkt', 'I would also like updates about King Maker Society memberships, events and services. (optional)', a.marketing);
      } else {
        h += '<input class="kf-in" id="kf-email" type="email" inputmode="email" autocomplete="email" placeholder="you@yourbrand.com" aria-label="Email address" maxlength="120" value="' + esc(a.email || '') + '">' +
          chk('kf-consent', 'I understand this is a request, not a promise. King Maker Society does not guarantee results, sponsors or deals. I agree to be contacted about this request and I have read the <a href="#" data-modal="terms-modal">Terms</a> and <a href="#" data-modal="privacy-modal">Privacy Policy</a>.', a.consent);
      }
    }
    return h;
  }
  function renderStep() {
    var f = F(), s = f.steps[state.i], n = f.steps.length, a = state.a, h = '';
    h += topBar((state.i / n) * 100) + '<div class="kf-cols"><div class="kf-left">' + T([pad(state.i + 1)], 'kf-num') + '<div class="kf-of">OF ' + pad(n) + '</div>';
    h += '<h1 class="kf-q" id="kf-title">' + esc(s.q) + '</h1><p class="kf-sub">' + esc(s.s || '') + '</p></div><div class="kf-right">';
    s.parts.forEach(function (p) { h += partHTML(p); });
    h += '<p class="kf-err" id="kf-err" role="alert"></p><div class="kf-foot">' + (state.i > 0 ? '<button type="button" class="kf-back" data-act="back">&larr; BACK</button>' : '<button type="button" class="kf-back" data-act="intro">&larr; BACK</button>') +
      '<button type="button" class="kf-btn" id="kf-go" data-act="next"><span>' + (s.k === 'final' ? 'SEND' : 'CONTINUE') + '</span><span class="kf-arr" aria-hidden="true">&rarr;</span></button></div>';
    box.innerHTML = '<div class="kf-view" role="group" aria-labelledby="kf-title">' + h + '</div></div></div>';
    if (ov.scrollTo) ov.scrollTo(0, 0);
    focusFirst();
  }
  function focusFirst() {
    var f = box.querySelector('input.kf-in,.kf-btn');
    if (f) { try { f.focus({ preventScroll: true }); } catch (e) {} }
  }
  function renderLoading() {
    box.innerHTML = '<div class="kf-view">' + topBar(100) + '<div class="kf-load" role="status"><div class="kf-ring"></div><div style="letter-spacing:.14em;text-transform:uppercase;font-size:13px;color:#d9d5ca">Submitting</div></div></div>';
  }
  function renderDone(id) {
    var f = F(), st = '', a = state.a;
    f.next.forEach(function (t, n) { st += '<div><b>' + (n + 1) + '</b><span>' + esc(t) + '</span></div>'; });
    var link = CALENDLY + '?name=' + encodeURIComponent(a.name || a.first_name || '') + '&email=' + encodeURIComponent(a.email || '');
    box.innerHTML = '<div class="kf-view" role="status">' + topBar(100) + '<div class="kf-cols"><div class="kf-left">' + T(f.win, 'kf-win') + '<p class="kf-desc">' + esc(f.winp) + '</p>' +
      (id ? '<div class="kf-id" style="margin-top:18px">Application ID: ' + esc(id) + '</div>' : '') + '</div><div class="kf-right">' +
      '<div class="kf-steps">' + st + '</div><div class="kf-foot"><a class="kf-cal" href="' + esc(link) + '" target="_blank" rel="noopener">Book A Quick Call</a><p class="kf-fine">Nothing here is a promise of sponsorship, income or results.</p></div></div></div></div>' +
      '<div class="kf-conf" id="kf-conf" aria-hidden="true"></div>';
    var c = '', n;
    for (n = 0; n < 40; n++) c += '<i style="left:' + (Math.random() * 100) + '%;animation-delay:' + (Math.random() * 0.9) + 's;background:' + (n % 3 ? '#f2c44a' : '#fff3b0') + '"></i>';
    document.getElementById('kf-conf').innerHTML = c;
    state.done = true; state.a = {};
    if (ov.scrollTo) ov.scrollTo(0, 0);
  }

  /* ---------- answers + validation ---------- */
  function rv(id) { var e = document.getElementById(id); return e ? e.value.replace(/\s+/g, ' ').trim() : ''; }
  function save() {
    var s = F().steps[state.i], a = state.a;
    if (!s) return;
    s.parts.forEach(function (p) {
      if (p.t === 'fields') p.f.forEach(function (x) { a[x[0]] = rv('kf-' + x[0]); });
      if (p.t === 'handle') a.username = rv('kf-username');
      if (p.other) a[p.other] = rv('kf-' + p.other);
      if (p.t === 'final') {
        var c = document.getElementById('kf-consent'); a.consent = !!(c && c.checked);
        var g = document.getElementById('kf-age'); if (g) a.age18 = g.checked;
        var m = document.getElementById('kf-mkt'); if (m) a.marketing = m.checked;
        if (state.kind === 'brand') a.email = rv('kf-email');
      }
    });
  }
  function problem(step) {
    for (var n = 0; n < step.parts.length; n++) { var r = problemPart(step.parts[n]); if (r) return r; }
    return null;
  }
  function problemPart(p) {
    var a = state.a, k = p.t === 'fields' ? (p.f[0][0] === 'name' || p.f[0][0] === 'first_name' ? 'who' : p.f[0][0] === 'city' ? 'loc' : 'handle') : p.t === 'handle' ? 'handle' : p.t === 'final' ? 'final' : p.k;
    if (state.kind === 'fighter') {
      if (k === 'who') {
        if ((a.name || '').length < 2) return ['Please enter your full name.', 'kf-name'];
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(a.email || '')) return ['Please enter a valid email address.', 'kf-email'];
      }
      if (k === 'loc') { if (!a.city) return ['Please enter your city.', 'kf-city']; if (!a.country) return ['Please enter your country.', 'kf-country']; }
      if (k === 'member' && !a.member) return ['Tap one option to continue.'];
      if (k === 'handle') {
        var u = (a.username || '').replace(/^@+/, '');
        if (u.length < 2) return ['Please enter your ' + (a.noIG ? 'username or link.' : 'Instagram username.'), 'kf-username'];
        if (a.noIG && !a.platform) return ['Please choose your main platform.'];
        if (!a.noIG && !/^[A-Za-z0-9._-]{1,40}$/.test(u.replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/[\/?#].*$/, ''))) return ['Usernames can only use letters, numbers, periods, underscores and dashes.', 'kf-username'];
      }
      if (k === 'followers' && !a.followers) return ['Tap one option to continue.'];
      if (k === 'art') { if (!a.art) return ['Tap one option to continue.']; if (a.art === 'Other' && (a.art_other || '').length < 2) return ['Please tell us which martial art.', 'kf-art_other']; }
      if (k === 'level' && !a.level) return ['Tap one option to continue.'];
      if (k === 'interests' && !(a.interests && a.interests.length)) return ['Pick at least one.'];
      if (k === 'industries' && !(a.industries && a.industries.length)) return ['Pick at least one.'];
      if (k === 'final') { if (!a.consent) return ['Please tick the consent box to continue.', 'kf-consent']; if (!a.age18) return ['You must be 18 or older to apply.', 'kf-age']; }
    } else {
      if (k === 'who') { if ((a.first_name || '').length < 2) return ['Please enter your name.', 'kf-first_name']; if ((a.business || '').length < 2) return ['Please enter your brand name.', 'kf-business']; }
      if (k === 'handle' && (a.handle || '').length < 2) return ['Please enter your brand Instagram or website.', 'kf-handle'];
      if (k === 'sells' && !a.sells) return ['Tap one option to continue.'];
      if (k === 'budget' && !a.budget) return ['Tap one option to continue.'];
      if (k === 'wants' && !(a.wants && a.wants.length)) return ['Pick at least one.'];
      if (k === 'final') {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(a.email || '')) return ['Please enter a valid email address.', 'kf-email'];
        if (!a.consent) return ['Please tick the box to continue.', 'kf-consent'];
      }
    }
    return null;
  }
  function showErr(msg, id) {
    var e = document.getElementById('kf-err'); if (e) e.textContent = msg;
    if (id) { var f = document.getElementById(id); if (f) { try { f.focus(); } catch (x) {} } }
  }

  /* ---------- navigation ---------- */
  function go(to) {
    state.i = to;
    if (to < 0) renderIntro(); else renderStep();
  }
  function next() {
    if (state.busy) return;
    save();
    var s = F().steps[state.i], p = problem(s);
    if (p) { showErr(p[0], p[1]); return; }
    if (s.k === 'final') return submit();
    go(state.i + 1);
  }

  /* ---------- submit ---------- */
  function submit() {
    state.busy = true; renderLoading();
    (state.kind === 'fighter' ? sendFighter() : sendBrand());
  }
  function fail(msg) {
    state.busy = false; state.i = F().steps.length - 1; renderStep(); showErr(msg);
  }
  function sendFighter() {
    var a = state.a, u = (a.username || '').replace(/^@+/, ''), ref = /[?&]ref=([a-z0-9_-]+)/i.exec(location.search);
    var payload = {
      name: a.name, email: a.email, city: a.city, region: a.region || '', country: a.country, member: a.member,
      platform: a.noIG ? a.platform : 'Instagram', username: u, followers: a.followers, art: a.art, art_other: a.art_other || '',
      level: a.level, interests: a.interests, industries: a.industries, eval: a.eval === 'Yes, I\u2019m Interested' ? 'Yes' : 'No',
      consent: a.consent === true, age18: a.age18 === true, marketing: a.marketing === true,
      source: 'sponsors.html' + (ref ? '?ref=' + ref[1] : ''), elapsed_ms: Date.now() - state.opened, company: ''
    };
    var ctl = window.AbortController ? new AbortController() : null, to = setTimeout(function () { if (ctl) ctl.abort(); }, 25000);
    fetch(WAITLIST, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload), signal: ctl ? ctl.signal : undefined, redirect: 'follow' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        clearTimeout(to); state.busy = false;
        if (j && j.ok === true && j.id) return renderDone(j.id);
        var code = j && j.code;
        if (code === 'duplicate') return fail('It looks like an application with these details is already on file. Our team will reach out when an opportunity matches. No need to apply again.');
        if (code === 'rate') return fail('Too many attempts. Please wait a few minutes and try again.');
        if (code === 'invalid') {
          var map = { name: 0, email: 0, location: 1, member: 1, username: 2, platform: 2, followers: 2, art: 3, art_other: 3, level: 3, interests: 4, industries: 4, consent: 5 };
          var idx = map[j.field];
          if (typeof idx === 'number') { state.i = idx; renderStep(); showErr('Please check this information and continue.'); return; }
          return fail('Please check your answers and try again.');
        }
        fail('Something went wrong and your application was not saved. Your answers are still here, please try again.');
      })
      .catch(function () { clearTimeout(to); fail('We could not reach the server. Your answers are saved here, please try again.'); });
  }
  function sendBrand() {
    var a = state.a, body = new URLSearchParams();
    var notes = 'Business: ' + a.business + ' | Sells: ' + a.sells + ' | Budget: ' + a.budget + ' | Wants: ' + (a.wants || []).join(', ');
    var data = {
      type: 'brand_sponsor', first_name: a.first_name, handle: a.handle, email: a.email, martial_art: '', goal: 'Become a sponsor',
      obstacle: notes, source_heard: 'sponsors.html', referrer: '', page: location.pathname.split('/').pop() || 'sponsors.html', ts: new Date().toISOString()
    };
    for (var k in data) { if (Object.prototype.hasOwnProperty.call(data, k)) body.append(k, data[k]); }
    var ctl = window.AbortController ? new AbortController() : null, to = setTimeout(function () { if (ctl) ctl.abort(); }, 20000);
    fetch(LEADS, { method: 'POST', mode: 'no-cors', body: body, signal: ctl ? ctl.signal : undefined, keepalive: true })
      .then(function () { clearTimeout(to); state.busy = false; renderDone(''); })
      .catch(function () { clearTimeout(to); fail('We could not send your request. Please check your connection and try again, or email jordanali@kingmakersociety.org.'); });
  }

  /* ---------- 3D tilt ---------- */
  var lastT = 0, lastX = 99, lastY = 99;
  function loop(t) {
    if (!ov || !ov.classList.contains('open')) { tilt.raf = 0; return; }
    tilt.raf = requestAnimationFrame(loop);
    if (t - lastT < 50) return;
    lastT = t;
    var sx = Math.sin(t / 1700) * 0.6, sy = Math.cos(t / 2300) * 0.4, X = tilt.has ? tilt.x * 0.7 + sx * 0.3 : sx, Y = tilt.has ? tilt.y * 0.7 + sy * 0.3 : sy;
    if (Math.abs(X - lastX) < 0.01 && Math.abs(Y - lastY) < 0.01) return;
    lastX = X; lastY = Y;
    var els = ov.querySelectorAll('.kf-t3');
    for (var i = 0; i < els.length; i++) { els[i].style.setProperty('--ry', (X * 16) + 'deg'); els[i].style.setProperty('--rx', (-Y * 10) + 'deg'); }
  }
  window.addEventListener('pointermove', function (e) { tilt.has = true; tilt.x = (e.clientX / innerWidth - 0.5) * 2; tilt.y = (e.clientY / innerHeight - 0.5) * 2; });
  if (!(window.matchMedia && matchMedia('(pointer:coarse)').matches)) window.addEventListener('deviceorientation', function (e) { if (e.gamma == null) return; tilt.has = true; tilt.x = Math.max(-1, Math.min(1, e.gamma / 30)); tilt.y = Math.max(-1, Math.min(1, (e.beta - 45) / 30)); });

  /* ---------- open / close / events ---------- */
  function open(kind) {
    if (!ov) {
      ov = document.createElement('div');
      ov.className = 'kf-ov kms-ov';
      ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Sponsor sign-up');
      box = document.createElement('div'); box.className = 'kf-app';
      ov.appendChild(box); document.body.appendChild(ov);
      ov.addEventListener('click', onClick);
      ov.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'checkbox' && state.i >= 0) { e.preventDefault(); next(); }
      });
    }
    if (state.done || state.kind !== kind) { state.a = {}; state.done = false; }
    state.kind = kind; state.opened = Date.now(); state.busy = false; state.i = -1;
    renderIntro();
    ov.classList.add('open'); document.body.style.overflow = 'hidden';
    if (!tilt.raf) tilt.raf = requestAnimationFrame(loop);
  }
  function close() {
    if (!ov) return;
    try { save(); } catch (e) {}
    ov.classList.remove('open'); document.body.style.overflow = '';
  }
  function onClick(e) {
    var t = e.target.closest ? e.target.closest('[data-act],.kf-opt,[data-modal]') : null;
    if (!t) return;
    var s = state.i >= 0 ? F().steps[state.i] : null;
    if (t.hasAttribute('data-modal')) {
      var m = document.getElementById(t.getAttribute('data-modal'));
      if (m) { e.preventDefault(); e.stopPropagation(); m.classList.add('open'); m.style.zIndex = '10001'; }
      return;
    }
    if (t.classList.contains('kf-opt') && s) {
      var er = document.getElementById('kf-err'); if (er) er.textContent = '';
      if (t.hasAttribute('data-plat')) { state.a.platform = t.getAttribute('data-plat'); [].forEach.call(t.parentNode.children, function (x) { var on = x === t; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); }); return; }
      if (t.hasAttribute('data-eval')) { state.a.eval = t.getAttribute('data-eval'); [].forEach.call(t.parentNode.children, function (x) { var on = x === t; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); }); return; }
      var o = t.getAttribute('data-o'), pk = t.getAttribute('data-k'), part = null;
      s.parts.forEach(function (q) { if (q.k === pk) part = q; });
      if (!part) return;
      if (part.t === 'multi') {
        var arr = state.a[pk] || (state.a[pk] = []), i = arr.indexOf(o);
        if (i > -1) arr.splice(i, 1);
        else {
          if (o === 'Open to Everything') arr.length = 0;
          else { var j = arr.indexOf('Open to Everything'); if (j > -1) arr.splice(j, 1); }
          arr.push(o);
        }
        [].forEach.call(t.parentNode.children, function (x) { var on = arr.indexOf(x.getAttribute('data-o')) > -1; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); });
      } else {
        state.a[pk] = o;
        [].forEach.call(t.parentNode.children, function (x) { var on = x === t; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); });
        if (part.other) {
          var w = document.getElementById('kf-oth'); if (w) w.style.display = o === 'Other' ? '' : 'none';
          if (o === 'Other') { var inp = document.getElementById('kf-' + part.other); if (inp) try { inp.focus(); } catch (x) {} return; }
        }
        if (s.parts.length === 1) setTimeout(function () { if (state.i >= 0 && F().steps[state.i] === s && !state.busy) next(); }, 120);
      }
      return;
    }
    var act = t.getAttribute('data-act');
    if (act === 'close') return close();
    if (act === 'start') return go(0);
    if (act === 'intro') { save(); return go(-1); }
    if (act === 'next') return next();
    if (act === 'back') { save(); return go(state.i - 1); }
    if (act === 'noig') { save(); state.a.noIG = !state.a.noIG; renderStep(); }
  }
  /* window capture runs before the document-level handlers in kms-forms.js, so this takes over both buttons */
  window.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-sponsor-app],[data-kms-form="brand"]') : null;
    if (!t) return;
    e.preventDefault(); e.stopPropagation();
    open(t.hasAttribute('data-sponsor-app') ? 'fighter' : 'brand');
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov && ov.classList.contains('open')) close(); });
  window.KMSSponsorApp = { open: function () { open('fighter'); }, openBrand: function () { open('brand'); } };
})();
