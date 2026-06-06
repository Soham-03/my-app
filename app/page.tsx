"use client";

import { useEffect, useRef, useState, useCallback } from "react";

// ─── Floating sunflower particles ────────────────────────────────────────────
function SunflowerPetal({ style }: { style: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 40 40" width="32" height="32" style={style}
      className="sunflower-particle" aria-hidden="true">
      <circle cx="20" cy="20" r="8" fill="#7c4e00" />
      {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg, i) => (
        <ellipse key={i} cx="20" cy="20" rx="4" ry="10" fill="#f5c800"
          transform={`rotate(${deg} 20 20) translate(0 -14)`}
          style={{ transformOrigin: "20px 20px" }} />
      ))}
    </svg>
  );
}

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 5.7 + 3) % 100}%`,
  animDelay: `${(i * 0.73) % 12}s`,
  animDuration: `${12 + (i * 1.1) % 10}s`,
  size: 18 + (i * 3.7) % 24,
  opacity: 0.18 + (i * 0.02) % 0.32,
}));

// ─── Typewriter hook ──────────────────────────────────────────────────────────
function useTypewriter(text: string, speed = 55, startDelay = 200) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    setDisplayed(""); setDone(false);
    let i = 0;
    const t0 = setTimeout(() => {
      const iv = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) { clearInterval(iv); setDone(true); }
      }, speed);
      return () => clearInterval(iv);
    }, startDelay);
    return () => clearTimeout(t0);
  }, [text, speed, startDelay]);
  return { displayed, done };
}

// ─── Scroll reveal ────────────────────────────────────────────────────────────
function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) { (e.target as HTMLElement).classList.add("revealed"); obs.unobserve(e.target); }
      }), { threshold: 0.10 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

// ─── Ruled paper lines ────────────────────────────────────────────────────────
function RuledLines({ count = 22, lineH = 32, topOffset = 28 }: { count?: number; lineH?: number; topOffset?: number }) {
  return (
    <div className="ruled-lines-wrap" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="ruled-line" style={{ top: topOffset + i * lineH }} />
      ))}
    </div>
  );
}

// ─── Image with fallback ──────────────────────────────────────────────────────
function Img({ src, alt, className, width, height, loading = "lazy" }: {
  src: string; alt: string; className?: string; width?: number; height?: number; loading?: "lazy"|"eager";
}) {
  const [err, setErr] = useState(false);
  if (err) return (
    <div className={"img-fallback " + (className ?? "")} aria-label={alt}>
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
        <path d="M21 15l-5-5L5 21"/>
      </svg>
      <span>{src}</span>
    </div>
  );
  return <img src={`/${src}`} alt={alt} className={className} width={width} height={height}
    loading={loading} decoding="async" onError={() => setErr(true)} />;
}

// ─── Video with fullscreen support ───────────────────────────────────────────
function Vid({ src, className, showFullscreen = false }: { src: string; className?: string; showFullscreen?: boolean }) {
  const [err, setErr] = useState(false);
  const vidRef = useRef<HTMLVideoElement>(null);

  const goFullscreen = () => {
    const v = vidRef.current;
    if (!v) return;
    if (v.requestFullscreen) v.requestFullscreen();
    else if ((v as any).webkitEnterFullscreen) (v as any).webkitEnterFullscreen();
  };

  if (err) return (
    <div className={"video-fallback " + (className ?? "")} aria-label={src}>
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <polygon points="5 3 19 12 5 21 5 3"/>
      </svg>
      <span style={{ fontSize: "0.8rem", opacity: 0.7 }}>{src}</span>
    </div>
  );
  return (
    <div style={{ position: "relative" }}>
      <video ref={vidRef} src={`/${src}`} className={className} controls playsInline preload="metadata"
        onError={() => setErr(true)} />
      {showFullscreen && (
        <button className="fullscreen-btn" onClick={goFullscreen} aria-label="View fullscreen">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>
          </svg>
        </button>
      )}
    </div>
  );
}

// ─── Heart burst ──────────────────────────────────────────────────────────────
function HeartBurst({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <div className="heart-burst" aria-hidden="true">
      {Array.from({ length: 12 }).map((_, i) => (
        <span key={i} className="burst-heart" style={{ "--i": i } as React.CSSProperties}>
          {i % 3 === 0 ? "🌻" : "♥"}
        </span>
      ))}
    </div>
  );
}

// ─── Sunflower intro ──────────────────────────────────────────────────────────
const INTRO_FLOWERS = [
  { x: 50, y: 50, delay: 0,    size: 1.05 },
  { x: 20, y: 30, delay: 0.20, size: 0.82 },
  { x: 80, y: 28, delay: 0.30, size: 0.78 },
  { x: 15, y: 70, delay: 0.38, size: 0.90 },
  { x: 85, y: 68, delay: 0.44, size: 0.85 },
  { x: 50, y: 14, delay: 0.52, size: 0.70 },
  { x: 50, y: 86, delay: 0.57, size: 0.72 },
  { x: 35, y: 50, delay: 0.62, size: 0.65 },
  { x: 65, y: 50, delay: 0.66, size: 0.65 },
  { x: 7,  y: 45, delay: 0.72, size: 0.58 },
  { x: 93, y: 45, delay: 0.76, size: 0.58 },
  { x: 28, y: 11, delay: 0.80, size: 0.52 },
  { x: 72, y: 11, delay: 0.84, size: 0.52 },
  { x: 28, y: 89, delay: 0.88, size: 0.52 },
  { x: 72, y: 89, delay: 0.92, size: 0.52 },
  { x: 5,  y: 15, delay: 0.96, size: 0.44 },
  { x: 95, y: 15, delay: 1.00, size: 0.44 },
  { x: 5,  y: 85, delay: 1.04, size: 0.44 },
  { x: 95, y: 85, delay: 1.08, size: 0.44 },
];

function BigSunflower({ x, y, delay, size, phase }: {
  x: number; y: number; delay: number; size: number; phase: "grow"|"open"|"vanish";
}) {
  const dim = 200 * size;
  const cx = dim / 2; const cy = dim / 2;
  const petalRx = 18 * size; const petalRy = 44 * size;
  const pd = 56 * size;
  const coreR = 28 * size; const innerR = 22 * size;
  return (
    <div className={"intro-flower intro-flower--" + phase}
      style={{ position:"absolute", left: x+"%", top: y+"%", transform:"translate(-50%,-50%)",
        width: dim, height: dim, "--bloom-delay": delay+"s" } as React.CSSProperties}
      aria-hidden="true">
      <svg width={dim} height={dim} viewBox={`0 0 ${dim} ${dim}`} overflow="visible">
        <line x1={cx} y1={cy+coreR} x2={cx} y2={dim} stroke="#5a8a00" strokeWidth={5*size} strokeLinecap="round"/>
        {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg, i) => (
          <ellipse key={i} className={"intro-petal intro-petal-"+(i%2)}
            cx={cx} cy={cy} rx={petalRx} ry={petalRy}
            fill={i%2===0?"#f5c800":"#e8b800"}
            transform={`rotate(${deg} ${cx} ${cy}) translate(0 -${pd})`}/>
        ))}
        <circle cx={cx} cy={cy} r={coreR} fill="#5c3600"/>
        <circle cx={cx} cy={cy} r={innerR} fill="#7c4e00"/>
        {[0,45,90,135,180,225,270,315].map((deg,i) => (
          <circle key={i}
            cx={cx+Math.cos(deg*Math.PI/180)*innerR*0.55}
            cy={cy+Math.sin(deg*Math.PI/180)*innerR*0.55}
            r={3.5*size} fill="#4a2800"/>
        ))}
      </svg>
    </div>
  );
}

function SunflowerIntro({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<"grow"|"open"|"vanish">("grow");
  const [gone, setGone] = useState(false);
  const cb = useCallback(() => onDone(), [onDone]);
  useEffect(() => {
    const t1 = setTimeout(() => setPhase("open"),   1400);
    const t2 = setTimeout(() => setPhase("vanish"), 3200);
    const t3 = setTimeout(() => { setGone(true); cb(); }, 5000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [cb]);
  if (gone) return null;
  const isVanishing = phase === "vanish";
  return (
    <div className={"intro-overlay"+(isVanishing?" intro-overlay--vanish":"")} aria-hidden="true">
      <div className="intro-bg-glow"/>
      {INTRO_FLOWERS.map((f, i) => <BigSunflower key={i} {...f} phase={phase}/>)}
      <div className="intro-text-wrap">
        <p className={"intro-for-you"+(isVanishing?" intro-for-you--fade":"")}>this is for you 🌻</p>
        {phase === "open" && <p className={"intro-sub"+(isVanishing?" intro-sub--fade":"")}>open your heart</p>}
      </div>
    </div>
  );
}

// ─── Song player ──────────────────────────────────────────────────────────────
function SongPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [err, setErr] = useState(false);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) { a.pause(); setPlaying(false); }
    else { a.play().then(() => setPlaying(true)).catch(() => setErr(true)); }
  };

  return (
    <div className="song-player reveal">
      <audio ref={audioRef} src="/gg.mp3" loop onError={() => setErr(true)} />
      <div className="song-inner">
        <div className="song-icon-wrap">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
          </svg>
        </div>
        <div className="song-info">
          <p className="song-title">A song I dedicate to you</p>
          <p className="song-subtitle">
            {err ? "add gg.mp3 to /public to play" : "every word of this is for you, no cap."}
          </p>
        </div>
        <button className="song-play-btn" onClick={toggle} aria-label={playing ? "Pause song" : "Play song"}>
          {playing ? (
            <>
              <span className="bar"/><span className="bar"/>
            </>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <polygon points="5 3 19 12 5 21 5 3"/>
            </svg>
          )}
        </button>
        {playing && (
          <div className="song-waves" aria-hidden="true">
            {[1,2,3,4,5].map(i => <span key={i} className="wave" style={{ "--wi": i } as React.CSSProperties}/>)}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Journal entries ──────────────────────────────────────────────────────────
// 1.jpg = orange wall selfie leaning on shoulder
// 2.jpg = biting/kissing cheek, laughing
// 3.jpg = cozy cheek to cheek smiling
// 5.jpg = coconut water outside day
// 6.mp4, 8.mp4, 9.mp4(sunset), 12.mp4(the one) = videos
const JOURNAL_ENTRIES = [
  {
    type: "photo" as const,
    date: "that one afternoon",
    title: "look at you just being there.",
    body: `This photo does something to me every time I see it. You're leaning on me against that bright orange wall and you looked so at ease, so comfortable — like that's just where you belong. And honestly? You do. Right there, next to me. I keep coming back to this picture because I can literally feel that afternoon when I look at it. You didn't even try to look good — you just did.`,
    media: "1.jpg",
    align: "right" as const,
  },
  {
    type: "photo" as const,
    date: "okay this one lmao",
    title: "you literally bit me 💀",
    body: `I don't even know what was happening here but you were laughing and then you just went for it and I was dying. This is so us. Like no one sees this side of you — the goofy, chaotic, biting-people-for-no-reason side — and I love that I get to keep this. I think I was begging you to stop and also hoping you wouldn't? I don't know. I just know I was the happiest I'd been in a long time.`,
    media: "3.jpg",
    align: "left" as const,
  },
  {
    type: "video" as const,
    date: "my favourite memory",
    title: "the sunset and you.",
    body: `I have this video saved and I've watched it more times than I'm willing to admit. The sky was doing its thing — all orange and gold — and then there was you. I had my two favourite things in the same frame and I just held my phone up because I didn't want to lose it. The sun set that day like it always does. But you — you stayed. And that's what gets me.`,
    media: "9.mp4",
    align: "right" as const,
  },
  {
    type: "photo" as const,
    date: "just us being us",
    title: "this smile. god, this smile.",
    body: `Look at you. Cheeks squished, eyes soft, that little smile you do when you're actually happy — not the posed one, the real one. I have this one saved as my favourite. On bad days I look at this and everything just gets quieter. You have no idea how much you carry without even knowing it. You're just smiling in a picture and you've already made everything better.`,
    media: "2.jpg",
    align: "left" as const,
  },
  {
    type: "video" as const,
    date: "random day, everything day",
    title: "you were just existing.",
    body: `This video is nothing special on the surface — just us messing around — but I keep it because of how you were that day. So easy. So you. I remember watching you and thinking there's nobody else in the world I'd rather be doing nothing with. You make the most ordinary days feel like something I'd want to hold onto. And I do hold onto them. All of them.`,
    media: "6.mp4",
    align: "right" as const,
  },
  {
    type: "video" as const,
    date: "THE BHANND SHURTIKA is always gonna be my favourite, lovee youuu",
    title: "okay this day was everything.",
    body: `Carters and Drunk you are always gonna be my fav combo :)`,
    media: "8.mp4",
    align: "left" as const,
  },
];

// ─── Gallery photos (1–5) ─────────────────────────────────────────────────────
const GALLERY_IMAGES = [
  { src: "1.jpg",  caption: "my favourite wall 🧡" },
  { src: "3.jpg",  caption: "chaotic as always 😭" },
  { src: "2.jpg",  caption: "the smile that gets me every time" },
  { src: "5.jpg",  caption: "coconut water & you, peak day" },
];

// ─── End videos (10, 11, 12) ──────────────────────────────────────────────────
const END_VIDEOS = [
  {
    src: "10.mp4",
    caption: "you didn't know I'll save this",
    sub: "That's why it's perfect. That's the real you — and honestly, the real you is my favourite person.",
  },
  {
    src: "11.mp4",
    caption: "us doing absolutely nothing",
    sub: "And it was still one of the best days. You just do that — turn ordinary into something I want to keep.",
  },
  {
    src: "12.mp4",
    caption: "the day I knew. I was just gone gone.",
    sub: "Legit from this moment I was done for. Completely. No going back. And I don't want to.",
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Page() {
  useScrollReveal();
  const [introDone, setIntroDone] = useState(false);
  const [heartActive, setHeartActive] = useState(false);
  const [tapCount, setTapCount] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const { displayed: typedLine1, done: done1 } = useTypewriter("For you, my love.", 70, 400);
  const { displayed: typedLine2 } = useTypewriter(
    "A little corner of the universe — entirely, only, yours.",
    42, done1 ? 300 : 999999
  );

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const onScroll = () => hero.style.setProperty("--py", `${window.scrollY * 0.32}px`);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleHeart = () => {
    setHeartActive(true);
    setTapCount(c => c + 1);
    setTimeout(() => setHeartActive(false), 1300);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700&family=Lato:wght@300;400;700&display=swap');
        :root {
          --y50:#fffde7;--y100:#fff9c4;--y300:#f5c800;--y400:#e6b800;--y500:#c89a00;
          --brown:#3d2200;--brown-mid:#6b3d00;--brown-lt:#a0622a;
          --cream:#fdf9ef;--cream2:#faf5e4;--paper:#f8f2de;--paper2:#f4eccc;--paper-line:#e2d0a8;
          --text:#2c1a00;--text-m:#7a5a2a;--text-f:#b89a6a;
          --fd:'Playfair Display',Georgia,serif;--fb:'Lato','Helvetica Neue',sans-serif;
          --sh:0 4px 24px rgba(60,30,0,.10);--shc:0 8px 40px rgba(60,30,0,.14);
          --tr:220ms cubic-bezier(.16,1,.3,1);
        }
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        html{scroll-behavior:smooth;-webkit-font-smoothing:antialiased;}
        body{background:var(--cream);color:var(--text);font-family:var(--fb);
          font-size:clamp(1rem,.95rem + .25vw,1.125rem);line-height:1.78;overflow-x:hidden;}
        img,video{display:block;max-width:100%;height:auto;}
        p{max-width:68ch;}

        /* Particles */
        .particles{position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden;}
        .sunflower-particle{position:absolute;bottom:-60px;animation:floatUp linear infinite;will-change:transform,opacity;}
        @keyframes floatUp{0%{transform:translateY(0) rotate(0deg);opacity:0;}10%{opacity:.28;}85%{opacity:.28;}100%{transform:translateY(-110vh) rotate(400deg);opacity:0;}}

        /* Scroll reveal */
        .reveal{opacity:0;transform:translateY(36px);
          transition:opacity .75s cubic-bezier(.16,1,.3,1) var(--delay,0ms),transform .75s cubic-bezier(.16,1,.3,1) var(--delay,0ms);}
        .reveal.revealed{opacity:1;transform:none;}

        /* Ruled lines */
        .ruled-lines-wrap{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0;}
        .ruled-line{position:absolute;left:0;right:0;height:1px;background:var(--paper-line);opacity:.55;}

        /* ── HERO ── */
        .hero{position:relative;min-height:100svh;display:grid;place-items:center;
          text-align:center;padding:clamp(3rem,8vw,7rem) clamp(1.5rem,5vw,3rem);
          background:linear-gradient(170deg,#fff9e0 0%,#fdf3c0 40%,#fce87a 80%,#f5c800 100%);overflow:hidden;}
        .hero::after{content:'';position:absolute;inset:0;
          background:radial-gradient(ellipse 100% 100% at 50% 50%,transparent 55%,rgba(60,30,0,.13) 100%);
          pointer-events:none;z-index:1;}
        .hero-bg{position:absolute;inset:0;z-index:0;transform:translateY(var(--py,0));will-change:transform;}
        .hero-bg img{width:100%;height:100%;object-fit:cover;opacity:.17;filter:sepia(.5) saturate(1.4);}
        .hero-grain{position:absolute;inset:0;z-index:0;pointer-events:none;
          background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.04'/%3E%3C/svg%3E");opacity:.45;}
        .hero-glow{position:absolute;inset:0;z-index:0;
          background:radial-gradient(ellipse 70% 55% at 50% 42%,rgba(255,230,50,.45) 0%,transparent 70%);
          animation:glowPulse 4s ease-in-out infinite alternate;}
        @keyframes glowPulse{0%{opacity:.7;transform:scale(1);}100%{opacity:1;transform:scale(1.06);}}
        .hero-content{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:.6rem;}
        .hero-sunflower{margin-bottom:.5rem;animation:heroSpin 20s linear infinite;filter:drop-shadow(0 4px 18px rgba(200,154,0,.35));}
        @keyframes heroSpin{to{transform:rotate(360deg);}}
        .hero-h1{font-family:var(--fd);font-size:clamp(2.8rem,5.5vw+1rem,6.5rem);font-weight:700;color:var(--brown);
          line-height:1.08;letter-spacing:-.015em;text-shadow:0 2px 24px rgba(180,120,0,.2);min-height:1.2em;}
        .hero-h1 .cursor{display:inline-block;width:3px;height:.85em;background:var(--brown-mid);
          margin-left:3px;animation:blink .9s step-end infinite;vertical-align:text-bottom;}
        @keyframes blink{0%,100%{opacity:1;}50%{opacity:0;}}
        .hero-sub{font-family:var(--fd);font-style:italic;font-size:clamp(1rem,1.6vw,1.45rem);
          color:var(--brown-mid);max-width:52ch;line-height:1.5;min-height:1.6em;
          animation:fadeInUp .9s cubic-bezier(.16,1,.3,1) .2s both;}
        @keyframes fadeInUp{from{opacity:0;transform:translateY(22px);}to{opacity:1;transform:none;}}
        .hero-quote{font-family:var(--fd);font-style:italic;font-size:clamp(.88rem,1.2vw,1.05rem);
          color:var(--text-f);margin-top:.3rem;animation:fadeInUp .9s cubic-bezier(.16,1,.3,1) .8s both;}
        .hero-quote::before{content:'" ';}
        .hero-quote::after{content:' "'}
        .hero-date{font-family:var(--fb);font-size:.78rem;letter-spacing:.15em;text-transform:uppercase;
          color:var(--text-f);margin-top:.6rem;animation:fadeInUp .9s cubic-bezier(.16,1,.3,1) 1.1s both;}
        .hero-rule{width:clamp(60px,12vw,120px);height:1px;
          background:linear-gradient(90deg,transparent,var(--y400),transparent);
          margin:.6rem 0;animation:fadeInUp .9s cubic-bezier(.16,1,.3,1) 1.3s both;}
        .heart-btn{display:inline-flex;align-items:center;gap:.6rem;background:none;
          border:1.5px solid rgba(180,100,0,.18);border-radius:99px;padding:.55rem 1.6rem;
          font-family:var(--fd);font-style:italic;font-size:1rem;color:var(--brown-mid);cursor:pointer;
          transition:background var(--tr),transform var(--tr),border-color var(--tr);
          animation:fadeInUp .9s cubic-bezier(.16,1,.3,1) 1.5s both;position:relative;}
        .heart-btn:hover{background:rgba(245,200,0,.18);border-color:var(--y400);}
        .heart-btn:active{transform:scale(.93);}
        .heart-btn .hb-icon{font-size:1.5rem;animation:hbPulse 1.8s ease-in-out infinite;}
        @keyframes hbPulse{0%,100%{transform:scale(1);}50%{transform:scale(1.18);}}
        .hero-tap-note{font-size:.8rem;color:var(--text-f);font-style:italic;animation:fadeInUp .5s ease both;min-height:1.2em;}
        .scroll-arrow{position:absolute;bottom:2rem;left:50%;transform:translateX(-50%);
          z-index:2;color:var(--brown-mid);opacity:.45;animation:scrollBounce 2.2s ease-in-out infinite;}
        @keyframes scrollBounce{0%,100%{transform:translateX(-50%) translateY(0);}50%{transform:translateX(-50%) translateY(11px);}}

        /* ── SONG PLAYER ── */
        .song-player{margin:2rem auto 0;max-width:520px;}
        .song-inner{
          display:flex;align-items:center;gap:1rem;
          background:rgba(255,248,200,.6);border:1px solid rgba(200,154,0,.22);
          border-radius:12px;padding:.9rem 1.2rem;
          box-shadow:0 2px 16px rgba(60,30,0,.07);
          backdrop-filter:blur(4px);
        }
        .song-icon-wrap{color:var(--brown-mid);flex-shrink:0;opacity:.8;}
        .song-info{flex:1;min-width:0;}
        .song-title{font-family:var(--fd);font-style:italic;font-size:.95rem;color:var(--brown);line-height:1.3;max-width:100%;}
        .song-subtitle{font-size:.76rem;color:var(--text-f);margin-top:.15rem;max-width:100%;}
        .song-play-btn{
          display:flex;align-items:center;justify-content:center;flex-shrink:0;
          width:38px;height:38px;border-radius:50%;
          background:var(--y300);color:var(--brown);border:none;cursor:pointer;
          transition:background var(--tr),transform var(--tr);
          box-shadow:0 2px 10px rgba(200,154,0,.3);
        }
        .song-play-btn:hover{background:var(--y400);transform:scale(1.08);}
        .song-play-btn .bar{display:inline-block;width:3px;height:12px;background:var(--brown);border-radius:2px;margin:0 1px;}
        .song-waves{display:flex;align-items:flex-end;gap:2px;height:20px;flex-shrink:0;}
        .wave{display:inline-block;width:3px;background:var(--y400);border-radius:2px;
          animation:waveAnim .8s ease-in-out infinite alternate;
          animation-delay:calc(var(--wi)*0.12s);}
        @keyframes waveAnim{0%{height:4px;}100%{height:18px;}}

        /* ── SECTIONS ── */
        .section{padding:clamp(4rem,8vw,7rem) clamp(1.5rem,5vw,4rem);position:relative;z-index:1;}
        .section-inner{max-width:920px;margin:0 auto;}
        .section-label{font-family:var(--fb);font-size:.76rem;letter-spacing:.2em;text-transform:uppercase;color:var(--y500);margin-bottom:.5rem;display:block;}
        .section-title{font-family:var(--fd);font-size:clamp(1.9rem,3.5vw,3.2rem);color:var(--brown);line-height:1.14;margin-bottom:1rem;}
        .gold-rule{width:56px;height:3px;background:linear-gradient(90deg,var(--y300),var(--y500));border-radius:99px;margin:1rem 0 2.5rem;}

        /* ── JOURNAL ── */
        .journal-bg{background:var(--paper);border-top:1px solid var(--paper-line);border-bottom:1px solid var(--paper-line);}
        .paper-wrap{background:var(--paper);border-radius:3px;
          box-shadow:var(--shc),inset 0 0 0 1px rgba(120,80,0,.07);
          padding:clamp(2rem,5vw,4rem) clamp(1.5rem,5vw,3.5rem);
          position:relative;overflow:hidden;}
        .paper-spine{position:absolute;left:54px;top:0;bottom:0;width:2px;background:rgba(220,160,80,.2);z-index:1;}

        .journal-entry{display:grid;grid-template-columns:1fr 1fr;
          gap:clamp(1.5rem,4vw,3rem);align-items:center;
          margin-bottom:clamp(3.5rem,7vw,5.5rem);position:relative;z-index:1;}
        .journal-entry:last-child{margin-bottom:0;}
        .journal-entry.flip{direction:rtl;}
        .journal-entry.flip>*{direction:ltr;}

        .entry-text{position:relative;}
        .entry-date{font-size:.74rem;letter-spacing:.15em;text-transform:uppercase;color:var(--y500);margin-bottom:.35rem;}
        .entry-title{font-family:var(--fd);font-style:italic;font-size:clamp(1.3rem,2.4vw,1.85rem);color:var(--brown);line-height:1.25;margin-bottom:.85rem;}
        .entry-body{font-size:.98rem;color:var(--text-m);line-height:1.90;}

        .entry-media-wrap{position:relative;}
        .polaroid-tape{position:absolute;top:-11px;left:50%;transform:translateX(-50%) rotate(-1.5deg);
          width:50px;height:15px;background:rgba(255,218,60,.75);border-radius:2px;box-shadow:0 1px 4px rgba(0,0,0,.09);z-index:3;}
        .entry-photo{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:2px;box-shadow:var(--shc);
          transition:transform var(--tr),box-shadow var(--tr);position:relative;z-index:2;}
        .entry-media-wrap:hover .entry-photo{transform:scale(1.03) rotate(.6deg);box-shadow:0 16px 56px rgba(60,30,0,.22);}
        .img-fallback{width:100%;aspect-ratio:4/5;background:var(--y100);border-radius:2px;box-shadow:var(--shc);
          display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;color:var(--text-m);font-size:.82rem;}

        .entry-video-card{position:relative;z-index:2;border-radius:4px;overflow:hidden;box-shadow:var(--shc);background:#1a0a00;}
        .entry-video-card video{width:100%;aspect-ratio:16/9;object-fit:cover;display:block;}
        .entry-video-cap{background:linear-gradient(to top,rgba(20,8,0,.85) 0%,transparent 100%);
          padding:.9rem 1rem .75rem;position:absolute;bottom:0;left:0;right:0;}
        .entry-video-cap p{font-family:var(--fd);font-style:italic;color:rgba(255,230,100,.92);font-size:.86rem;line-height:1.4;max-width:100%;}
        .entry-video-card .fullscreen-btn{position:absolute;top:.6rem;right:.6rem;z-index:5;}
        .video-fallback{width:100%;aspect-ratio:16/9;background:var(--y100);border-radius:4px;
          display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.6rem;color:var(--text-m);}
        .entry-sunset-quote{margin-top:1rem;padding:.75rem 1rem;
          border-left:3px solid var(--y400);background:rgba(245,200,0,.08);border-radius:0 4px 4px 0;}
        .entry-sunset-quote p{font-family:var(--fd);font-style:italic;font-size:.9rem;color:var(--brown-mid);line-height:1.65;max-width:100%;}

        /* Fullscreen button */
        .fullscreen-btn{
          display:flex;align-items:center;justify-content:center;
          width:32px;height:32px;border-radius:6px;
          background:rgba(0,0,0,.45);border:none;cursor:pointer;
          color:rgba(255,240,150,.9);transition:background var(--tr);
        }
        .fullscreen-btn:hover{background:rgba(0,0,0,.7);}

        /* ── GALLERY ── */
        .gallery-bg{background:linear-gradient(180deg,var(--cream) 0%,var(--y50) 100%);}
        .gallery-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(210px,100%),1fr));gap:.9rem;margin-top:2.5rem;}
        .photo-card{cursor:pointer;transition:transform var(--tr);}
        .photo-card:hover{transform:translateY(-7px) rotate(.6deg);}
        .photo-card img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:2px;box-shadow:var(--shc);}
        .photo-card .img-fallback{aspect-ratio:1;}
        .photo-card-caption{margin-top:.4rem;font-size:.8rem;color:var(--text-m);font-style:italic;text-align:center;padding:0 .2rem;}

        /* ── END VIDEOS ── */
        .video-section-bg{background:var(--cream2);border-top:1px solid var(--paper-line);}
        .video-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(280px,100%),1fr));gap:1.5rem;margin-top:2.5rem;}
        .video-card{transition:transform var(--tr);}
        .video-card:hover{transform:translateY(-5px);}
        .video-card>div{position:relative;}
        .video-card video{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:4px;box-shadow:var(--shc);background:var(--y100);}
        .video-card .video-fallback{border-radius:4px;box-shadow:var(--shc);}
        .video-card .fullscreen-btn{position:absolute;top:.5rem;right:.5rem;}
        .video-card-text{margin-top:.55rem;}
        .video-card-caption{font-size:.9rem;color:var(--brown-mid);font-weight:700;font-family:var(--fd);font-style:italic;text-align:center;}
        .video-card-sub{font-size:.82rem;color:var(--text-f);text-align:center;margin-top:.25rem;line-height:1.55;font-style:italic;max-width:100%;}

        /* ── LETTER ── */
        .letter-bg{background:linear-gradient(160deg,#fffde7 0%,#fdf3c0 100%);border-top:1px solid var(--paper-line);}
        .letter-paper{max-width:680px;margin:0 auto;background:white;border-radius:2px;box-shadow:var(--shc);
          padding:clamp(2.5rem,6vw,5rem) clamp(2rem,5vw,4.5rem);position:relative;overflow:hidden;}
        .letter-content{position:relative;z-index:1;}
        .letter-greeting{font-family:var(--fd);font-style:italic;font-size:clamp(1.2rem,2vw,1.6rem);color:var(--brown);margin-bottom:1.6rem;}
        .letter-body p{color:var(--text-m);line-height:1.92;font-size:1rem;margin-bottom:1.3rem;max-width:100%;}
        .letter-sign{font-family:var(--fd);font-style:italic;font-size:clamp(1.3rem,2.5vw,2rem);color:var(--brown);margin-top:2rem;}
        .wax-seal{position:absolute;bottom:-22px;right:32px;width:52px;height:52px;
          background:radial-gradient(circle,#e05090 60%,#b03070 100%);border-radius:50%;
          display:flex;align-items:center;justify-content:center;color:white;font-size:1.4rem;
          box-shadow:0 4px 16px rgba(180,0,80,.25);animation:sealWiggle 4s ease-in-out infinite;}
        @keyframes sealWiggle{0%,100%{transform:rotate(-4deg);}50%{transform:rotate(4deg);}}

        /* ── OUTRO ── */
        .outro-bg{background:linear-gradient(160deg,#fffbdf 0%,#fce87a 60%,#f5c800 100%);
          text-align:center;padding:clamp(5rem,10vw,9rem) clamp(1.5rem,5vw,4rem);position:relative;overflow:hidden;}
        .outro-h2{font-family:var(--fd);font-size:clamp(2.2rem,5vw,5.5rem);color:var(--brown);line-height:1.1;margin-bottom:1.1rem;}
        .outro-sub{font-family:var(--fd);font-style:italic;font-size:clamp(1.1rem,2vw,1.5rem);color:var(--brown-mid);}
        .outro-hearts{display:flex;justify-content:center;gap:1rem;margin-top:2.5rem;font-size:2rem;animation:hbPulse 2s ease-in-out infinite;}

        /* ── HEART BURST ── */
        .heart-burst{position:absolute;top:50%;left:50%;pointer-events:none;z-index:10;}
        .burst-heart{position:absolute;font-size:1.3rem;animation:burst 1.2s ease-out forwards;
          animation-delay:calc(var(--i)*55ms);opacity:0;}
        @keyframes burst{
          0%{transform:translate(-50%,-50%) scale(0);opacity:1;}60%{opacity:1;}
          100%{transform:translate(calc(-50% + (var(--i) - 6)*28px),calc(-50% - 65px - var(--i)*7px)) scale(.25);opacity:0;}}

        /* ── INTRO OVERLAY ── */
        .intro-overlay{position:fixed;inset:0;z-index:9999;background:#fffde0;pointer-events:all;overflow:hidden;transition:opacity 2s cubic-bezier(.4,0,.2,1);}
        .intro-overlay--vanish{opacity:0;pointer-events:none;}
        .intro-bg-glow{position:absolute;inset:0;background:radial-gradient(ellipse 80% 80% at 50% 50%,#fff8a0 0%,#ffdf30 60%,#f5c800 100%);animation:introGlow 2s ease-in-out infinite alternate;}
        @keyframes introGlow{0%{opacity:.75;transform:scale(1);}100%{opacity:1;transform:scale(1.07);}}
        .intro-flower{pointer-events:none;}
        .intro-flower--grow{opacity:0;animation:iGrow 1s cubic-bezier(.34,1.56,.64,1) forwards;animation-delay:var(--bloom-delay);}
        @keyframes iGrow{0%{opacity:0;transform:translate(-50%,-50%) scale(0) rotate(-25deg);}50%{opacity:1;}100%{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(0deg);}}
        .intro-flower--open{opacity:1;animation:iSway 1.6s ease-in-out infinite alternate;animation-delay:calc(var(--bloom-delay)*.2);transform:translate(-50%,-50%) scale(1);}
        @keyframes iSway{0%{transform:translate(-50%,-50%) scale(1) rotate(-4deg);}100%{transform:translate(-50%,-50%) scale(1.09) rotate(4deg);}}
        .intro-flower--open .intro-petal-0{animation:pPop .55s cubic-bezier(.34,1.56,.64,1) both;}
        .intro-flower--open .intro-petal-1{animation:pPop .55s cubic-bezier(.34,1.56,.64,1) .14s both;}
        @keyframes pPop{0%{transform:scale(.2);opacity:.4;}100%{transform:scale(1);opacity:1;}}
        .intro-flower--vanish{animation:iVanish 1.9s cubic-bezier(.4,0,.6,1) forwards;animation-delay:calc(var(--bloom-delay)*.35);}
        @keyframes iVanish{0%{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(0deg);}25%{opacity:1;transform:translate(-50%,-50%) scale(1.2) rotate(7deg);}100%{opacity:0;transform:translate(-50%,calc(-50% - 130px)) scale(.04) rotate(55deg);}}
        .intro-text-wrap{position:absolute;inset:0;z-index:20;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.6rem;pointer-events:none;}
        .intro-for-you{font-family:'Playfair Display',Georgia,serif;font-style:italic;font-size:clamp(2rem,6vw,4.2rem);color:#3d2200;text-shadow:0 2px 28px rgba(245,200,0,.7),0 0 60px rgba(255,220,0,.4);animation:iTextBreathe 1.5s ease-in-out infinite alternate;letter-spacing:.02em;}
        .intro-sub{font-family:'Playfair Display',Georgia,serif;font-style:italic;font-size:clamp(1rem,2vw,1.4rem);color:#6b3d00;opacity:.8;animation:fadeInUp .8s ease both;letter-spacing:.06em;}
        @keyframes iTextBreathe{0%{transform:scale(.96);opacity:.8;}100%{transform:scale(1.05);opacity:1;}}
        .intro-for-you--fade{animation:iTextFade 1.8s ease forwards;}
        .intro-sub--fade{animation:iTextFade 1.4s ease .2s forwards;}
        @keyframes iTextFade{to{opacity:0;transform:scale(1.28);filter:blur(14px);}}

        /* ── RESPONSIVE ── */
        @media(max-width:700px){
          .journal-entry,.journal-entry.flip{grid-template-columns:1fr;direction:ltr;}
          .journal-entry.flip>*{direction:ltr;}
          .entry-media-wrap{order:-1;}
        }
      `}</style>

      {!introDone && <SunflowerIntro onDone={() => setIntroDone(true)} />}

      <div className="particles" aria-hidden="true">
        {PARTICLES.map(p => (
          <SunflowerPetal key={p.id} style={{
            left: p.left, animationDelay: p.animDelay, animationDuration: p.animDuration,
            width: p.size, height: p.size, opacity: p.opacity,
          }} />
        ))}
      </div>

      {/* ── HERO ── */}
      <section className="hero" ref={heroRef} aria-label="Hero">
        <RuledLines count={28} lineH={38} topOffset={0} />
        <div className="hero-bg">
          <Img src="3.jpg" alt="" width={1440} height={900} loading="eager" />
        </div>
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-content">
          <svg className="hero-sunflower" width="80" height="80" viewBox="0 0 80 80" aria-hidden="true">
            {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg, i) => (
              <ellipse key={i} cx="40" cy="40" rx="5.5" ry="14"
                fill={i%2===0?"#f5c800":"#e8b800"}
                transform={`rotate(${deg} 40 40) translate(0 -23)`}/>
            ))}
            <circle cx="40" cy="40" r="15" fill="#5c3600"/>
            <circle cx="40" cy="40" r="11" fill="#7c4e00"/>
            {[0,45,90,135,180,225,270,315].map((deg,i)=>(
              <circle key={i} cx={40+Math.cos(deg*Math.PI/180)*7} cy={40+Math.sin(deg*Math.PI/180)*7} r="2" fill="#4a2800"/>
            ))}
          </svg>
          <h1 className="hero-h1">
            {typedLine1}
            {!done1 && <span className="cursor" aria-hidden="true"/>}
          </h1>
          <p className="hero-sub">
            {typedLine2}
            {done1 && typedLine2.length < "A little corner of the universe — entirely, only, yours.".length && (
              <span className="cursor" aria-hidden="true"/>
            )}
          </p>
          <p className="hero-quote">the sunflower always turns towards its light</p>
          <div className="hero-rule" aria-hidden="true" />
          <p className="hero-date">made with 💛 — for you, always</p>
          <div style={{ position:"relative", display:"inline-block" }}>
            <button className="heart-btn" onClick={handleHeart} aria-label="Send love">
              <span className="hb-icon">💛</span>
              <span>
                {tapCount === 0 ? "tap to send love" :
                 tapCount < 5 ? `${tapCount} heartbeat${tapCount>1?"s":""} sent` :
                 `${tapCount} heartbeats — I'd give you all of them`}
              </span>
            </button>
            <HeartBurst active={heartActive} />
          </div>
        </div>
        <a href="#song" className="scroll-arrow" aria-label="Scroll down">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M12 5v14M5 12l7 7 7-7"/>
          </svg>
        </a>
      </section>

      {/* ── SONG DEDICATION ── */}
      <section id="song" className="section" style={{ background:"var(--paper)", borderBottom:"1px solid var(--paper-line)", paddingTop:"clamp(2.5rem,5vw,4rem)", paddingBottom:"clamp(2.5rem,5vw,4rem)" }} aria-label="Song dedication">
        <div className="section-inner" style={{ maxWidth:"640px" }}>
          <div className="reveal">
            <span className="section-label">a song for you</span>
            <h2 className="section-title" style={{ fontSize:"clamp(1.5rem,2.5vw,2.2rem)" }}>I heard this and thought of you immediately.</h2>
            <p style={{ color:"var(--text-m)", fontSize:".96rem", lineHeight:"1.85", marginBottom:"1.5rem", maxWidth:"58ch" }}>
              You know how some songs just hit different? Like someone wrote it and somehow they knew exactly what you feel but couldn't say out loud? Yeah. This one. Every single line.
            </p>
          </div>
          <SongPlayer />
        </div>
      </section>

      {/* ── JOURNAL ── */}
      <section id="journal" className="section journal-bg" aria-label="Journal">
        <div className="section-inner">
          <div className="reveal">
            <span className="section-label">my journal</span>
            <h2 className="section-title">things I think about when I think about you.</h2>
            <div className="gold-rule" />
          </div>
          <div className="paper-wrap">
            <RuledLines count={80} lineH={32} topOffset={20} />
            <div className="paper-spine" aria-hidden="true" />
            {JOURNAL_ENTRIES.map((entry, i) => (
              <div key={i}
                className={"journal-entry reveal" + (entry.align === "left" ? " flip" : "")}
                style={{ "--delay": `${i * 100}ms` } as React.CSSProperties}>
                <div className="entry-text">
                  <p className="entry-date">{entry.date}</p>
                  <h3 className="entry-title">{entry.title}</h3>
                  <p className="entry-body">{entry.body}</p>
                  {entry.type === "video" && entry.media === "9.mp4" && (
                    <div className="entry-sunset-quote">
                      <p>My two favourite things in the same frame — the sunset and my world. You.</p>
                    </div>
                  )}
                </div>
                <div className="entry-media-wrap">
                  {entry.type === "photo" ? (
                    <>
                      <div className="polaroid-tape" aria-hidden="true" />
                      <Img src={entry.media} alt={entry.title} className="entry-photo" width={480} height={600} loading="lazy" />
                    </>
                  ) : (
                    <div className="entry-video-card">
                      <Vid src={entry.media} showFullscreen />
                      <div className="entry-video-cap">
                        <p>
                          {entry.media === "9.mp4" ? "🌅 the sunset and you — my world." :
                           entry.media === "6.mp4" ? "💛 just us, just this." :
                           "🎬 this one stays with me."}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section className="section gallery-bg" aria-label="Photo gallery">
        <div className="section-inner" style={{ maxWidth:"1100px" }}>
          <div className="reveal">
            <span className="section-label">us, captured</span>
            <h2 className="section-title">every picture has a whole story behind it.</h2>
            <div className="gold-rule" />
          </div>
          <div className="gallery-grid">
            {GALLERY_IMAGES.map((img, i) => (
              <div key={i} className="photo-card reveal" style={{ "--delay": `${i*70}ms` } as React.CSSProperties}>
                <Img src={img.src} alt={img.caption} loading="lazy" />
                <p className="photo-card-caption">{img.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── END VIDEOS ── */}
      <section className="section video-section-bg" aria-label="Videos">
        <div className="section-inner" style={{ maxWidth:"1000px" }}>
          <div className="reveal">
            <span className="section-label">moving memories</span>
            <h2 className="section-title">the moments I keep going back to.</h2>
            <div className="gold-rule" />
          </div>
          <div className="video-grid">
            {END_VIDEOS.map((v, i) => (
              <div key={i} className="video-card reveal" style={{ "--delay": `${i*120}ms` } as React.CSSProperties}>
                <div>
                  <Vid src={v.src} className={undefined} showFullscreen />
                </div>
                <div className="video-card-text">
                  <p className="video-card-caption">{v.caption}</p>
                  <p className="video-card-sub">{v.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LETTER ── */}
      <section className="section letter-bg" aria-label="Love letter">
        <div className="reveal">
          <div className="letter-paper">
            <RuledLines count={40} lineH={32} topOffset={24} />
            <div className="letter-content">
              <p className="letter-greeting">Dear Puranpoli,</p>
              <div className="letter-body">
                <p>I'm not great with words usually. Like I'll have a whole thing I want to say and then I'll just say "yeah" and look away. But I made this whole page because some things deserve more than a "yeah."</p>
                <p>You matter to me in a way I genuinely didn't know was possible. Not in a dramatic way — just in the way where you're the first thing I want to talk to when something happens. Good thing, bad thing, dumb thing I saw on my phone. Just — you.</p>
                <p>I don't think you always know how much you carry. How much lighter everything is when you're around. How much the room actually changes when you're in it. I notice it every single time.</p>
                <p>So this is me saying it properly, in writing, with sunflowers and ruled paper and way too many feelings: I'm so glad you exist. I'm so glad it's you. 🌻</p>
                <p>ps- I wanna marry you even if you don't and I'll fuckin kill your groom if you dare to marry anyone else. 🌻</p>
                <p>Let's get successfull, old and more in love together. with lots of love i can never express in words or anything in this world</p>
              </div>
              <p className="letter-sign">always yours,<br /><em>— somsomsom</em></p>
            </div>
            <div className="wax-seal" aria-hidden="true">💛</div>
          </div>
        </div>
      </section>

      {/* ── OUTRO ── */}
      <section className="outro-bg" aria-label="Closing">
        <div className="reveal">
          <h2 className="outro-h2">you are my sunshine. 🌻</h2>
          <p className="outro-sub">and my favourite person. and my home. and everything in between.</p>
          <div className="outro-hearts" aria-hidden="true">💛 🌻 💛 🌻 💛</div>
        </div>
      </section>
    </>
  );
}