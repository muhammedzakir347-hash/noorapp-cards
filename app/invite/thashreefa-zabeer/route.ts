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
  body{
    min-height:100vh;
    background:
      radial-gradient(ellipse 120% 70% at 50% -10%, var(--bokeh) 0%, transparent 60%),
      radial-gradient(ellipse 100% 60% at 10% 110%, var(--blush-3) 0%, transparent 55%),
      linear-gradient(160deg, var(--blush-1) 0%, var(--blush-2) 55%, var(--blush-3) 100%);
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

  .bouquet{position:absolute; width:150px; z-index:2; pointer-events:none}
  .bouquet.tr{top:-22px; right:-26px; transform-origin:85% 15%; animation:swayTR 6s ease-in-out infinite}
  .bouquet.bl{bottom:-18px; left:-26px; transform-origin:85% 15%; animation:swayBL 6s ease-in-out infinite}
  @keyframes swayTR{0%,100%{transform:rotate(0deg)} 50%{transform:rotate(2.2deg)}}
  @keyframes swayBL{0%,100%{transform:scaleX(-1) scaleY(-1) rotate(0deg)} 50%{transform:scaleX(-1) scaleY(-1) rotate(2.2deg)}}

  .reveal{opacity:0; transform:translateY(8px); animation:rise .9s cubic-bezier(.2,.7,.25,1) forwards}
  @keyframes rise{ to{ opacity:1; transform:translateY(0); } }

  .crescent{width:34px; margin:0 auto 10px; color:var(--gold)}
  .crescent .spark{animation:twinkle 2.4s ease-in-out infinite}
  @keyframes twinkle{0%,100%{opacity:.35} 50%{opacity:1}}

  .eyebrow{font-size:12px; font-weight:600; letter-spacing:3px; text-transform:uppercase; color:var(--ink); line-height:1.6}

  .divider{display:flex; align-items:center; gap:10px; margin:14px auto; width:62%}
  .divider .line{flex:1; height:1px; background:linear-gradient(90deg, transparent, var(--gold), transparent)}
  .divider svg{width:13px; height:13px; flex:none; color:var(--gold)}

  .names{margin-top:4px; line-height:1}
  .names .script{display:block; font-family:var(--font-script); font-size:clamp(56px, 15vw, 74px); color:var(--ink)}
  .names .amp{display:block; font-family:var(--font-serif); font-style:italic; font-size:20px; color:var(--gold); margin:2px 0}
  .names .serif{display:block; font-family:var(--font-serif); font-weight:500; letter-spacing:1px; font-size:clamp(30px, 8vw, 38px); color:var(--ink)}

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

  .flourish{margin:20px auto 14px; width:140px; color:var(--gold); opacity:.85}
  .flourish svg{width:100%; height:auto; display:block}

  .sendoff{font-family:var(--font-arabic); font-size:16px; color:var(--ink); display:flex; align-items:center; justify-content:center; gap:10px}
  .sendoff svg{width:11px; height:11px; color:var(--gold)}

  .note{margin-top:24px; font-family:var(--font-body); font-size:10.5px; letter-spacing:.3px; color:var(--ink); opacity:.55}

  .countdown{margin-top:20px; display:flex; justify-content:center; gap:18px}
  .cd-unit{display:flex; flex-direction:column; align-items:center; min-width:44px}
  .cd-num{font-family:var(--font-body); font-variant-numeric:tabular-nums; font-size:21px; font-weight:600; color:var(--ink)}
  .cd-label{font-size:10px; letter-spacing:1.5px; text-transform:uppercase; color:var(--ink); opacity:.6; margin-top:2px}

  @media (prefers-reduced-motion: reduce){
    .reveal{ animation:none; opacity:1; transform:none }
    .arch-frame svg{ animation:none; opacity:1; transform:none }
    .petal{ display:none }
    .bouquet.tr, .bouquet.bl, .crescent .spark{ animation:none }
    .bouquet.bl{ transform:scaleX(-1) scaleY(-1) }
  }
  @media (max-width:380px){ .card{ padding:60px 18px 34px } .details{ gap:16px } .bouquet{ width:110px } }
</style>
</head>
<body>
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
    <svg class="bouquet tr" viewBox="0 0 150 150" fill="none" aria-hidden="true">
      <g stroke="#c9974f" stroke-width="1" opacity=".55">
        <path d="M140 10 C 125 28 108 40 86 48"/>
        <path d="M140 10 C 132 30 122 48 100 64"/>
        <path d="M140 10 C 146 26 148 44 138 62"/>
        <path d="M140 10 C 118 18 100 20 78 32"/>
      </g>
      <g fill="#e7b6ab">
        <circle cx="86" cy="48" r="9"/><circle cx="100" cy="64" r="7.5"/><circle cx="78" cy="32" r="7"/>
        <circle cx="62" cy="54" r="6"/><circle cx="118" cy="30" r="6.5"/>
      </g>
      <g fill="#fbf3e6" stroke="#c9974f" stroke-width=".5">
        <circle cx="70" cy="44" r="5"/><circle cx="92" cy="62" r="4.2"/><circle cx="50" cy="60" r="4"/>
        <circle cx="128" cy="40" r="4.4"/><circle cx="138" cy="60" r="3.6"/>
      </g>
      <g fill="#aab593" opacity=".8">
        <ellipse cx="60" cy="68" rx="6" ry="2.6" transform="rotate(-30 60 68)"/>
        <ellipse cx="108" cy="72" rx="6" ry="2.6" transform="rotate(20 108 72)"/>
        <ellipse cx="128" cy="52" rx="5" ry="2.2" transform="rotate(-10 128 52)"/>
      </g>
    </svg>
    <svg class="bouquet bl" viewBox="0 0 150 150" fill="none" aria-hidden="true">
      <g stroke="#c9974f" stroke-width="1" opacity=".55">
        <path d="M140 10 C 125 28 108 40 86 48"/>
        <path d="M140 10 C 132 30 122 48 100 64"/>
        <path d="M140 10 C 146 26 148 44 138 62"/>
        <path d="M140 10 C 118 18 100 20 78 32"/>
      </g>
      <g fill="#e7b6ab">
        <circle cx="86" cy="48" r="9"/><circle cx="100" cy="64" r="7.5"/><circle cx="78" cy="32" r="7"/>
        <circle cx="62" cy="54" r="6"/><circle cx="118" cy="30" r="6.5"/>
      </g>
      <g fill="#fbf3e6" stroke="#c9974f" stroke-width=".5">
        <circle cx="70" cy="44" r="5"/><circle cx="92" cy="62" r="4.2"/><circle cx="50" cy="60" r="4"/>
        <circle cx="128" cy="40" r="4.4"/><circle cx="138" cy="60" r="3.6"/>
      </g>
      <g fill="#aab593" opacity=".8">
        <ellipse cx="60" cy="68" rx="6" ry="2.6" transform="rotate(-30 60 68)"/>
        <ellipse cx="108" cy="72" rx="6" ry="2.6" transform="rotate(20 108 72)"/>
        <ellipse cx="128" cy="52" rx="5" ry="2.2" transform="rotate(-10 128 52)"/>
      </g>
    </svg>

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

    <p class="arabic-title reveal" style="animation-delay:.45s">خِطْبَتُنا</p>

    <div class="details reveal" style="animation-delay:.55s">
      <div class="detail">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/></svg>
        <span class="ar">الأحد</span>
        <span class="num">20 | 12 | 2026</span>
      </div>
      <div class="sep"></div>
      <div class="detail">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>
        <span class="ar">الوقت</span>
        <span class="num">To follow</span>
      </div>
    </div>

    <div class="venue reveal" style="animation-delay:.65s">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 21s7-7.1 7-12a7 7 0 1 0-14 0c0 4.9 7 12 7 12z"/><circle cx="12" cy="9" r="2.4"/></svg>
      <div class="name">Bantwal Garden</div>
      <div class="city">BANTWAL</div>
    </div>

    <div class="countdown reveal" style="animation-delay:.73s">
      <div class="cd-unit"><span class="cd-num" id="cd-days">--</span><span class="cd-label">Days</span></div>
      <div class="cd-unit"><span class="cd-num" id="cd-hours">--</span><span class="cd-label">Hrs</span></div>
      <div class="cd-unit"><span class="cd-num" id="cd-mins">--</span><span class="cd-label">Mins</span></div>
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
  var target = new Date('2026-12-20T00:00:00+05:30').getTime();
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
