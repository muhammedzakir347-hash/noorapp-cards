import { NextResponse } from "next/server";

// A one-off custom engagement invitation page for Thashreefa & Zabeer,
// served as raw HTML (not a React page) so it reproduces the originally
// designed artifact exactly, Arabic text and inline script included.
// Deliberately NOT linked from any nav/sitemap and marked noindex -- this
// is personal content, not part of the NoorNews "News, Verified" site.
export const dynamic = "force-static";

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Thashreefa &amp; Zabeer</title>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Allura&family=Cormorant+Garamond:wght@400;500;600&family=Amiri:wght@400;700&family=Jost:wght@400;500;600&display=swap">
<style>
  :root{
    --blush-1:#faf0da;
    --blush-2:#eccb92;
    --blush-3:#c98a4b;
    --bokeh:#fff6e4;
    --ink:#4a382c;
    --cream:#fbf3e6;
    --gold:#c9974f;
    --gold-soft:#e6c99a;
    --rose:#e7b6ab;
    --sage:#aab593;
    --font-script:'Allura', 'Brush Script MT', cursive;
    --font-serif:'Cormorant Garamond', Georgia, serif;
    --font-arabic:'Amiri', 'Times New Roman', serif;
    --font-body:'Jost', 'Segoe UI', sans-serif;
  }
  *{box-sizing:border-box}
  html,body{margin:0; padding:0}
  html{ height:100%; background: url('/assets/peony-bg.jpg') center/cover no-repeat fixed; }
  body{
    min-height:100vh;
    /* Translucent so the real peony photo on <html> shows softly through */
    background:
      radial-gradient(ellipse 120% 70% at 50% -10%, rgba(255,246,228,.85) 0%, transparent 60%),
      radial-gradient(ellipse 100% 60% at 10% 110%, rgba(201,138,75,.6) 0%, transparent 55%),
      linear-gradient(160deg, rgba(250,240,218,.9) 0%, rgba(235,203,146,.85) 55%, rgba(201,138,75,.8) 100%);
    color:var(--ink);
    font-family:var(--font-body);
    display:flex;
    align-items:center;
    justify-content:center;
    padding-block: clamp(24px, 6vh, 56px);
    padding-left: max(16px, env(safe-area-inset-left, 0px));
    padding-right: max(16px, env(safe-area-inset-right, 0px));
    overflow-x:hidden;
    position:relative;
  }
  h1,h2{margin:0}

  .bokeh{position:fixed; inset:0; z-index:0; pointer-events:none; overflow:hidden}
  .bokeh span{
    position:absolute; border-radius:50%;
    background:radial-gradient(circle, rgba(255,250,240,.5) 0%, rgba(255,250,240,0) 70%);
  }

  .petals{position:fixed; inset:0; z-index:1; pointer-events:none; overflow:hidden}
  .petal{position:absolute; top:-8vh; width:18px; animation:fall linear infinite}
  .petal svg{width:100%; height:100%; display:block}
  @keyframes fall{
    0%{ transform:translateY(0) translateX(0) rotate(0deg); opacity:0 }
    8%{ opacity:.9 }
    50%{ transform:translateY(55vh) translateX(26px) rotate(170deg) }
    92%{ opacity:.9 }
    100%{ transform:translateY(118vh) translateX(-18px) rotate(340deg); opacity:0 }
  }

  .motif-bg{position:fixed; top:46%; left:50%; width:min(140vw,900px); transform:translate(-50%,-50%);
    z-index:0; opacity:.16; color:var(--gold); pointer-events:none}

  .stage{position:relative; z-index:1; width:min(94vw, 420px)}

  .arch-frame{position:absolute; inset:0; z-index:0; pointer-events:none; color:var(--gold)}
  .arch-frame svg{width:100%; height:100%; display:block; overflow:visible; transform-origin:50% 28%;
    animation: archDawn 1.8s cubic-bezier(.2,.7,.25,1) both}
  @keyframes archDawn{ from{ transform:scale(1.06); opacity:0 } to{ transform:scale(1); opacity:1 } }

  .card{position:relative; z-index:1; padding:70px 28px 42px; text-align:center}

  .bouquet{position:absolute; width:130px; z-index:2; pointer-events:none}
  .bouquet img{width:100%; height:auto; display:block; filter:drop-shadow(0 4px 10px rgba(74,56,44,.15))}
  .bouquet.tr{top:-14px; right:-18px; transform-origin:85% 15%; animation:swayTR 6s ease-in-out infinite}
  .bouquet.bl{bottom:-10px; left:-18px; transform-origin:85% 15%; animation:swayBL 6s ease-in-out infinite}
  @keyframes swayTR{0%,100%{transform:rotate(0deg)} 50%{transform:rotate(2.2deg)}}
  @keyframes swayBL{0%,100%{transform:scaleX(-1) scaleY(-1) rotate(0deg)} 50%{transform:scaleX(-1) scaleY(-1) rotate(2.2deg)}}

  .reveal{opacity:0; transform:translateY(8px); animation:rise .9s cubic-bezier(.2,.7,.25,1) forwards}
  @keyframes rise{ to{ opacity:1; transform:translateY(0); } }

  .crescent{width:34px; margin:0 auto 10px; color:var(--gold)}
  .crescent .spark{animation:twinkle 2.4s ease-in-out infinite}
  @keyframes twinkle{0%,100%{opacity:.35} 50%{opacity:1}}

  .photo-locket{width:74px; height:74px; margin:0 auto 10px; border-radius:50%; overflow:hidden; border:2px solid var(--gold); box-shadow:0 2px 10px rgba(74,56,44,.18)}
  .photo-locket img{width:100%; height:100%; object-fit:cover; display:block}

  .gate{position:fixed; inset:0; z-index:50; display:flex; align-items:center; justify-content:center; cursor:pointer;
    background:
      radial-gradient(ellipse 120% 70% at 50% -10%, rgba(255,246,228,.9) 0%, transparent 60%),
      linear-gradient(160deg, rgba(250,240,218,.95) 0%, rgba(235,203,146,.92) 55%, rgba(201,138,75,.9) 100%),
      url('/assets/peony-bg.jpg') center/cover no-repeat;
    transition:opacity .7s ease}
  .gate.closed{opacity:0; pointer-events:none}
  .gate-inner{text-align:center; padding:0 24px}
  .gate-crescent{width:30px; margin:0 auto 14px; color:var(--gold); animation:twinkle 2.4s ease-in-out infinite}
  .gate-names{font-family:var(--font-serif); font-style:italic; font-size:22px; color:var(--ink); margin:0}
  .gate-tap{margin-top:12px; font-family:var(--font-body); font-size:11px; letter-spacing:3px; text-transform:uppercase; color:var(--gold); animation:tapPulse 1.8s ease-in-out infinite}
  @keyframes tapPulse{0%,100%{opacity:.55} 50%{opacity:1}}

  .music-btn{position:fixed; bottom:max(14px, env(safe-area-inset-bottom,0px)); right:max(14px, env(safe-area-inset-right,0px)); z-index:40;
    width:38px; height:38px; border-radius:50%; border:1px solid var(--gold); background:var(--cream); color:var(--ink);
    font-size:15px; display:flex; align-items:center; justify-content:center; cursor:pointer; box-shadow:0 2px 8px rgba(0,0,0,.12)}
  .music-btn[aria-pressed="true"]{background:var(--gold); color:var(--cream)}

  .reveal, .arch-frame svg, .petal, .garland .strand, .bouquet.tr, .bouquet.bl{ animation-play-state:paused }
  body.opened .reveal, body.opened .arch-frame svg, body.opened .petal, body.opened .garland .strand, body.opened .bouquet.tr, body.opened .bouquet.bl{ animation-play-state:running }

  .eyebrow{font-size:12px; font-weight:600; letter-spacing:3px; text-transform:uppercase; color:var(--ink); line-height:1.6}

  .divider{display:flex; align-items:center; gap:10px; margin:14px auto; width:62%}
  .divider .line{flex:1; height:1px; background:linear-gradient(90deg, transparent, var(--gold), transparent)}
  .divider svg{width:13px; height:13px; flex:none; color:var(--gold)}

  .names{margin-top:4px; line-height:1}
  .names .script{display:block; font-family:var(--font-script); font-size:clamp(56px, 15vw, 74px); color:var(--ink)}
  .names .amp{display:block; font-family:var(--font-serif); font-style:italic; font-size:20px; color:var(--gold); margin:2px 0}
  .names .serif{display:block; font-family:var(--font-serif); font-weight:500; letter-spacing:1px; font-size:clamp(30px, 8vw, 38px); color:var(--ink)}

  .hero-couple{width:min(78%, 220px); margin:18px auto 0}
  .hero-couple img{width:100%; height:auto; display:block; filter:drop-shadow(0 6px 16px rgba(74,56,44,.18))}

  .arabic-title{margin-top:24px; font-family:var(--font-arabic); font-size:28px; color:var(--ink); line-height:1.4}

  .details{margin-top:20px; display:flex; justify-content:center; gap:26px}
  .detail{display:flex; flex-direction:column; align-items:center; gap:7px}
  .detail svg{width:19px; height:19px; color:var(--ink)}
  .detail .ar{font-family:var(--font-arabic); font-size:15px; color:var(--ink)}
  .detail .num{font-family:var(--font-body); font-size:14px; letter-spacing:.5px; color:var(--ink); margin-top:1px}

  .sep{width:1px; align-self:stretch; background:rgba(74,56,44,.25); margin:4px 0}

  .venue{margin-top:18px}
  .venue svg{width:17px; height:17px; color:var(--ink); margin-bottom:6px}
  .venue .name{font-family:var(--font-arabic); font-size:18px; color:var(--ink)}
  .venue .city{font-family:var(--font-body); font-size:12px; color:var(--ink); opacity:.75; margin-top:2px; letter-spacing:.5px}
  .venue .directions{display:inline-block; margin-top:8px; font-family:var(--font-body); font-size:11px; letter-spacing:.4px; color:var(--gold); text-decoration:underline; text-underline-offset:2px}

  .hero-rings{width:92px; margin:0 auto; opacity:.95}
  .hero-rings img{width:100%; height:auto; display:block; filter:drop-shadow(0 3px 8px rgba(74,56,44,.15))}

  .flourish{margin:20px auto 14px; width:140px; color:var(--gold); opacity:.85}
  .flourish svg{width:100%; height:auto; display:block}

  .sendoff{font-family:var(--font-arabic); font-size:16px; color:var(--ink); display:flex; align-items:center; justify-content:center; gap:10px}
  .sendoff svg{width:11px; height:11px; color:var(--gold)}

  .note{margin-top:24px; font-family:var(--font-body); font-size:10.5px; letter-spacing:.3px; color:var(--ink); opacity:.55}

  .garland{position:absolute; top:-26px; left:0; width:100%; z-index:3; pointer-events:none}
  .garland svg{width:100%; height:auto; display:block}
  .garland .strand{animation:sway 7.5s ease-in-out infinite}
  .garland .strand:nth-child(2){animation-duration:9s; animation-delay:-1.5s}
  .garland .strand:nth-child(3){animation-duration:10s; animation-delay:-3s}
  .garland .strand:nth-child(4){animation-duration:8.3s; animation-delay:-2.2s}
  .garland .strand:nth-child(5){animation-duration:8.8s; animation-delay:-4s}
  @keyframes sway{0%,100%{transform:rotate(-1.6deg)} 50%{transform:rotate(1.6deg)}}

  .scratch{position:relative; width:136px; height:38px; margin:4px auto 0}
  .scratch .revealed{position:absolute; inset:0; display:flex; align-items:center; justify-content:center; font-family:var(--font-body); font-variant-numeric:tabular-nums; font-size:14px; font-weight:600; letter-spacing:.5px; color:var(--ink)}
  .scratch canvas{position:absolute; inset:0; width:100%; height:100%; border-radius:8px; touch-action:none; cursor:pointer}

  .countdown{margin-top:20px; display:flex; justify-content:center; gap:18px}
  .cd-unit{display:flex; flex-direction:column; align-items:center; min-width:44px}
  .cd-num{font-family:var(--font-body); font-variant-numeric:tabular-nums; font-size:21px; font-weight:600; color:var(--ink)}
  .cd-label{font-size:10px; letter-spacing:1.5px; text-transform:uppercase; color:var(--ink); opacity:.6; margin-top:2px}

  @media (prefers-reduced-motion: reduce){
    .reveal{ animation:none; opacity:1; transform:none }
    .arch-frame svg{ animation:none; opacity:1; transform:none }
    .petal{ display:none }
    .bouquet.tr, .bouquet.bl, .crescent .spark, .garland .strand, .gate-crescent, .gate-tap{ animation:none }
    .bouquet.bl{ transform:scaleX(-1) scaleY(-1) }
  }
  @media (max-width:380px){ .card{ padding:60px 18px 34px } .details{ gap:16px } .bouquet{ width:110px } }
</style>
</head>
<body>
<div class="gate" id="gate" role="button" tabindex="0" aria-label="Open the invitation">
  <div class="gate-inner">
    <svg class="gate-crescent" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13 2A9 9 0 1 0 13 22 7.2 7.2 0 0 1 13 2Z"/>
    </svg>
    <p class="gate-names">Thashreefa <i>&amp;</i> Zabeer</p>
    <p class="gate-tap">Tap to open</p>
  </div>
</div>

<audio id="bg-music" loop preload="none" src="/assets/invite-music.mp3"></audio>
<button class="music-btn" id="music-btn" type="button" aria-label="Toggle music" aria-pressed="false">&#9834;</button>

<div class="bokeh" aria-hidden="true">
  <span style="width:140px;height:140px; top:4%; left:62%"></span>
  <span style="width:90px;height:90px; top:18%; left:8%"></span>
  <span style="width:110px;height:110px; top:60%; left:80%"></span>
  <span style="width:70px;height:70px; top:78%; left:20%"></span>
</div>

<div class="petals" aria-hidden="true">
  <div class="petal" style="left:6%; width:15px; animation-duration:12s; animation-delay:-2s">
    <svg viewBox="0 0 16 22" fill="#e7b6ab"><path d="M8 0C13 5 15 11 8 22C1 11 3 5 8 0Z"/></svg>
  </div>
  <div class="petal" style="left:18%; width:19px; animation-duration:15s; animation-delay:-7s">
    <svg viewBox="0 0 16 22" fill="#e6c99a"><path d="M8 0C13 5 15 11 8 22C1 11 3 5 8 0Z"/></svg>
  </div>
  <div class="petal" style="left:30%; width:14px; animation-duration:9s; animation-delay:-1s">
    <svg viewBox="0 0 16 22" fill="#fbf3e6"><path d="M8 0C13 5 15 11 8 22C1 11 3 5 8 0Z"/></svg>
  </div>
  <div class="petal" style="left:44%; width:21px; animation-duration:17s; animation-delay:-10s">
    <svg viewBox="0 0 16 22" fill="#e7b6ab"><path d="M8 0C13 5 15 11 8 22C1 11 3 5 8 0Z"/></svg>
  </div>
  <div class="petal" style="left:58%; width:16px; animation-duration:13s; animation-delay:-4s">
    <svg viewBox="0 0 16 22" fill="#aab593"><path d="M8 0C11 6 10 14 8 22C6 14 5 6 8 0Z"/></svg>
  </div>
  <div class="petal" style="left:70%; width:18px; animation-duration:11s; animation-delay:-8s">
    <svg viewBox="0 0 16 22" fill="#e6c99a"><path d="M8 0C13 5 15 11 8 22C1 11 3 5 8 0Z"/></svg>
  </div>
  <div class="petal" style="left:82%; width:17px; animation-duration:16s; animation-delay:-3s">
    <svg viewBox="0 0 16 22" fill="#e7b6ab"><path d="M8 0C13 5 15 11 8 22C1 11 3 5 8 0Z"/></svg>
  </div>
  <div class="petal" style="left:93%; width:20px; animation-duration:10s; animation-delay:-6s">
    <svg viewBox="0 0 16 22" fill="#fbf3e6"><path d="M8 0C13 5 15 11 8 22C1 11 3 5 8 0Z"/></svg>
  </div>
</div>

<svg class="motif-bg" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="0.6" aria-hidden="true">
  <g transform="translate(100,100)">
    <rect x="-55" y="-55" width="110" height="110" transform="rotate(0)"/>
    <rect x="-55" y="-55" width="110" height="110" transform="rotate(45)"/>
    <circle r="78"/>
  </g>
</svg>

<main class="stage">
  <div class="arch-frame" aria-hidden="true">
    <svg viewBox="0 0 320 600" preserveAspectRatio="xMidYMin meet" fill="none" stroke="currentColor">
      <path stroke-width="2.2" d="M14 600 L14 236
        Q14 214 34 208 Q54 202 54 180 Q54 158 74 151 Q94 144 94 118 Q94 92 114 83 Q134 74 148 36
        L160 14 L172 36 Q186 74 206 83 Q226 92 226 118 Q226 144 246 151 Q266 158 266 180
        Q266 202 286 208 Q306 214 306 236 L306 600"/>
      <path stroke-width="1" opacity=".55" d="M30 600 L30 240
        Q30 222 46 217 Q62 212 62 193 Q62 174 78 168 Q94 162 94 140 Q94 118 110 110 Q126 102 136 68
        L160 30 L184 68 Q194 102 210 110 Q226 118 226 140 Q226 162 242 168 Q258 174 258 193
        Q258 212 274 217 Q290 222 290 240 L290 600"/>
      <g transform="translate(160,30)" stroke-width="1">
        <circle r="10" opacity=".7"/>
        <path d="M-10 0h20M0 -10v20M-7 -7l14 14M-7 7l14 -14" opacity=".6"/>
      </g>
    </svg>
  </div>

  <div class="card">
    <div class="garland reveal" style="animation-delay:0s" aria-hidden="true">
      <svg viewBox="0 0 320 140" fill="none">
        <g class="strand" style="transform-origin:36px 0px">
          <path d="M36 0C30 24 26 46 30 72" stroke="#9caf88" stroke-width="2" opacity=".7"/>
          <ellipse cx="26" cy="34" rx="5" ry="2.2" fill="#aab593" transform="rotate(-25 26 34)"/>
          <ellipse cx="32" cy="56" rx="5" ry="2.2" fill="#aab593" transform="rotate(20 32 56)"/>
          <g transform="translate(30,72)">
            <circle r="10" fill="#e7b6ab"/>
            <circle cx="-5" cy="-4" r="8" fill="#eccbc0"/>
            <circle cx="6" cy="-2" r="7" fill="#f3d9d1"/>
            <circle r="4.2" fill="#fbf3e6"/>
          </g>
        </g>
        <g class="strand" style="transform-origin:94px 0px">
          <path d="M94 0C90 18 86 32 88 50" stroke="#9caf88" stroke-width="2" opacity=".7"/>
          <ellipse cx="84" cy="26" rx="4.5" ry="2" fill="#aab593" transform="rotate(-20 84 26)"/>
          <g transform="translate(88,50)">
            <circle cx="-4" cy="-3" r="3.4" fill="#c7d4e0"/>
            <circle cx="4" cy="-3" r="3.4" fill="#d7dde8"/>
            <circle cx="-4" cy="4" r="3.4" fill="#d7dde8"/>
            <circle cx="4" cy="4" r="3.4" fill="#c7d4e0"/>
            <circle r="3.2" fill="#eef1f5"/>
          </g>
        </g>
        <g class="strand" style="transform-origin:160px 0px">
          <path d="M160 0C154 36 148 68 154 106" stroke="#9caf88" stroke-width="2.2" opacity=".75"/>
          <ellipse cx="148" cy="40" rx="6" ry="2.6" fill="#aab593" transform="rotate(-30 148 40)"/>
          <ellipse cx="158" cy="72" rx="6" ry="2.6" fill="#aab593" transform="rotate(25 158 72)"/>
          <g transform="translate(154,106)">
            <circle r="12" fill="#e7b6ab"/>
            <circle cx="-6" cy="-5" r="9.5" fill="#eccbc0"/>
            <circle cx="7" cy="-3" r="8.5" fill="#f3d9d1"/>
            <circle cx="0" cy="5" r="7" fill="#f6e3dc"/>
            <circle r="5" fill="#fbf3e6"/>
          </g>
        </g>
        <g class="strand" style="transform-origin:230px 0px">
          <path d="M230 0C234 18 238 32 234 54" stroke="#9caf88" stroke-width="2" opacity=".7"/>
          <ellipse cx="240" cy="28" rx="4.5" ry="2" fill="#aab593" transform="rotate(20 240 28)"/>
          <g transform="translate(234,54)">
            <circle cx="-4" cy="-3" r="3.4" fill="#d7dde8"/>
            <circle cx="4" cy="-3" r="3.4" fill="#c7d4e0"/>
            <circle cx="-4" cy="4" r="3.4" fill="#c7d4e0"/>
            <circle cx="4" cy="4" r="3.4" fill="#d7dde8"/>
            <circle r="3.2" fill="#eef1f5"/>
          </g>
        </g>
        <g class="strand" style="transform-origin:284px 0px">
          <path d="M284 0C288 26 292 50 286 76" stroke="#9caf88" stroke-width="2" opacity=".7"/>
          <ellipse cx="294" cy="38" rx="5" ry="2.2" fill="#aab593" transform="rotate(22 294 38)"/>
          <g transform="translate(286,76)">
            <circle r="9" fill="#e7b6ab"/>
            <circle cx="-5" cy="-4" r="7" fill="#eccbc0"/>
            <circle cx="5" cy="-2" r="6.4" fill="#f3d9d1"/>
            <circle r="3.8" fill="#fbf3e6"/>
          </g>
        </g>
      </svg>
    </div>
    <div class="bouquet tr"><img src="/assets/rose-bouquet.png" alt="" /></div>
    <div class="bouquet bl"><img src="/assets/rose-bouquet.png" alt="" /></div>

    <div class="photo-locket reveal" style="animation-delay:.08s">
      <img src="/assets/peony-accent.jpg" alt="" />
    </div>

    <svg class="crescent reveal" style="animation-delay:0s" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13 2A9 9 0 1 0 13 22 7.2 7.2 0 0 1 13 2Z"/>
      <path class="spark" d="M19 6l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9z" opacity=".8"/>
    </svg>

    <p class="eyebrow reveal" style="animation-delay:.1s">You are invited to<br>the engagement of</p>

    <div class="divider reveal" style="animation-delay:.2s">
      <span class="line"></span>
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.9-10-9.3C.4 8.2 2 4.5 5.6 4 8 3.6 10.3 5 12 7.3 13.7 5 16 3.6 18.4 4c3.6.5 5.2 4.2 3.6 7.7C19.5 16.1 12 21 12 21z"/></svg>
      <span class="line"></span>
    </div>

    <div class="names reveal" style="animation-delay:.3s">
      <span class="script">Thashreefa</span>
      <span class="amp">&amp;</span>
      <span class="serif">ZABEER</span>
    </div>

    <div class="hero-couple reveal" style="animation-delay:.38s">
      <img src="/assets/couple-hero.jpg" alt="" />
    </div>

    <p class="arabic-title reveal" style="animation-delay:.45s">خِطْبَتُنا</p>

    <div class="details reveal" style="animation-delay:.55s">
      <div class="detail">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/></svg>
        <span class="ar">الأحد</span>
        <div class="scratch" id="scratch-date">
          <div class="revealed">20 | 12 | 2026</div>
          <canvas id="scratch-canvas" aria-label="Scratch to reveal the date"></canvas>
        </div>
      </div>
      <div class="sep"></div>
      <div class="detail">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>
        <span class="ar">الوقت</span>
        <span class="num">11:00 AM</span>
      </div>
    </div>

    <div class="venue reveal" style="animation-delay:.65s">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 21s7-7.1 7-12a7 7 0 1 0-14 0c0 4.9 7 12 7 12z"/><circle cx="12" cy="9" r="2.4"/></svg>
      <div class="name">Bantwal Gardens</div>
      <div class="city">BANTWAL, KARNATAKA</div>
      <a class="directions" href="https://maps.app.goo.gl/swozrajHrFskRRos7" target="_blank" rel="noopener noreferrer">Get Directions →</a>
    </div>

    <div class="countdown reveal" style="animation-delay:.73s">
      <div class="cd-unit"><span class="cd-num" id="cd-days">--</span><span class="cd-label">Days</span></div>
      <div class="cd-unit"><span class="cd-num" id="cd-hours">--</span><span class="cd-label">Hrs</span></div>
      <div class="cd-unit"><span class="cd-num" id="cd-mins">--</span><span class="cd-label">Mins</span></div>
    </div>

    <div class="hero-rings reveal" style="animation-delay:.78s">
      <img src="/assets/hands-rings.png" alt="" />
    </div>

    <div class="flourish reveal" style="animation-delay:.82s">
      <svg viewBox="0 0 150 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M0 12h55 M95 12h55 M55 12c6-8 14-8 20 0 6 8 14 8 20 0"/><path d="M75 7c0 3 2 5 2 5s2-2 2-5-2-5-2-5-2 2-2 5z" fill="currentColor" stroke="none"/></svg>
    </div>

    <p class="sendoff reveal" style="animation-delay:.9s">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.9-10-9.3C.4 8.2 2 4.5 5.6 4 8 3.6 10.3 5 12 7.3 13.7 5 16 3.6 18.4 4c3.6.5 5.2 4.2 3.6 7.7C19.5 16.1 12 21 12 21z"/></svg>
      بكل حب ننتظركم
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.9-10-9.3C.4 8.2 2 4.5 5.6 4 8 3.6 10.3 5 12 7.3 13.7 5 16 3.6 18.4 4c3.6.5 5.2 4.2 3.6 7.7C19.5 16.1 12 21 12 21z"/></svg>
    </p>

    <p class="note reveal" style="animation-delay:1s">With all our love, we await you.</p>
  </div>
</main>

<script>
(function(){
  var target = new Date('2026-12-20T11:00:00+05:30').getTime();
  function tick(){
    var diff = Math.max(0, target - Date.now());
    var d = Math.floor(diff / 86400000);
    var h = Math.floor((diff % 86400000) / 3600000);
    var m = Math.floor((diff % 3600000) / 60000);
    var dEl = document.getElementById('cd-days');
    var hEl = document.getElementById('cd-hours');
    var mEl = document.getElementById('cd-mins');
    if (dEl) dEl.textContent = d;
    if (hEl) hEl.textContent = String(h).padStart(2, '0');
    if (mEl) mEl.textContent = String(m).padStart(2, '0');
  }
  tick();
  setInterval(tick, 60000);
})();

(function(){
  try {
    var canvas = document.getElementById('scratch-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) { canvas.style.display = 'none'; return; }
    var dpr = window.devicePixelRatio || 1;
    var cssW = canvas.clientWidth, cssH = canvas.clientHeight;
    canvas.width = cssW * dpr;
    canvas.height = cssH * dpr;
    ctx.scale(dpr, dpr);

    function paintFoil(){
      var g = ctx.createLinearGradient(0, 0, cssW, cssH);
      g.addColorStop(0, '#e6c99a');
      g.addColorStop(1, '#c9974f');
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, cssW, cssH);
      ctx.fillStyle = '#4a382c';
      ctx.font = '600 9px Jost, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('SCRATCH TO REVEAL', cssW / 2, cssH / 2);
    }
    paintFoil();

    var scratching = false;
    var cleared = false;

    function pos(e){
      var r = canvas.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    }
    function scratchAt(x, y){
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 14, 0, Math.PI * 2);
      ctx.fill();
    }
    function checkCleared(){
      if (cleared) return;
      var img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      var total = 0, transparent = 0;
      for (var i = 3; i < img.length; i += 4 * 37) {
        total++;
        if (img[i] < 40) transparent++;
      }
      if (total && transparent / total > 0.45) {
        cleared = true;
        canvas.style.transition = 'opacity .5s ease';
        canvas.style.opacity = '0';
        setTimeout(function(){ canvas.style.display = 'none'; }, 520);
      }
    }
    function start(e){ scratching = true; var p = pos(e); scratchAt(p[0], p[1]); }
    function move(e){ if (!scratching) return; var p = pos(e); scratchAt(p[0], p[1]); checkCleared(); }
    function end(){ scratching = false; checkCleared(); }

    canvas.addEventListener('pointerdown', start);
    canvas.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
  } catch (err) {
    var c = document.getElementById('scratch-canvas');
    if (c) c.style.display = 'none';
  }
})();

(function(){
  var gate = document.getElementById('gate');
  var audio = document.getElementById('bg-music');
  var musicBtn = document.getElementById('music-btn');
  if (!gate) return;

  function openInvitation(){
    document.body.classList.add('opened');
    gate.classList.add('closed');
    if (audio) {
      audio.play().then(function(){
        if (musicBtn) musicBtn.setAttribute('aria-pressed', 'true');
      }).catch(function(){});
    }
    setTimeout(function(){ gate.style.display = 'none'; }, 750);
    gate.removeEventListener('click', openInvitation);
    gate.removeEventListener('keydown', onGateKey);
  }
  function onGateKey(e){
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openInvitation(); }
  }
  gate.addEventListener('click', openInvitation);
  gate.addEventListener('keydown', onGateKey);

  if (musicBtn && audio) {
    musicBtn.addEventListener('click', function(){
      if (audio.paused) {
        audio.play().then(function(){ musicBtn.setAttribute('aria-pressed', 'true'); }).catch(function(){});
      } else {
        audio.pause();
        musicBtn.setAttribute('aria-pressed', 'false');
      }
    });
  }
})();
</script>
</body>
</html>`;

export async function GET() {
  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
