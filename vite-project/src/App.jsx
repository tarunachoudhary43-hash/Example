import { useState, useEffect, useRef, useCallback } from "react";

// ── THEME TOKENS ──────────────────────────────────────────────────────────────
const LIGHT = {
  bg: "#FAF7F2", bgAlt: "#FFFDF9", bgAccent: "#F5EDE8",
  surface: "#FFFFFF", surfaceMuted: "#F9F5EE",
  border: "#E8D5B0", borderSoft: "#F0E4CC",
  text: "#2C2420", textMuted: "#6B5C55", textFaint: "#C4B5AE",
  gold: "#C9A96E", goldLight: "#E8D5B0", goldDark: "#A07840",
  rose: "#D4A0A0", roseDeep: "#8B4A4A",
  sage: "#8A9E8A", charcoal: "#2C2420",
  heroStart: "#2C2420", heroMid: "#3D2E28", heroEnd: "#5C3D35",
  cardBg: "#FFFFFF", inputBg: "#FFFFFF",
  navBg: "rgba(255,253,249,0.92)",
  shadow: "rgba(44,36,32,0.10)", shadowMd: "rgba(44,36,32,0.15)",
  glassB: "rgba(255,253,249,0.65)",
};
const DARK = {
  bg: "#12100F", bgAlt: "#1A1614", bgAccent: "#1F1A18",
  surface: "#211D1B", surfaceMuted: "#1A1614",
  border: "#3D3028", borderSoft: "#2E2620",
  text: "#F5EDE8", textMuted: "#A89080", textFaint: "#5A4A42",
  gold: "#D4B07A", goldLight: "#6B4E28", goldDark: "#E8C98A",
  rose: "#C09090", roseDeep: "#A06060",
  sage: "#7A9080", charcoal: "#F5EDE8",
  heroStart: "#0E0B0A", heroMid: "#1A1210", heroEnd: "#231816",
  cardBg: "#211D1B", inputBg: "#1A1614",
  navBg: "rgba(18,16,15,0.93)",
  shadow: "rgba(0,0,0,0.35)", shadowMd: "rgba(0,0,0,0.5)",
  glassB: "rgba(33,29,27,0.75)",
};

// ── GLOBAL CSS ────────────────────────────────────────────────────────────────
const buildStyle = (t, isDark) => `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,700;1,400;1,500&family=DM+Sans:wght@300;400;500;600&family=Cinzel:wght@400;500&display=swap');

*, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }

html { scroll-behavior:smooth; }

body {
  font-family:'DM Sans',sans-serif;
  background:${t.bg};
  color:${t.text};
  overflow-x:hidden;
  transition: background .4s ease, color .4s ease;
}

.serif  { font-family:'Playfair Display',serif; }
.cinzel { font-family:'Cinzel',serif; }

::selection { background:${t.gold}44; color:${t.text}; }

::-webkit-scrollbar { width:5px; }
::-webkit-scrollbar-track { background:${t.bg}; }
::-webkit-scrollbar-thumb { background:${t.goldLight}; border-radius:99px; }

/* ── KEYFRAMES ── */
@keyframes fadeUp    { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
@keyframes fadeLeft  { from{opacity:0;transform:translateX(40px)} to{opacity:1;transform:translateX(0)} }
@keyframes fadeIn    { from{opacity:0} to{opacity:1} }
@keyframes scaleUp   { from{opacity:0;transform:scale(.92)} to{opacity:1;transform:scale(1)} }
@keyframes float     { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
@keyframes floatSlow { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-8px) rotate(1.5deg)} }
@keyframes shimmer   { 0%,100%{opacity:.5} 50%{opacity:1} }
@keyframes lineGrow  { from{width:0} to{width:56px} }
@keyframes spinSlow  { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
@keyframes pulse     { 0%,100%{box-shadow:0 0 0 0 ${t.gold}44} 50%{box-shadow:0 0 0 12px ${t.gold}00} }
@keyframes gradMove  { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
@keyframes textReveal { from{clip-path:inset(0 100% 0 0)} to{clip-path:inset(0 0% 0 0)} }
@keyframes borderPulse{ 0%,100%{opacity:.4} 50%{opacity:1} }
@keyframes slideDown { from{opacity:0;transform:translateY(-10px)} to{opacity:1;transform:translateY(0)} }
@keyframes ripple    { from{transform:scale(0);opacity:.6} to{transform:scale(2.5);opacity:0} }

/* ── ANIMATION CLASSES ── */
.anim-fadeUp  { animation:fadeUp  .8s cubic-bezier(.22,1,.36,1) both; }
.anim-fadeLeft{ animation:fadeLeft .7s cubic-bezier(.22,1,.36,1) both; }
.anim-fadeIn  { animation:fadeIn  .6s ease both; }
.anim-scaleUp { animation:scaleUp .7s cubic-bezier(.22,1,.36,1) both; }
.anim-float   { animation:float   4s ease-in-out infinite; }
.anim-floatSlow{ animation:floatSlow 6s ease-in-out infinite; }
.anim-shimmer { animation:shimmer 2.5s ease-in-out infinite; }
.anim-spinSlow{ animation:spinSlow 18s linear infinite; }
.anim-pulse   { animation:pulse 2.5s ease-in-out infinite; }

/* ── BUTTONS ── */
.btn {
  display:inline-flex; align-items:center; justify-content:center; gap:8px;
  font-family:'DM Sans',sans-serif; font-weight:500; font-size:12px;
  letter-spacing:2px; text-transform:uppercase; text-decoration:none;
  cursor:pointer; border:none; outline:none; position:relative;
  overflow:hidden; border-radius:100px;
  transition:transform .3s cubic-bezier(.34,1.56,.64,1), box-shadow .3s ease, background .3s ease, color .3s ease;
  -webkit-tap-highlight-color:transparent;
}
.btn::before {
  content:''; position:absolute; inset:0; background:rgba(255,255,255,.12);
  transform:translateX(-110%) skewX(-15deg); transition:transform .5s ease;
  border-radius:inherit;
}
.btn:hover::before { transform:translateX(110%) skewX(-15deg); }
.btn:hover  { transform:translateY(-2px); }
.btn:active { transform:translateY(0) scale(.98); }

.btn-gold {
  padding:14px 36px; background:${t.gold}; color:#FFFDF9;
  box-shadow:0 4px 20px ${t.gold}40;
}
.btn-gold:hover { background:${t.goldDark}; box-shadow:0 8px 32px ${t.gold}55; }

.btn-outline {
  padding:13px 34px; background:transparent; color:${t.text};
  border:1.5px solid ${t.border};
}
.btn-outline:hover { background:${t.text}; color:${t.bg}; border-color:${t.text}; box-shadow:0 8px 24px ${t.shadow}; }

.btn-ghost-light {
  padding:13px 34px; background:transparent; color:#FFFDF9;
  border:1.5px solid rgba(255,253,249,.28);
}
.btn-ghost-light:hover { background:rgba(255,253,249,.1); box-shadow:0 8px 24px rgba(0,0,0,.2); }

.btn-rose {
  padding:14px 36px; background:${t.roseDeep}; color:#FFFDF9;
  box-shadow:0 4px 20px ${t.roseDeep}44;
}
.btn-rose:hover { background:${isDark?'#C07070':'#7A3838'}; box-shadow:0 8px 32px ${t.roseDeep}66; }

.btn-sm { padding:10px 24px; font-size:11px; letter-spacing:1.5px; }

/* ── NAV ── */
.nav-link {
  font-family:'DM Sans',sans-serif; font-size:12px; letter-spacing:1.5px;
  text-transform:uppercase; color:${t.text}; text-decoration:none;
  font-weight:500; cursor:pointer; padding:6px 2px;
  position:relative; background:none; border:none; outline:none;
}
.nav-link::after {
  content:''; position:absolute; bottom:-1px; left:0;
  width:0; height:1.5px; background:${t.gold};
  transition:width .35s cubic-bezier(.22,1,.36,1);
  border-radius:99px;
}
.nav-link:hover::after { width:100%; }
.nav-link:hover { color:${t.gold}; }

.dropdown { position:relative; }
.dropdown-menu {
  display:none; position:absolute; top:calc(100% + 14px); left:-20px;
  background:${t.surface}; border:1px solid ${t.border};
  min-width:230px; z-index:200; padding:10px 0;
  border-radius:20px;
  box-shadow:0 20px 60px ${t.shadowMd};
  animation:slideDown .2s ease;
}
.dropdown:hover .dropdown-menu { display:block; }
.dropdown-item {
  display:flex; align-items:center; gap:10px;
  padding:11px 22px; font-family:'DM Sans',sans-serif;
  font-size:12px; letter-spacing:1.2px; text-transform:uppercase;
  color:${t.textMuted}; cursor:pointer; transition:all .2s ease;
}
.dropdown-item:hover { background:${t.bgAccent}; color:${t.gold}; padding-left:30px; }

/* ── CARDS ── */
.card {
  background:${t.cardBg}; border:1px solid ${t.borderSoft};
  border-radius:24px; transition:all .4s cubic-bezier(.22,1,.36,1);
}
.card:hover { transform:translateY(-7px); box-shadow:0 24px 64px ${t.shadow}; border-color:${t.border}; }

.card-dark {
  border-radius:24px; transition:all .4s cubic-bezier(.22,1,.36,1);
  overflow:hidden;
}
.card-dark:hover { transform:translateY(-7px); box-shadow:0 24px 64px rgba(0,0,0,.35); }

.glass {
  background:${t.glassB};
  backdrop-filter:blur(16px) saturate(160%);
  border:1px solid ${t.border}44;
  border-radius:24px;
}

/* ── INPUTS ── */
input, textarea, select {
  font-family:'DM Sans',sans-serif; font-size:14px; font-weight:400;
  background:${t.inputBg}; color:${t.text};
  border:1.5px solid ${t.border}; border-radius:14px;
  padding:13px 18px; width:100%; outline:none;
  transition:border-color .25s ease, box-shadow .25s ease, background .4s;
}
input:focus, textarea:focus, select:focus {
  border-color:${t.gold};
  box-shadow:0 0 0 4px ${t.gold}18;
}
input::placeholder, textarea::placeholder { color:${t.textFaint}; }

/* ── TAGS ── */
.tag {
  display:inline-block; padding:5px 14px;
  font-size:10px; letter-spacing:1.8px; text-transform:uppercase;
  font-weight:500; cursor:pointer; border-radius:100px;
  border:1.5px solid ${t.border}; background:transparent;
  color:${t.textMuted}; transition:all .25s ease;
}
.tag:hover, .tag.active {
  background:${t.gold}; color:#FFFDF9;
  border-color:${t.gold}; transform:translateY(-1px);
  box-shadow:0 4px 16px ${t.gold}40;
}

/* ── SECTION LABEL ── */
.section-label {
  font-family:'DM Sans',sans-serif; font-size:10px; letter-spacing:4px;
  text-transform:uppercase; color:${t.gold}; font-weight:600;
  display:inline-flex; align-items:center; gap:10px;
}
.section-label::before {
  content:''; display:block; width:28px; height:1.5px;
  background:${t.gold}; border-radius:99px;
  animation:lineGrow .8s ease forwards;
}

/* ── HERO BG ── */
.hero-main {
  background:linear-gradient(145deg, ${t.heroStart} 0%, ${t.heroMid} 45%, ${t.heroEnd} 100%);
  position:relative; overflow:hidden;
}
.hero-main::before {
  content:''; position:absolute; inset:0; pointer-events:none;
  background:radial-gradient(ellipse 80% 65% at 68% 48%, ${t.gold}18 0%, transparent 65%);
}
.hero-main::after {
  content:''; position:absolute; inset:0; pointer-events:none;
  background:radial-gradient(ellipse 45% 50% at 20% 85%, ${t.rose}0F 0%, transparent 60%);
}

.hero-ms {
  background:linear-gradient(145deg, ${isDark?'#180E0C':'#2A1F1E'} 0%, ${isDark?'#251614':'#3E2A26'} 50%, ${t.roseDeep}44 100%);
  position:relative; overflow:hidden;
}
.hero-hub {
  background:linear-gradient(145deg, ${isDark?'#0C1414':'#1E2A2A'} 0%, ${isDark?'#142020':'#243232'} 50%, ${isDark?'#1A2C28':'#2A3830'} 100%);
  position:relative; overflow:hidden;
}
.hero-sub {
  background:linear-gradient(145deg, ${t.heroStart} 0%, ${t.heroMid} 100%);
}

/* ── GRADIENT TEXT ── */
.grad-text {
  background:linear-gradient(135deg, ${t.gold} 0%, ${t.goldDark} 40%, ${t.gold} 80%);
  background-size:200% 200%;
  -webkit-background-clip:text; -webkit-text-fill-color:transparent;
  background-clip:text;
  animation:gradMove 4s ease infinite;
}

/* ── DIVIDER ── */
.gold-divider {
  display:flex; align-items:center; gap:16px;
  margin:24px 0;
}
.gold-divider::before, .gold-divider::after {
  content:''; flex:1; height:1px;
  background:linear-gradient(to right, transparent, ${t.border}, transparent);
}
.gold-divider-dot {
  width:6px; height:6px; background:${t.gold};
  border-radius:50%; flex-shrink:0;
}

/* ── MISC ── */
.orb {
  position:absolute; border-radius:50%;
  background:radial-gradient(circle, ${t.gold}22 0%, transparent 70%);
  pointer-events:none;
}

.footer-bg {
  background:linear-gradient(180deg, ${isDark?'#0A0806':'#1E1612'} 0%, ${isDark?'#080604':'#120E0C'} 100%);
}

.timeline-dot {
  width:12px; height:12px; border-radius:50%;
  background:${t.gold}; flex-shrink:0; margin-top:4px;
  box-shadow:0 0 0 4px ${t.gold}22;
  animation:pulse 2.5s ease-in-out infinite;
}

/* ── DARK MODE TOGGLE ── */
.dm-toggle {
  width:50px; height:26px; border-radius:100px;
  position:relative; cursor:pointer; transition:background .35s ease;
  border:none; outline:none; flex-shrink:0;
}
.dm-toggle-knob {
  position:absolute; top:3px; width:20px; height:20px;
  border-radius:50%; background:#FFFDF9;
  transition:transform .35s cubic-bezier(.34,1.56,.64,1);
  display:flex; align-items:center; justify-content:center;
  font-size:11px;
}

/* ── HOVER ICON LIFT ── */
.icon-lift { transition:transform .3s cubic-bezier(.34,1.56,.64,1); }
.icon-lift:hover { transform:translateY(-3px) scale(1.08); }

/* ── PAGE TRANSITION ── */
.page-wrap { animation:fadeIn .45s ease both; }

/* ── RESPONSIVE ── */
@media(max-width:900px){
  .hide-md{ display:none!important; }
  .grid-2-1{ grid-template-columns:1fr!important; }
  .grid-3-1{ grid-template-columns:1fr!important; }
  .grid-4-2{ grid-template-columns:1fr 1fr!important; }
}
@media(max-width:600px){
  .hide-sm{ display:none!important; }
  .grid-4-2{ grid-template-columns:1fr!important; }
  .grid-2-1{ grid-template-columns:1fr!important; }
  .px-sm{ padding-left:20px!important; padding-right:20px!important; }
  .text-sm-center{ text-align:center!important; }
}
`;

// ── DARK MODE CONTEXT ─────────────────────────────────────────────────────────
function useDark() {
  const [dark, setDark] = useState(false);
  const toggle = () => setDark(d => !d);
  const t = dark ? DARK : LIGHT;
  return { dark, toggle, t };
}

// ── INTERSECTION OBSERVER HOOK ────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

// ── ANIMATED SECTION WRAPPER ──────────────────────────────────────────────────
function Reveal({ children, delay = 0, style: s = {}, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(36px)",
      transition: `opacity .8s cubic-bezier(.22,1,.36,1) ${delay}ms, transform .8s cubic-bezier(.22,1,.36,1) ${delay}ms`,
      ...s,
    }}>
      {children}
    </div>
  );
}

// ── ORB BACKGROUND DECORATION ────────────────────────────────────────────────
function Orbs({ t }) {
  return (
    <>
      <div className="orb" style={{ width: 500, height: 500, top: "-15%", right: "-10%", opacity: .6 }} />
      <div className="orb" style={{ width: 300, height: 300, bottom: "10%", left: "-8%", background: `radial-gradient(circle, ${t.rose}18 0%, transparent 70%)`, opacity: .7 }} />
    </>
  );
}

// ── DARK MODE TOGGLE BUTTON ───────────────────────────────────────────────────
function DarkToggle({ dark, toggle }) {
  return (
    <button className="dm-toggle" onClick={toggle} style={{ background: dark ? DARK.gold : "#E0D0B8" }} aria-label="Toggle dark mode">
      <div className="dm-toggle-knob" style={{ transform: dark ? "translateX(24px)" : "translateX(3px)" }}>
        {dark ? "🌙" : "☀️"}
      </div>
    </button>
  );
}

// ── HEADER ────────────────────────────────────────────────────────────────────
function Header({ page, setPage, dark, toggleDark, t }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const navBg = scrolled ? t.navBg : "transparent";
  const navText = scrolled ? t.text : "#F5EDE8";
  const borderB = scrolled ? `1px solid ${t.border}44` : "1px solid transparent";

  const navItems = [
    { label: "Home", page: "home" },
    { label: "About", page: "about" },
    { label: "Content", sub: [{ label: "YouTube", page: "youtube" }, { label: "Social Media", page: "social" }] },
    { label: "Get Involved", sub: [{ label: "Join Ellevation", page: "join" }, { label: "Alliances", page: "alliances" }, { label: "Directories", page: "directory" }] },
    { label: "Events", page: "events" },
    { label: "Contact", page: "contact" },
  ];

  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 300,
      background: navBg, borderBottom: borderB,
      backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
      transition: "all .4s cubic-bezier(.22,1,.36,1)",
    }}>
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 48px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 76 }}>
        {/* Logo */}
        <div onClick={() => setPage("home")} style={{ cursor: "pointer", userSelect: "none" }}>
          <div style={{ fontFamily: "'Cinzel', serif", fontSize: 20, fontWeight: 500, color: navText, letterSpacing: 5, lineHeight: 1, transition: "color .4s" }}>ELLEVATION</div>
          <div style={{ fontSize: 8, letterSpacing: 5, color: t.gold, textTransform: "uppercase", marginTop: 3, transition: "color .4s" }}>Rise · Connect · Thrive</div>
        </div>

        {/* Desktop Nav */}
        <nav className="hide-md" style={{ display: "flex", alignItems: "center", gap: 36 }}>
          {navItems.map(item =>
            item.sub ? (
              <div className="dropdown" key={item.label}>
                <button className="nav-link" style={{ color: navText, background: "none", border: "none", display: "flex", alignItems: "center", gap: 4 }}>
                  {item.label}
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" style={{ marginTop: 1 }}>
                    <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
                <div className="dropdown-menu">
                  {item.sub.map(s => (
                    <div key={s.label} className="dropdown-item" onClick={() => setPage(s.page)}>
                      <div style={{ width: 5, height: 5, borderRadius: "50%", background: t.gold, flexShrink: 0 }} />
                      {s.label}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <button key={item.label} className="nav-link" style={{ color: navText }} onClick={() => setPage(item.page)}>{item.label}</button>
            )
          )}
        </nav>

        {/* Right cluster */}
        <div className="hide-md" style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <DarkToggle dark={dark} toggle={toggleDark} />
          <button className="nav-link" style={{ color: scrolled ? t.rose : "#EEBBBB", background: "none", border: "none", fontSize: 12 }} onClick={() => setPage("ms")}>Ms. Ellevation</button>
          <button className="btn btn-gold btn-sm" onClick={() => setPage("hub")}>Hub</button>
        </div>

        {/* Mobile row */}
        <div style={{ display: "none" }} className="mobile-row">
          <DarkToggle dark={dark} toggle={toggleDark} />
          <button style={{ background: "none", border: "none", cursor: "pointer", color: navText, fontSize: 22, padding: "4px 8px" }} onClick={() => setMobileOpen(o => !o)}>☰</button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div style={{
          background: t.surface, borderTop: `1px solid ${t.border}`,
          padding: "20px 28px", animation: "slideDown .25s ease",
        }}>
          {navItems.map(item => (
            <div key={item.label} style={{ marginBottom: 14 }}>
              <div
                style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, letterSpacing: "1.5px", textTransform: "uppercase", color: t.text, cursor: "pointer", fontWeight: 500 }}
                onClick={() => { if (!item.sub) { setPage(item.page); setMobileOpen(false); } }}
              >{item.label}</div>
              {item.sub?.map(s => (
                <div key={s.label} style={{ paddingLeft: 16, paddingTop: 8, fontSize: 11, color: t.textMuted, letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" }} onClick={() => { setPage(s.page); setMobileOpen(false); }}>{s.label}</div>
              ))}
            </div>
          ))}
          <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 10 }}>
            <button className="btn btn-outline" onClick={() => { setPage("ms"); setMobileOpen(false); }}>Ms. Ellevation</button>
            <button className="btn btn-gold" onClick={() => { setPage("hub"); setMobileOpen(false); }}>Ellevation Hub</button>
          </div>
        </div>
      )}
    </header>
  );
}

// ── FOOTER ────────────────────────────────────────────────────────────────────
function Footer({ setPage, t }) {
  return (
    <footer className="footer-bg" style={{ padding: "88px 48px 44px" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1.2fr", gap: 64, marginBottom: 72 }}>
          {/* Brand */}
          <div>
            <div style={{ fontFamily: "'Cinzel',serif", fontSize: 22, color: "#F5EDE8", letterSpacing: 5, marginBottom: 4 }}>ELLEVATION</div>
            <div style={{ fontSize: 9, letterSpacing: 5, color: t.gold, textTransform: "uppercase", marginBottom: 22 }}>Rise · Connect · Thrive</div>
            <p style={{ fontSize: 13, lineHeight: 1.95, color: "rgba(245,237,232,.5)", maxWidth: 280, marginBottom: 28 }}>A premium ecosystem empowering women, communities, and the next generation through purpose, connection, and professional growth.</p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {["FB", "IG", "YT", "LI"].map(s => (
                <div key={s} className="icon-lift" style={{ width: 38, height: 38, borderRadius: "12px", border: `1px solid ${t.gold}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, letterSpacing: 1, color: t.gold, cursor: "pointer" }}>{s}</div>
              ))}
            </div>
          </div>
          {/* Explore */}
          <div>
            <div style={{ fontSize: 9, letterSpacing: 4, textTransform: "uppercase", color: t.gold, marginBottom: 22, fontWeight: 600 }}>Explore</div>
            {["About Ellevation", "Ms. Ellevation", "Ellevation Hub", "Events", "Directory"].map(l => (
              <div key={l} style={{ fontSize: 12, marginBottom: 13, cursor: "pointer", color: "rgba(245,237,232,.45)", transition: "color .2s, padding-left .2s" }}
                onMouseEnter={e => { e.target.style.color = t.gold; e.target.style.paddingLeft = "6px"; }}
                onMouseLeave={e => { e.target.style.color = "rgba(245,237,232,.45)"; e.target.style.paddingLeft = "0"; }}
              >{l}</div>
            ))}
          </div>
          {/* Get Involved */}
          <div>
            <div style={{ fontSize: 9, letterSpacing: 4, textTransform: "uppercase", color: t.gold, marginBottom: 22, fontWeight: 600 }}>Get Involved</div>
            {["Join Membership", "Alliances", "Volunteer", "Sponsor", "Partner With Us"].map(l => (
              <div key={l} style={{ fontSize: 12, marginBottom: 13, cursor: "pointer", color: "rgba(245,237,232,.45)", transition: "color .2s, padding-left .2s" }}
                onMouseEnter={e => { e.target.style.color = t.gold; e.target.style.paddingLeft = "6px"; }}
                onMouseLeave={e => { e.target.style.color = "rgba(245,237,232,.45)"; e.target.style.paddingLeft = "0"; }}
              >{l}</div>
            ))}
          </div>
          {/* Newsletter */}
          <div>
            <div style={{ fontSize: 9, letterSpacing: 4, textTransform: "uppercase", color: t.gold, marginBottom: 22, fontWeight: 600 }}>Stay Connected</div>
            <p style={{ fontSize: 12, lineHeight: 1.85, marginBottom: 18, color: "rgba(245,237,232,.45)" }}>Subscribe for inspiration, events, and community updates.</p>
            <input placeholder="Your email address" style={{ marginBottom: 10, fontSize: 12, padding: "11px 16px", background: "rgba(255,255,255,.06)", border: `1px solid ${t.gold}33`, color: "#F5EDE8", borderRadius: "14px" }} />
            <button className="btn btn-gold" style={{ width: "100%", fontSize: 11, letterSpacing: "2px" }}>Subscribe</button>
          </div>
        </div>

        <div style={{ borderTop: `1px solid ${t.gold}18`, paddingTop: 32, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div style={{ fontSize: 11, color: "rgba(245,237,232,.3)" }}>© 2025 Ellevation. All rights reserved.</div>
          <div style={{ display: "flex", gap: 24 }}>
            {["Privacy Policy", "Terms of Use", "Cookies"].map(l => (
              <span key={l} style={{ fontSize: 11, cursor: "pointer", color: "rgba(245,237,232,.3)", transition: "color .2s" }}
                onMouseEnter={e => e.target.style.color = t.gold} onMouseLeave={e => e.target.style.color = "rgba(245,237,232,.3)"}
              >{l}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ── HOME PAGE ─────────────────────────────────────────────────────────────────
function HomePage({ setPage, t }) {
  const impacts = [
    { icon: "🌱", title: "Young Generations", sub: "Ages 5–16", desc: "Nurturing confidence, identity, and purpose from an early age.", color: t.sage },
    { icon: "⚡", title: "Men & Boys", sub: "Allies in equity", desc: "Engaging men and boys as champions of equitable communities.", color: t.gold },
    { icon: "🌸", title: "Women & Community", sub: "Growth spaces", desc: "Creating sanctuaries for women to lead, heal, and elevate.", color: t.rose },
    { icon: "💼", title: "Professional Pathways", sub: "Career growth", desc: "Networks, mentors, and opportunities that accelerate growth.", color: t.textMuted },
  ];

  const testimonials = [
    { name: "Amara J.", role: "Business Coach", text: "Ellevation gave me the community I never knew I needed. I've grown not just professionally but as a whole woman.", avatar: "AJ" },
    { name: "Priya S.", role: "Educator & Mentor", text: "The ecosystem here is unlike anything else — authentic, premium, and deeply empowering at every level.", avatar: "PS" },
    { name: "Danielle M.", role: "Corporate Leader", text: "Ms. Ellevation changed the way I see my own potential. Every woman deserves this experience.", avatar: "DM" },
  ];

  const dirPreviews = [
    { name: "Sarah Chen", role: "Executive Life Coach", cat: "Coaches", loc: "Sydney, NSW" },
    { name: "Fatima Al-Rashid", role: "Community Strategist", cat: "Community Leaders", loc: "Melbourne, VIC" },
    { name: "Nina Patel", role: "Holistic Wellness Guide", cat: "Wellness", loc: "Brisbane, QLD" },
  ];

  return (
    <div className="page-wrap">
      {/* ── HERO ── */}
      <section className="hero-main" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "120px 48px 80px", position: "relative" }}>
        <Orbs t={t} />
        {/* Animated ring */}
        <div className="anim-spinSlow" style={{ position: "absolute", right: "6%", top: "50%", transform: "translateY(-50%)", width: 520, height: 520, border: `1px solid ${t.gold}22`, borderRadius: "50%", pointerEvents: "none" }} />
        <div style={{ position: "absolute", right: "10%", top: "50%", transform: "translateY(-50%)", width: 380, height: 380, border: `1px solid ${t.gold}14`, borderRadius: "50%", pointerEvents: "none" }} />

        <div style={{ maxWidth: 1440, margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <Reveal>
              <div className="section-label" style={{ color: `${t.goldLight}CC`, marginBottom: 28 }}>Welcome to Ellevation</div>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="serif" style={{ fontSize: "clamp(54px, 6.5vw, 88px)", fontWeight: 400, color: "#F5EDE8", lineHeight: 1.08, marginBottom: 32, fontStyle: "italic" }}>
                Rise Into Your<br />
                <span className="grad-text">Most Powerful</span><br />
                Self
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p style={{ fontSize: 16, lineHeight: 1.9, color: "rgba(245,237,232,.6)", maxWidth: 480, marginBottom: 48, fontWeight: 300 }}>
                A premium ecosystem where women connect, grow, and transform — professionally, personally, and collectively. Your elevation starts here.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <button className="btn btn-gold" onClick={() => setPage("ms")}>Enter Ms. Ellevation</button>
                <button className="btn btn-ghost-light" onClick={() => setPage("join")}>Join Membership</button>
              </div>
            </Reveal>
            {/* Stats strip */}
            <Reveal delay={320}>
              <div style={{ display: "flex", gap: 40, marginTop: 56, paddingTop: 40, borderTop: `1px solid ${t.gold}22` }}>
                {[["5K+", "Members"], ["200+", "Events"], ["12", "Countries"]].map(([n, l]) => (
                  <div key={l}>
                    <div className="serif" style={{ fontSize: 32, fontWeight: 400, color: t.gold, lineHeight: 1 }}>{n}</div>
                    <div style={{ fontSize: 10, letterSpacing: 2, color: "rgba(245,237,232,.4)", textTransform: "uppercase", marginTop: 4 }}>{l}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right panel */}
          <div className="hide-md anim-fadeLeft" style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <div className="anim-floatSlow" style={{ position: "relative", width: 440, height: 540 }}>
              {/* Background glow box */}
              <div style={{ position: "absolute", inset: 0, borderRadius: "32px", background: `linear-gradient(145deg, ${t.gold}18, ${t.rose}10)`, border: `1px solid ${t.gold}22` }} />
              <div style={{ position: "absolute", inset: 18, borderRadius: "20px", border: `1px solid ${t.gold}14` }} />
              <div style={{ position: "absolute", inset: 0, borderRadius: "32px", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 6 }}>
                <div className="cinzel" style={{ fontSize: 90, color: `${t.gold}28`, lineHeight: 1, fontWeight: 400 }}>E</div>
                <div style={{ fontSize: 9, letterSpacing: 6, color: `${t.gold}50`, textTransform: "uppercase" }}>Elevate · Connect · Thrive</div>
              </div>
              {/* Floating chips */}
              {[
                { top: "10%", left: "-22%", txt: "5,000+ Members" },
                { bottom: "22%", right: "-24%", txt: "12 Countries" },
                { top: "55%", left: "-26%", txt: "200+ Events" },
              ].map(({ txt, ...pos }) => (
                <div key={txt} style={{ position: "absolute", ...pos, background: `${t.gold}18`, border: `1px solid ${t.gold}44`, backdropFilter: "blur(12px)", padding: "10px 20px", borderRadius: "100px", whiteSpace: "nowrap" }}>
                  <span style={{ fontSize: 11, letterSpacing: 2, color: t.gold, fontWeight: 600, textTransform: "uppercase" }}>{txt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div style={{ position: "absolute", bottom: 36, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <div style={{ fontSize: 8, letterSpacing: 4, color: `${t.gold}66`, textTransform: "uppercase" }}>Scroll</div>
          <div className="anim-shimmer" style={{ width: 1, height: 44, background: `linear-gradient(to bottom, ${t.gold}66, transparent)` }} />
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section style={{ padding: "112px 48px", background: t.bgAlt }}>
        <div style={{ maxWidth: 960, margin: "0 auto", textAlign: "center" }}>
          <Reveal><div className="section-label" style={{ justifyContent: "center", marginBottom: 24 }}>About Ellevation</div></Reveal>
          <Reveal delay={80}>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 4vw, 58px)", fontWeight: 400, lineHeight: 1.22, marginBottom: 28, fontStyle: "italic", color: t.text }}>
              One Ecosystem.<br /><span className="grad-text">Infinite Possibilities.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p style={{ fontSize: 16, lineHeight: 1.95, color: t.textMuted, maxWidth: 700, margin: "0 auto 20px" }}>
              Ellevation unites two powerful journeys: the deeply personal transformation of <strong style={{ color: t.text }}>Ms. Ellevation</strong>, and the professionally vibrant community of <strong style={{ color: t.text }}>Ellevation Hub</strong>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── ECOSYSTEM CARDS ── */}
      <section style={{ padding: "0 48px 112px", background: t.bgAlt }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
          {/* Ms. Ellevation */}
          <Reveal>
            <div className="card-dark" style={{ background: "linear-gradient(145deg, #2A1F1E 0%, #3E2A26 100%)", padding: "68px 52px", cursor: "pointer" }} onClick={() => setPage("ms")}>
              <div style={{ width: 44, height: 44, borderRadius: "14px", background: `${t.rose}22`, border: `1px solid ${t.rose}44`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 28, fontSize: 20 }}>✦</div>
              <div style={{ fontSize: 9, letterSpacing: 5, color: t.rose, textTransform: "uppercase", marginBottom: 14, fontWeight: 600 }}>Journey One</div>
              <h3 className="serif" style={{ fontSize: 46, fontWeight: 400, color: "#F5EDE8", marginBottom: 16, fontStyle: "italic" }}>Ms. Ellevation</h3>
              <div style={{ width: 44, height: 2, background: t.rose, borderRadius: "99px", marginBottom: 24 }} />
              <p style={{ fontSize: 14, lineHeight: 1.9, color: "rgba(245,237,232,.55)", marginBottom: 36, maxWidth: 340 }}>Your deeply personal journey of transformation. Coaching, clarity, and the courage to become who you were always meant to be.</p>
              {["Personal Transformation", "1-on-1 Coaching", "Group Circles", "Retreats"].map(f => (
                <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 5, height: 5, background: t.rose, borderRadius: "50%", flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: "rgba(245,237,232,.5)", letterSpacing: .5 }}>{f}</span>
                </div>
              ))}
              <button className="btn btn-ghost-light btn-sm" style={{ marginTop: 36, borderColor: `${t.rose}66`, color: "#EEBBBB" }}>Explore →</button>
            </div>
          </Reveal>

          {/* Ellevation Hub */}
          <Reveal delay={100}>
            <div className="card-dark" style={{ background: "linear-gradient(145deg, #1E2A2A 0%, #243232 100%)", padding: "68px 52px", cursor: "pointer" }} onClick={() => setPage("hub")}>
              <div style={{ width: 44, height: 44, borderRadius: "14px", background: `${t.sage}22`, border: `1px solid ${t.sage}44`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 28, fontSize: 20 }}>◈</div>
              <div style={{ fontSize: 9, letterSpacing: 5, color: t.sage, textTransform: "uppercase", marginBottom: 14, fontWeight: 600 }}>Journey Two</div>
              <h3 className="serif" style={{ fontSize: 46, fontWeight: 400, color: "#F5EDE8", marginBottom: 16, fontStyle: "italic" }}>Ellevation Hub</h3>
              <div style={{ width: 44, height: 2, background: t.sage, borderRadius: "99px", marginBottom: 24 }} />
              <p style={{ fontSize: 14, lineHeight: 1.9, color: "rgba(245,237,232,.55)", marginBottom: 36, maxWidth: 340 }}>The professional ecosystem. A thriving membership community for connection, collaboration, impact, and collective rise.</p>
              {["Professional Network", "Impact Programs", "Directory & Alliances", "Business Opportunities"].map(f => (
                <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 5, height: 5, background: t.sage, borderRadius: "50%", flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: "rgba(245,237,232,.5)", letterSpacing: .5 }}>{f}</span>
                </div>
              ))}
              <button className="btn btn-gold btn-sm" style={{ marginTop: 36 }}>Join Membership →</button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── IMPACT ── */}
      <section style={{ padding: "112px 48px", background: t.bgAccent }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Reveal style={{ textAlign: "center", marginBottom: 72 }}>
            <div className="section-label" style={{ justifyContent: "center", marginBottom: 20 }}>Our Impact</div>
            <h2 className="serif" style={{ fontSize: "clamp(32px, 3.5vw, 50px)", fontWeight: 400, fontStyle: "italic", color: t.text }}>Where Transformation Lives</h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
            {impacts.map(({ icon, title, sub, desc, color }, i) => (
              <Reveal key={title} delay={i * 80}>
                <div className="card" style={{ padding: "44px 28px 36px", textAlign: "center", background: t.cardBg }}>
                  <div style={{ fontSize: 40, marginBottom: 20 }}>{icon}</div>
                  <div style={{ width: 36, height: 3, background: color, margin: "0 auto 20px", borderRadius: "99px" }} />
                  <h3 className="serif" style={{ fontSize: 20, fontWeight: 400, fontStyle: "italic", marginBottom: 6, color: t.text }}>{title}</h3>
                  <div style={{ fontSize: 10, letterSpacing: 2, color: color, textTransform: "uppercase", marginBottom: 14 }}>{sub}</div>
                  <p style={{ fontSize: 13, lineHeight: 1.85, color: t.textMuted }}>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── MEMBERSHIP STATS ── */}
      <section style={{ padding: "112px 48px", background: t.heroStart }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <Reveal>
            <div className="section-label" style={{ color: `${t.goldLight}BB`, marginBottom: 24 }}>Membership</div>
            <h2 className="serif" style={{ fontSize: "clamp(32px, 3.5vw, 50px)", fontWeight: 400, fontStyle: "italic", color: "#F5EDE8", lineHeight: 1.28, marginBottom: 26 }}>
              Be Part of Something<br /><span className="grad-text">Extraordinary</span>
            </h2>
            <p style={{ fontSize: 14, lineHeight: 1.9, color: "rgba(245,237,232,.55)", marginBottom: 40, maxWidth: 400 }}>
              Access exclusive content, events, mentorship, and a global network of women committed to rising together.
            </p>
            <div style={{ display: "flex", gap: 14 }}>
              <button className="btn btn-gold" onClick={() => setPage("join")}>Join Now</button>
              <button className="btn btn-ghost-light" onClick={() => setPage("hub")}>Learn More</button>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[["5,000+", "Members"], ["200+", "Events Hosted"], ["12", "Countries"], ["98%", "Satisfaction"]].map(([n, l], i) => (
              <Reveal key={l} delay={i * 60}>
                <div style={{ padding: "32px 24px", border: `1px solid ${t.gold}28`, borderRadius: "20px", background: `${t.gold}06`, textAlign: "center", transition: "border-color .3s, background .3s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = `${t.gold}55`; e.currentTarget.style.background = `${t.gold}10`; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = `${t.gold}28`; e.currentTarget.style.background = `${t.gold}06`; }}
                >
                  <div className="serif" style={{ fontSize: 44, fontWeight: 400, color: t.gold, lineHeight: 1, marginBottom: 8 }}>{n}</div>
                  <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(245,237,232,.35)" }}>{l}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── EVENTS ── */}
      <section style={{ padding: "112px 48px", background: t.bgAlt }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 60, flexWrap: "wrap", gap: 20 }}>
            <Reveal>
              <div className="section-label" style={{ marginBottom: 18 }}>Upcoming Events</div>
              <h2 className="serif" style={{ fontSize: "clamp(28px, 3vw, 44px)", fontWeight: 400, fontStyle: "italic", color: t.text }}>Where We Gather</h2>
            </Reveal>
            <button className="btn btn-outline btn-sm" onClick={() => setPage("events")}>View All</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {[
              { date: "14 JUN", title: "Rise Summit: Women in Leadership", type: "Conference", loc: "Sydney, NSW" },
              { date: "22 JUL", title: "Ms. Ellevation Intensive Retreat", type: "Retreat", loc: "Blue Mountains, NSW" },
              { date: "08 AUG", title: "Ellevation Hub Annual Gala", type: "Gala", loc: "Melbourne, VIC" },
            ].map(({ date, title, type, loc }, i) => (
              <Reveal key={title} delay={i * 80}>
                <div className="card" style={{ overflow: "hidden", cursor: "pointer", background: t.cardBg }}>
                  <div style={{ background: `linear-gradient(135deg, ${t.heroMid}, ${t.heroEnd})`, padding: "28px 28px 24px" }}>
                    <div style={{ fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: t.gold, marginBottom: 8, fontWeight: 600 }}>{type}</div>
                    <div className="serif" style={{ fontSize: 40, fontWeight: 400, color: t.gold, lineHeight: 1, marginBottom: 8 }}>{date.split(" ")[0]}</div>
                    <div style={{ fontSize: 10, letterSpacing: 2, color: "rgba(245,237,232,.4)", textTransform: "uppercase" }}>{date.split(" ")[1]} 2025</div>
                  </div>
                  <div style={{ padding: "22px 28px" }}>
                    <h3 style={{ fontSize: 15, fontWeight: 500, color: t.text, lineHeight: 1.5, marginBottom: 12 }}>{title}</h3>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 12, color: t.textMuted }}>📍 {loc}</span>
                      <span style={{ fontSize: 10, letterSpacing: 2, color: t.gold, textTransform: "uppercase" }}>Learn More →</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: "112px 48px", background: t.bg }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Reveal style={{ textAlign: "center", marginBottom: 72 }}>
            <div className="section-label" style={{ justifyContent: "center", marginBottom: 20 }}>Stories of Transformation</div>
            <h2 className="serif" style={{ fontSize: "clamp(28px, 3vw, 44px)", fontWeight: 400, fontStyle: "italic", color: t.text }}>Voices From Our Community</h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {testimonials.map(({ name, role, text, avatar }, i) => (
              <Reveal key={name} delay={i * 80}>
                <div className="glass card" style={{ padding: "44px 34px" }}>
                  <div className="serif" style={{ fontSize: 56, color: t.gold, lineHeight: .8, marginBottom: 20, opacity: .5 }}>"</div>
                  <p className="serif" style={{ fontSize: 17, lineHeight: 1.85, fontStyle: "italic", color: t.text, marginBottom: 32 }}>{text}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 46, height: 46, borderRadius: "16px", background: `linear-gradient(135deg, ${t.gold}, ${t.rose})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600, color: "#FFFDF9", flexShrink: 0 }}>{avatar}</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: t.text }}>{name}</div>
                      <div style={{ fontSize: 10, letterSpacing: 1.5, color: t.textMuted, textTransform: "uppercase", marginTop: 2 }}>{role}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── DIRECTORY PREVIEW ── */}
      <section style={{ padding: "112px 48px", background: t.bgAlt }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48, flexWrap: "wrap", gap: 20 }}>
            <Reveal>
              <div className="section-label" style={{ marginBottom: 18 }}>Professional Directory</div>
              <h2 className="serif" style={{ fontSize: "clamp(28px, 3vw, 44px)", fontWeight: 400, fontStyle: "italic", color: t.text }}>Discover Our Community</h2>
            </Reveal>
            <button className="btn btn-outline btn-sm" onClick={() => setPage("directory")}>Browse Directory</button>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 40 }}>
            {["Coaches", "Professionals", "Community Leaders", "Wellness", "Education", "Businesses"].map(c => <span key={c} className="tag">{c}</span>)}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {dirPreviews.map(({ name, role, cat, loc }, i) => (
              <Reveal key={name} delay={i * 80}>
                <div className="card" style={{ padding: "30px 26px", background: t.cardBg }}>
                  <div style={{ display: "flex", gap: 14, marginBottom: 16, alignItems: "center" }}>
                    <div style={{ width: 52, height: 52, borderRadius: "18px", background: `linear-gradient(135deg, ${t.gold}, ${t.rose})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600, color: "#FFFDF9", flexShrink: 0 }}>
                      {name.split(" ").map(w => w[0]).join("")}
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: t.text }}>{name}</div>
                      <div style={{ fontSize: 12, color: t.textMuted, marginTop: 2 }}>{role}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 14, borderTop: `1px solid ${t.border}` }}>
                    <span className="tag" style={{ fontSize: 9, padding: "3px 10px" }}>{cat}</span>
                    <span style={{ fontSize: 11, color: t.textMuted }}>📍 {loc}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal style={{ textAlign: "center", marginTop: 52 }}>
            <button className="btn btn-gold" onClick={() => setPage("join")}>Get Listed in Directory</button>
          </Reveal>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={{ padding: "112px 48px", background: `linear-gradient(145deg, ${t.heroStart}, ${t.heroMid} 50%, ${t.heroStart})`, textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 65% 65% at 50% 50%, ${t.gold}10 0%, transparent 70%)` }} />
        <Orbs t={t} />
        <div style={{ position: "relative", maxWidth: 720, margin: "0 auto" }}>
          <Reveal>
            <div className="section-label" style={{ justifyContent: "center", color: `${t.goldLight}BB`, marginBottom: 24 }}>Your Time Is Now</div>
            <h2 className="serif" style={{ fontSize: "clamp(40px, 5vw, 68px)", fontWeight: 400, fontStyle: "italic", color: "#F5EDE8", lineHeight: 1.15, marginBottom: 24 }}>
              Ready to Rise?
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.9, color: "rgba(245,237,232,.5)", marginBottom: 48 }}>
              The Ellevation community is waiting. Your transformation begins with a single step.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="btn btn-gold" style={{ padding: "16px 48px" }} onClick={() => setPage("ms")}>Start Your Journey</button>
              <button className="btn btn-ghost-light" onClick={() => setPage("hub")}>Explore Hub</button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

// ── MS. ELLEVATION ────────────────────────────────────────────────────────────
function MsPage({ setPage, t }) {
  return (
    <div className="page-wrap">
      <section className="hero-ms" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "128px 48px 80px" }}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 70% 80% at 30% 50%, ${t.rose}14 0%, transparent 60%)`, pointerEvents: "none" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 80, alignItems: "center", width: "100%" }}>
          <Reveal>
            <div style={{ fontSize: 9, letterSpacing: 5, color: t.rose, textTransform: "uppercase", marginBottom: 28, fontWeight: 600 }}>Ms. Ellevation</div>
            <h1 className="serif" style={{ fontSize: "clamp(50px, 6vw, 80px)", fontWeight: 400, color: "#F5EDE8", lineHeight: 1.1, fontStyle: "italic", marginBottom: 28 }}>
              Become the Woman<br /><span style={{ color: "#EEBBBB" }}>You Were Born</span><br />to Be
            </h1>
            <div style={{ width: 52, height: 3, background: t.rose, borderRadius: "99px", marginBottom: 28 }} />
            <p style={{ fontSize: 15, lineHeight: 1.9, color: "rgba(245,237,232,.6)", maxWidth: 480, marginBottom: 48, fontWeight: 300 }}>A deeply personal, exquisitely curated transformation journey. Coaching, clarity, courage — and the community to hold you through it all.</p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <button className="btn btn-rose" onClick={() => setPage("ms-journey")}>Start Your Journey</button>
              <button className="btn btn-ghost-light" onClick={() => setPage("ms-about")}>Explore More</button>
            </div>
          </Reveal>
          <div className="hide-md">
            {[
              { icon: "✦", title: "Personal Transformation", desc: "Guided programs designed to unlock your unique potential." },
              { icon: "◈", title: "1-on-1 Coaching", desc: "Intimate, tailored support from world-class coaches." },
              { icon: "❋", title: "Community Sisterhood", desc: "A sacred circle of women walking this journey together." },
            ].map(({ icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 100}>
                <div className="card" style={{ background: `${t.rose}10`, border: `1px solid ${t.rose}22`, padding: "24px 28px", marginBottom: 16, display: "flex", gap: 18, alignItems: "flex-start", borderRadius: "20px" }}>
                  <span style={{ fontSize: 20, color: t.rose, marginTop: 2, flexShrink: 0 }}>{icon}</span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#F5EDE8", marginBottom: 6 }}>{title}</div>
                    <div style={{ fontSize: 12, color: "rgba(245,237,232,.5)", lineHeight: 1.7 }}>{desc}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: "96px 48px", background: t.bgAccent }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Reveal style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="section-label" style={{ justifyContent: "center", marginBottom: 20 }}>Our Services</div>
            <h2 className="serif" style={{ fontSize: "clamp(28px, 3vw, 44px)", fontWeight: 400, fontStyle: "italic", color: t.text }}>Curated for Your Elevation</h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {[
              { title: "Transformation Coaching", price: "From $299/mo", feats: ["Weekly 1:1 sessions", "Personalised growth plan", "Email support", "Resource library"] },
              { title: "Intensive Retreat", price: "From $1,499", feats: ["3-day immersive experience", "Group & private sessions", "Luxury venue", "Post-retreat support"], hot: true },
              { title: "Group Circles", price: "From $97/mo", feats: ["Monthly group sessions", "Community forum access", "Guided journaling", "Accountability partners"] },
            ].map(({ title, price, feats, hot }, i) => (
              <Reveal key={title} delay={i * 80}>
                <div className="card" style={{ padding: "44px 34px", position: "relative", border: hot ? `2px solid ${t.rose}` : undefined, background: t.cardBg }}>
                  {hot && <div style={{ position: "absolute", top: -15, left: "50%", transform: "translateX(-50%)", background: t.roseDeep, color: "#FFFDF9", fontSize: 9, letterSpacing: 2, padding: "5px 18px", borderRadius: "100px", textTransform: "uppercase", whiteSpace: "nowrap" }}>Most Popular</div>}
                  <h3 className="serif" style={{ fontSize: 24, fontWeight: 400, fontStyle: "italic", marginBottom: 8, color: t.text }}>{title}</h3>
                  <div style={{ fontSize: 22, fontWeight: 300, color: t.gold, marginBottom: 28 }}>{price}</div>
                  {feats.map(f => (
                    <div key={f} style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                      <div style={{ width: 5, height: 5, background: t.rose, borderRadius: "50%", flexShrink: 0, marginTop: 6 }} />
                      <span style={{ fontSize: 13, color: t.textMuted }}>{f}</span>
                    </div>
                  ))}
                  <button className={hot ? "btn btn-rose" : "btn btn-outline"} style={{ width: "100%", marginTop: 28, fontSize: 11, letterSpacing: "2px" }}>Book Now</button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 48px", background: t.bgAlt, textAlign: "center" }}>
        <Reveal>
          <div className="section-label" style={{ justifyContent: "center", marginBottom: 20 }}>Transformational Stories</div>
          <h2 className="serif" style={{ fontSize: "clamp(28px, 3vw, 42px)", fontWeight: 400, fontStyle: "italic", color: t.text, marginBottom: 24 }}>She Did It. So Can You.</h2>
          <p style={{ fontSize: 14, color: t.textMuted, lineHeight: 1.9, marginBottom: 36 }}>Real women, real transformations. Discover how Ms. Ellevation has changed lives.</p>
          <button className="btn btn-outline" onClick={() => setPage("ms-stories")}>Read Their Stories</button>
        </Reveal>
      </section>
    </div>
  );
}

// ── ELLEVATION HUB ────────────────────────────────────────────────────────────
function HubPage({ setPage, t }) {
  const impacts = [
    { title: "Young Generations", age: "Ages 5–16", icon: "🌱", color: t.sage, desc: "Building confidence, identity, and purposeful futures." },
    { title: "Men & Boys", icon: "⚡", color: t.gold, desc: "Championing equity and community with men and boys as allies." },
    { title: "Women & Community", icon: "🌸", color: t.rose, desc: "Sanctuaries of growth, leadership, and mutual elevation." },
    { title: "Professional Pathways", icon: "💼", color: t.textMuted, desc: "Connecting professionals with networks and mentors." },
  ];

  const tiers = [
    { tier: "Foundation", price: "$49/mo", color: t.textMuted, feats: ["Community forum", "Monthly webinars", "Newsletter & resources", "Events discounts"] },
    { tier: "Ellevate", price: "$149/mo", color: t.gold, feats: ["All Foundation benefits", "Monthly group coaching", "Directory listing", "Mentorship matching", "Priority events"], hot: true },
    { tier: "Luminary", price: "$349/mo", color: t.roseDeep, feats: ["All Ellevate benefits", "1:1 strategy sessions", "Featured directory", "Alliance opportunities", "VIP access"] },
  ];

  return (
    <div className="page-wrap">
      <section className="hero-hub" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "128px 48px 80px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%" }}>
          <Reveal style={{ maxWidth: 740 }}>
            <div style={{ fontSize: 9, letterSpacing: 5, color: t.sage, textTransform: "uppercase", marginBottom: 28, fontWeight: 600 }}>Ellevation Hub</div>
            <h1 className="serif" style={{ fontSize: "clamp(50px, 6vw, 80px)", fontWeight: 400, color: "#F5EDE8", lineHeight: 1.1, fontStyle: "italic", marginBottom: 28 }}>
              The Professional<br /><span style={{ color: "#A8C8A8" }}>Ecosystem</span><br />for Collective Rise
            </h1>
            <div style={{ width: 52, height: 3, background: t.sage, borderRadius: "99px", marginBottom: 28 }} />
            <p style={{ fontSize: 15, lineHeight: 1.9, color: "rgba(245,237,232,.6)", maxWidth: 520, marginBottom: 48, fontWeight: 300 }}>A thriving membership community where professionals, leaders, and changemakers connect, collaborate, and create lasting impact.</p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <button className="btn btn-gold" onClick={() => setPage("join")}>Join Membership</button>
              <button className="btn btn-ghost-light" onClick={() => setPage("hub-ecosystem")}>Explore Ecosystem</button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Impact pillars */}
      <section style={{ padding: "100px 48px", background: t.bgAlt }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Reveal style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="section-label" style={{ justifyContent: "center", marginBottom: 20 }}>Impact Areas</div>
            <h2 className="serif" style={{ fontSize: "clamp(28px, 3vw, 44px)", fontWeight: 400, fontStyle: "italic", color: t.text }}>Four Pillars of Transformation</h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
            {impacts.map(({ title, age, icon, color, desc }, i) => (
              <Reveal key={title} delay={i * 80}>
                <div className="card" style={{ padding: "40px 24px", textAlign: "center", background: t.cardBg }}>
                  <div style={{ fontSize: 38, marginBottom: 18 }}>{icon}</div>
                  <div style={{ width: 36, height: 3, background: color, margin: "0 auto 18px", borderRadius: "99px" }} />
                  <h3 className="serif" style={{ fontSize: 18, fontWeight: 400, fontStyle: "italic", marginBottom: 6, color: t.text }}>{title}</h3>
                  {age && <div style={{ fontSize: 10, letterSpacing: 2, color, textTransform: "uppercase", marginBottom: 12 }}>{age}</div>}
                  <p style={{ fontSize: 12, lineHeight: 1.8, color: t.textMuted }}>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section style={{ padding: "100px 48px", background: t.bg }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="section-label" style={{ justifyContent: "center", marginBottom: 20 }}>Membership Tiers</div>
            <h2 className="serif" style={{ fontSize: "clamp(28px, 3vw, 44px)", fontWeight: 400, fontStyle: "italic", color: t.text }}>Choose Your Path</h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {tiers.map(({ tier, price, color, feats, hot }, i) => (
              <Reveal key={tier} delay={i * 80}>
                <div className="card" style={{ padding: "48px 34px", position: "relative", border: hot ? `2px solid ${color}` : undefined, background: t.cardBg }}>
                  {hot && <div style={{ position: "absolute", top: -15, left: "50%", transform: "translateX(-50%)", background: color, color: "#FFFDF9", fontSize: 9, letterSpacing: 2, padding: "5px 18px", borderRadius: "100px", textTransform: "uppercase", whiteSpace: "nowrap" }}>Most Popular</div>}
                  <div style={{ fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color, marginBottom: 12, fontWeight: 600 }}>Tier</div>
                  <h3 className="serif" style={{ fontSize: 30, fontWeight: 400, fontStyle: "italic", color: t.text, marginBottom: 8 }}>{tier}</h3>
                  <div style={{ fontSize: 24, fontWeight: 300, color: t.gold, marginBottom: 28 }}>{price}</div>
                  {feats.map(f => (
                    <div key={f} style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                      <div style={{ width: 5, height: 5, background: color, borderRadius: "50%", flexShrink: 0, marginTop: 6 }} />
                      <span style={{ fontSize: 13, color: t.textMuted }}>{f}</span>
                    </div>
                  ))}
                  <button className={hot ? "btn btn-gold" : "btn btn-outline"} style={{ width: "100%", marginTop: 28, fontSize: 11, letterSpacing: "2px", ...(hot ? { background: color } : { color, borderColor: color }) }} onClick={() => setPage("join")}>
                    {hot ? "Join Ellevate" : tier === "Foundation" ? "Start Free Trial" : "Apply for Luminary"}
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 48px", background: t.heroStart, textAlign: "center" }}>
        <Reveal>
          <h2 className="serif" style={{ fontSize: "clamp(28px, 3vw, 44px)", fontWeight: 400, fontStyle: "italic", color: "#F5EDE8", marginBottom: 24 }}>Ready to Connect?</h2>
          <p style={{ fontSize: 14, color: "rgba(245,237,232,.5)", lineHeight: 1.9, marginBottom: 36 }}>Book a consultation and discover how Ellevation Hub can transform your professional journey.</p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn btn-gold">Book a Consultation</button>
            <button className="btn btn-ghost-light" onClick={() => setPage("contact")}>Connect With Us</button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

// ── DIRECTORY PAGE ────────────────────────────────────────────────────────────
const LISTINGS = [
  { name: "Sarah Chen", role: "Executive Life Coach", cat: "Coaches", loc: "Sydney, NSW", bio: "12 years guiding leaders to clarity and purpose.", tags: ["Leadership", "Executive", "Mindset"] },
  { name: "Fatima Al-Rashid", role: "Community Strategist", cat: "Community Leaders", loc: "Melbourne, VIC", bio: "Building thriving communities through systemic change.", tags: ["Strategy", "Community", "DEI"] },
  { name: "Nina Patel", role: "Holistic Wellness Guide", cat: "Wellness", loc: "Brisbane, QLD", bio: "Integrative wellness for the modern professional woman.", tags: ["Wellness", "Holistic", "Mental Health"] },
  { name: "Anita Osei", role: "Business Growth Mentor", cat: "Businesses", loc: "Perth, WA", bio: "Helping women-owned businesses scale with confidence.", tags: ["Business", "Growth", "Mentoring"] },
  { name: "Dr. Mei Lin", role: "Education Consultant", cat: "Education", loc: "Sydney, NSW", bio: "Transforming learning environments for lasting impact.", tags: ["Education", "Curriculum", "Leadership"] },
  { name: "Layla Hasib", role: "Alliance Director", cat: "Alliances", loc: "Adelaide, SA", bio: "Connecting organisations across borders for shared impact.", tags: ["Alliances", "Global", "Partnerships"] },
  { name: "Renee Bouchard", role: "Career Transition Coach", cat: "Coaches", loc: "Melbourne, VIC", bio: "Empowering women through pivotal career reinventions.", tags: ["Career", "Coaching", "Transitions"] },
  { name: "Sophia Torres", role: "Wellness & Nutrition Expert", cat: "Wellness", loc: "Gold Coast, QLD", bio: "Nourishing bodies and minds for peak performance.", tags: ["Nutrition", "Wellness", "Performance"] },
  { name: "Amara Okonkwo", role: "Professional Development Leader", cat: "Professionals", loc: "Canberra, ACT", bio: "Advancing women in corporate and civic spheres.", tags: ["Professional Dev", "Corporate", "Leadership"] },
];

function DirectoryPage({ setPage, t }) {
  const cats = ["All", "Coaches", "Professionals", "Community Leaders", "Businesses", "Wellness", "Education", "Alliances"];
  const [activeCat, setActiveCat] = useState("All");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);

  const filtered = LISTINGS.filter(l =>
    (activeCat === "All" || l.cat === activeCat) &&
    (!search || l.name.toLowerCase().includes(search.toLowerCase()) || l.role.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="page-wrap" style={{ paddingTop: 76 }}>
      <div className="hero-sub" style={{ padding: "80px 48px 64px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <Orbs t={t} />
        <Reveal>
          <div className="section-label" style={{ justifyContent: "center", color: `${t.goldLight}BB`, marginBottom: 20 }}>Professional Directory</div>
          <h1 className="serif" style={{ fontSize: "clamp(36px, 4.5vw, 60px)", fontWeight: 400, fontStyle: "italic", color: "#F5EDE8", marginBottom: 18 }}>Discover Our Community</h1>
          <p style={{ fontSize: 14, color: "rgba(245,237,232,.5)", maxWidth: 540, margin: "0 auto 44px" }}>Connect with coaches, professionals, community leaders, and changemakers.</p>
          <div style={{ maxWidth: 560, margin: "0 auto", position: "relative" }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, role, or expertise..." style={{ paddingLeft: 48, background: "rgba(255,255,255,.08)", border: `1.5px solid ${t.gold}33`, color: "#F5EDE8", borderRadius: "100px" }} />
            <span style={{ position: "absolute", left: 18, top: "50%", transform: "translateY(-50%)", fontSize: 16, color: t.gold, pointerEvents: "none" }}>🔍</span>
          </div>
        </Reveal>
      </div>

      <div style={{ padding: "56px 48px", background: t.bg, minHeight: "60vh" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 44, alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {cats.map(c => <span key={c} className={`tag ${activeCat === c ? "active" : ""}`} onClick={() => setActiveCat(c)}>{c}</span>)}
            </div>
            <button className="btn btn-gold btn-sm" onClick={() => setModal(true)}>+ Get Listed</button>
          </div>

          <div style={{ fontSize: 12, color: t.textMuted, letterSpacing: 1, marginBottom: 28 }}>{filtered.length} member{filtered.length !== 1 ? "s" : ""} found</div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22 }}>
            {filtered.map(({ name, role, cat, loc, bio, tags }, i) => (
              <Reveal key={name} delay={(i % 3) * 60}>
                <div className="card" style={{ overflow: "hidden", background: t.cardBg }}>
                  <div style={{ height: 5, background: `linear-gradient(to right, ${t.gold}, ${t.rose})` }} />
                  <div style={{ padding: "26px 24px" }}>
                    <div style={{ display: "flex", gap: 14, marginBottom: 14 }}>
                      <div style={{ width: 50, height: 50, borderRadius: "16px", background: `linear-gradient(135deg, ${t.gold}, ${t.rose})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600, color: "#FFFDF9", flexShrink: 0 }}>
                        {name.split(" ").map(w => w[0]).join("")}
                      </div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600, color: t.text, marginBottom: 2 }}>{name}</div>
                        <div style={{ fontSize: 12, color: t.textMuted }}>{role}</div>
                        <div style={{ fontSize: 10, color: t.textFaint, marginTop: 2 }}>📍 {loc}</div>
                      </div>
                    </div>
                    <p style={{ fontSize: 12, color: t.textMuted, lineHeight: 1.75, marginBottom: 14 }}>{bio}</p>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
                      {tags.map(tg => <span key={tg} className="tag" style={{ fontSize: 9, padding: "3px 8px" }}>{tg}</span>)}
                    </div>
                    <div style={{ borderTop: `1px solid ${t.border}`, paddingTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className="tag" style={{ fontSize: 9 }}>{cat}</span>
                      <button className="btn btn-outline btn-sm" style={{ fontSize: 9, padding: "6px 14px" }} onClick={() => setModal(true)}>Connect →</button>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Get listed CTA */}
          <Reveal style={{ marginTop: 80 }}>
            <div style={{ background: t.bgAccent, border: `1px solid ${t.border}`, borderRadius: "28px", padding: "60px 48px", textAlign: "center" }}>
              <div className="section-label" style={{ justifyContent: "center", marginBottom: 18 }}>Join the Directory</div>
              <h2 className="serif" style={{ fontSize: 34, fontWeight: 400, fontStyle: "italic", marginBottom: 18, color: t.text }}>Share Your Expertise</h2>
              <p style={{ fontSize: 13, color: t.textMuted, lineHeight: 1.9, maxWidth: 500, margin: "0 auto 36px" }}>Get your professional profile in front of thousands of women seeking connection, collaboration, and the services you offer.</p>
              <button className="btn btn-gold" onClick={() => setModal(true)}>Request a Listing</button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.7)", zIndex: 500, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, backdropFilter: "blur(6px)" }} onClick={() => setModal(false)}>
          <div style={{ background: t.surface, maxWidth: 540, width: "100%", padding: "52px 44px", borderRadius: "28px", position: "relative", animation: "scaleUp .3s cubic-bezier(.22,1,.36,1)", border: `1px solid ${t.border}` }} onClick={e => e.stopPropagation()}>
            <button onClick={() => setModal(false)} style={{ position: "absolute", top: 20, right: 20, background: t.bgAccent, border: "none", width: 32, height: 32, borderRadius: "10px", cursor: "pointer", color: t.textMuted, fontSize: 14 }}>✕</button>
            <div className="section-label" style={{ marginBottom: 12 }}>Get Listed</div>
            <h3 className="serif" style={{ fontSize: 28, fontWeight: 400, fontStyle: "italic", marginBottom: 28, color: t.text }}>Share Your Details</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <input placeholder="Full Name *" />
                <input placeholder="Professional Title *" />
              </div>
              <input placeholder="Email Address *" />
              <input placeholder="Phone Number" />
              <input placeholder="Location (City, State)" />
              <select>
                <option value="">Select Category</option>
                {["Coaches", "Professionals", "Community Leaders", "Businesses", "Wellness", "Education", "Alliances"].map(c => <option key={c}>{c}</option>)}
              </select>
              <textarea placeholder="Brief Bio (2–3 sentences)" style={{ minHeight: 86, resize: "vertical" }} />
              <button className="btn btn-gold" style={{ width: "100%", fontSize: 12, letterSpacing: "2px" }}>Submit Inquiry</button>
            </div>
            <p style={{ fontSize: 11, color: t.textFaint, textAlign: "center", marginTop: 14, lineHeight: 1.7 }}>Our team will review your submission within 2–3 business days.</p>
          </div>
        </div>
      )}
    </div>
  );
}

// ── EVENTS PAGE ───────────────────────────────────────────────────────────────
function EventsPage({ t }) {
  const evs = [
    { date: "14 JUN", year: "2025", title: "Rise Summit: Women in Leadership", type: "Conference", loc: "Sydney, NSW", desc: "A full-day summit for leaders, innovators, and changemakers.", price: "$149" },
    { date: "22 JUL", year: "2025", title: "Ms. Ellevation Intensive Retreat", type: "Retreat", loc: "Blue Mountains, NSW", desc: "3 days of immersive personal transformation in a luxury setting.", price: "$1,499" },
    { date: "08 AUG", year: "2025", title: "Ellevation Hub Annual Gala", type: "Gala", loc: "Melbourne, VIC", desc: "An elegant evening celebrating community and forging connections.", price: "$199" },
    { date: "15 SEP", year: "2025", title: "Young Futures Forum", type: "Workshop", loc: "Brisbane, QLD", desc: "Empowering the next generation of leaders aged 13–18.", price: "Free" },
    { date: "20 OCT", year: "2025", title: "Professional Pathways Expo", type: "Expo", loc: "Perth, WA", desc: "Connect with employers, mentors, and professional development resources.", price: "$49" },
    { date: "08 NOV", year: "2025", title: "Year-End Community Celebration", type: "Celebration", loc: "Adelaide, SA", desc: "Reflecting on the year's impact and setting intentions ahead.", price: "$79" },
  ];

  return (
    <div className="page-wrap" style={{ paddingTop: 76 }}>
      <div className="hero-sub" style={{ padding: "80px 48px 64px", textAlign: "center" }}>
        <Reveal>
          <div className="section-label" style={{ justifyContent: "center", color: `${t.goldLight}BB`, marginBottom: 20 }}>Events</div>
          <h1 className="serif" style={{ fontSize: "clamp(36px, 4.5vw, 60px)", fontWeight: 400, fontStyle: "italic", color: "#F5EDE8", marginBottom: 16 }}>Where We Gather</h1>
          <p style={{ fontSize: 14, color: "rgba(245,237,232,.5)", maxWidth: 480, margin: "0 auto" }}>In-person and virtual gatherings designed to inspire, connect, and elevate.</p>
        </Reveal>
      </div>

      <div style={{ padding: "60px 48px", background: t.bg, maxWidth: 1140, margin: "0 auto" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {evs.map(({ date, year, title, type, loc, desc, price }, i) => (
            <Reveal key={title} delay={i * 60}>
              <div className="card" style={{ display: "grid", gridTemplateColumns: "140px 1fr auto", gap: 36, alignItems: "center", padding: "32px 40px", background: t.cardBg }}>
                <div style={{ textAlign: "center", borderRight: `1px solid ${t.border}`, paddingRight: 36 }}>
                  <div className="serif" style={{ fontSize: 40, fontWeight: 400, color: t.gold, lineHeight: 1 }}>{date.split(" ")[0]}</div>
                  <div style={{ fontSize: 10, letterSpacing: 2, color: t.textMuted, textTransform: "uppercase", marginTop: 4 }}>{date.split(" ")[1]} {year}</div>
                </div>
                <div>
                  <div style={{ fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: t.gold, marginBottom: 8, fontWeight: 600 }}>{type}</div>
                  <h3 className="serif" style={{ fontSize: 22, fontWeight: 400, fontStyle: "italic", marginBottom: 8, color: t.text }}>{title}</h3>
                  <p style={{ fontSize: 13, color: t.textMuted, lineHeight: 1.7, marginBottom: 8 }}>{desc}</p>
                  <span style={{ fontSize: 12, color: t.textMuted }}>📍 {loc}</span>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: 22, fontWeight: 300, color: t.gold, marginBottom: 14 }}>{price}</div>
                  <button className="btn btn-gold btn-sm">Register Now</button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── CONTACT PAGE ──────────────────────────────────────────────────────────────
function ContactPage({ t }) {
  return (
    <div className="page-wrap" style={{ paddingTop: 76 }}>
      <div className="hero-sub" style={{ padding: "80px 48px 64px", textAlign: "center" }}>
        <Reveal>
          <div className="section-label" style={{ justifyContent: "center", color: `${t.goldLight}BB`, marginBottom: 20 }}>Contact</div>
          <h1 className="serif" style={{ fontSize: "clamp(36px, 4.5vw, 60px)", fontWeight: 400, fontStyle: "italic", color: "#F5EDE8" }}>Let's Connect</h1>
        </Reveal>
      </div>
      <div style={{ padding: "72px 48px", background: t.bg }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: 80 }}>
          <Reveal>
            <h2 className="serif" style={{ fontSize: 34, fontWeight: 400, fontStyle: "italic", marginBottom: 20, color: t.text }}>We'd Love to Hear From You</h2>
            <p style={{ fontSize: 14, color: t.textMuted, lineHeight: 1.9, marginBottom: 44 }}>Whether you're ready to join, want to partner with us, or simply want to learn more — our team is here for you.</p>
            {[["Email", "hello@ellevation.com.au"], ["Phone", "+61 2 9000 0000"], ["Location", "Sydney, NSW, Australia"]].map(([label, value]) => (
              <div key={label} style={{ marginBottom: 28 }}>
                <div style={{ fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: t.gold, marginBottom: 4, fontWeight: 600 }}>{label}</div>
                <div style={{ fontSize: 15, color: t.text }}>{value}</div>
              </div>
            ))}
          </Reveal>
          <Reveal delay={80}>
            <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: "28px", padding: "48px 42px" }}>
              <h3 className="serif" style={{ fontSize: 26, fontWeight: 400, fontStyle: "italic", marginBottom: 28, color: t.text }}>Send Us a Message</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <input placeholder="First Name" /><input placeholder="Last Name" />
                </div>
                <input placeholder="Email Address" />
                <input placeholder="Phone (optional)" />
                <select>
                  <option>How can we help you?</option>
                  {["General Enquiry", "Ms. Ellevation", "Ellevation Hub Membership", "Directory Listing", "Partnership/Alliance", "Events", "Media"].map(o => <option key={o}>{o}</option>)}
                </select>
                <textarea placeholder="Your message..." style={{ minHeight: 120, resize: "vertical" }} />
                <button className="btn btn-gold" style={{ width: "100%", padding: "14px", fontSize: 12, letterSpacing: "2px" }}>Send Message</button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

// ── ABOUT PAGE ────────────────────────────────────────────────────────────────
function AboutPage({ setPage, t }) {
  return (
    <div className="page-wrap" style={{ paddingTop: 76 }}>
      <div className="hero-sub" style={{ padding: "80px 48px 64px", textAlign: "center" }}>
        <Reveal>
          <div className="section-label" style={{ justifyContent: "center", color: `${t.goldLight}BB`, marginBottom: 20 }}>About Us</div>
          <h1 className="serif" style={{ fontSize: "clamp(36px, 4.5vw, 60px)", fontWeight: 400, fontStyle: "italic", color: "#F5EDE8", marginBottom: 16 }}>Our Story</h1>
          <p style={{ fontSize: 14, color: "rgba(245,237,232,.5)", maxWidth: 580, margin: "0 auto" }}>Born from a belief that every woman deserves a space to rise — fully, beautifully, and together.</p>
        </Reveal>
      </div>

      <section style={{ padding: "88px 48px", background: t.bgAlt }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <Reveal>
            <h2 className="serif" style={{ fontSize: "clamp(28px, 3vw, 46px)", fontWeight: 400, fontStyle: "italic", marginBottom: 28, lineHeight: 1.35, color: t.text }}>
              A Vision for Every Woman,<br /><span className="grad-text">A Platform for the Collective</span>
            </h2>
            {["Ellevation was founded on a simple but profound truth: women thrive when they are seen, supported, and connected to a community that believes in their power.", "From the boardroom to the community hall, from personal healing to professional mastery — Ellevation exists to serve every dimension of a woman's life and ambition.", "Through Ms. Ellevation and Ellevation Hub — we create a living ecosystem where transformation is not a destination, but a way of being."].map((p, i) => (
              <p key={i} style={{ fontSize: 15, lineHeight: 1.95, color: t.textMuted, marginBottom: 18 }}>{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <section style={{ padding: "88px 48px", background: t.bg }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {[
            { word: "Vision", text: "A world where every woman steps fully into her power, surrounded by a community that celebrates and supports her rise." },
            { word: "Mission", text: "To provide the tools, connections, and community that empower women to transform their lives and elevate their communities." },
            { word: "Values", text: "Authenticity. Excellence. Compassion. Community. Courage. These are not just words — they are the foundation of everything we do." },
          ].map(({ word, text }, i) => (
            <Reveal key={word} delay={i * 80}>
              <div className="card" style={{ padding: "44px 34px", background: t.cardBg }}>
                <div className="serif grad-text" style={{ fontSize: 48, fontWeight: 400, fontStyle: "italic", marginBottom: 18, lineHeight: 1, display: "block" }}>{word}</div>
                <p style={{ fontSize: 13, lineHeight: 1.9, color: t.textMuted }}>{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section style={{ padding: "88px 48px", textAlign: "center", background: t.bgAccent }}>
        <Reveal>
          <div className="section-label" style={{ justifyContent: "center", marginBottom: 20 }}>Leadership</div>
          <h2 className="serif" style={{ fontSize: 38, fontWeight: 400, fontStyle: "italic", marginBottom: 52, color: t.text }}>Meet Our Team</h2>
        </Reveal>
        <div style={{ display: "flex", gap: 40, justifyContent: "center", flexWrap: "wrap", maxWidth: 900, margin: "0 auto" }}>
          {[{ name: "Victoria Rhodes", role: "Founder & CEO", init: "VR" }, { name: "Aisha Okafor", role: "Director of Programs", init: "AO" }, { name: "Carmen Santos", role: "Head of Community", init: "CS" }].map(({ name, role, init }, i) => (
            <Reveal key={name} delay={i * 80}>
              <div style={{ textAlign: "center", width: 200 }}>
                <div style={{ width: 110, height: 110, borderRadius: "32px", background: `linear-gradient(135deg, ${t.gold}, ${t.rose})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 400, color: "#FFFDF9", margin: "0 auto 18px", fontFamily: "'Playfair Display',serif", fontStyle: "italic", boxShadow: `0 8px 32px ${t.gold}33` }}>{init}</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: t.text, marginBottom: 4 }}>{name}</div>
                <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: t.textMuted }}>{role}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section style={{ padding: "72px 48px", background: t.heroStart, textAlign: "center" }}>
        <Reveal>
          <h2 className="serif" style={{ fontSize: 38, fontWeight: 400, fontStyle: "italic", color: "#F5EDE8", marginBottom: 28 }}>Join Our Ecosystem</h2>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn btn-gold" onClick={() => setPage("ms")}>Explore Ms. Ellevation</button>
            <button className="btn btn-ghost-light" onClick={() => setPage("hub")}>Join Ellevation Hub</button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

// ── JOIN PAGE ─────────────────────────────────────────────────────────────────
function JoinPage({ t }) {
  const [tier, setTier] = useState("Ellevate");

  return (
    <div className="page-wrap" style={{ paddingTop: 76 }}>
      <div className="hero-sub" style={{ padding: "80px 48px 64px", textAlign: "center" }}>
        <Reveal>
          <div className="section-label" style={{ justifyContent: "center", color: `${t.goldLight}BB`, marginBottom: 20 }}>Membership</div>
          <h1 className="serif" style={{ fontSize: "clamp(36px, 4.5vw, 60px)", fontWeight: 400, fontStyle: "italic", color: "#F5EDE8" }}>Join Ellevation</h1>
        </Reveal>
      </div>

      <div style={{ padding: "64px 48px", background: t.bg }}>
        <div style={{ maxWidth: 940, margin: "0 auto" }}>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginBottom: 52 }}>
            {["Foundation", "Ellevate", "Luminary"].map(ti => (
              <button key={ti} onClick={() => setTier(ti)} className="btn" style={{ padding: "12px 28px", fontSize: 12, letterSpacing: "1.5px", borderRadius: "100px", background: tier === ti ? t.gold : "transparent", color: tier === ti ? "#FFFDF9" : t.text, border: `1.5px solid ${tier === ti ? t.gold : t.border}`, boxShadow: tier === ti ? `0 4px 20px ${t.gold}44` : "none" }}>
                {ti}
              </button>
            ))}
          </div>

          <Reveal>
            <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: "28px", padding: "52px 44px" }}>
              <h3 className="serif" style={{ fontSize: 30, fontWeight: 400, fontStyle: "italic", marginBottom: 8, color: t.text }}>Apply for {tier} Membership</h3>
              <p style={{ fontSize: 13, color: t.textMuted, marginBottom: 36 }}>Complete this form and our team will be in touch within 48 hours.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <input placeholder="First Name *" /><input placeholder="Last Name *" />
                </div>
                <input placeholder="Email Address *" />
                <input placeholder="Phone Number" />
                <input placeholder="City, State, Country" />
                <input placeholder="Profession / Industry" />
                <select><option>How did you hear about us?</option>{["Social Media", "Friend / Referral", "Events", "Google", "Other"].map(o => <option key={o}>{o}</option>)}</select>
                <textarea placeholder="What are you hoping to gain from your Ellevation membership?" style={{ minHeight: 100, resize: "vertical" }} />
                <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <input type="checkbox" style={{ width: "auto", marginTop: 3, accentColor: t.gold }} />
                  <span style={{ fontSize: 12, color: t.textMuted, lineHeight: 1.7 }}>I agree to the Ellevation Community Guidelines and Terms of Membership.</span>
                </div>
                <button className="btn btn-gold" style={{ width: "100%", padding: 16, fontSize: 12, letterSpacing: "2px" }}>Submit Application</button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

// ── SIMPLE PAGE ───────────────────────────────────────────────────────────────
function SimplePage({ title, subtitle, children, t }) {
  return (
    <div className="page-wrap" style={{ paddingTop: 76 }}>
      <div className="hero-sub" style={{ padding: "80px 48px 64px", textAlign: "center" }}>
        <Reveal>
          <h1 className="serif" style={{ fontSize: "clamp(32px, 4vw, 54px)", fontWeight: 400, fontStyle: "italic", color: "#F5EDE8", marginBottom: 14 }}>{title}</h1>
          {subtitle && <p style={{ fontSize: 14, color: "rgba(245,237,232,.5)", maxWidth: 520, margin: "0 auto" }}>{subtitle}</p>}
        </Reveal>
      </div>
      <div style={{ padding: "64px 48px", background: t.bg, maxWidth: 1140, margin: "0 auto" }}>{children}</div>
    </div>
  );
}

// ── APP / ROUTER ──────────────────────────────────────────────────────────────
export default function App() {
  const { dark, toggle, t } = useDark();
  const [page, setPage] = useState("home");

  const navigate = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const renderPage = () => {
    switch (page) {
      case "home":        return <HomePage setPage={navigate} t={t} />;
      case "ms":
      case "ms-home":     return <MsPage setPage={navigate} t={t} />;
      case "ms-about":    return (
        <SimplePage title="About Ms. Ellevation" subtitle="The deeply personal journey to becoming your fullest self." t={t}>
          <div style={{ maxWidth: 740, margin: "0 auto" }}>
            <Reveal><p className="serif" style={{ fontSize: 22, fontStyle: "italic", color: t.text, lineHeight: 1.7, marginBottom: 28 }}>"Ms. Ellevation is not a program. It is a becoming."</p></Reveal>
            {["Ms. Ellevation is the heart of the Ellevation ecosystem — a premium, deeply personal transformation journey crafted for women who are ready to do the inner work.", "Through expert coaching, immersive retreats, powerful group circles, and a community of extraordinary women, Ms. Ellevation creates the conditions for real, lasting change.", "Whether you're navigating a life transition, stepping into leadership, healing old narratives, or simply ready to live more fully — this is the space for you."].map((p, i) => (
              <Reveal key={i} delay={i * 80}><p style={{ fontSize: 15, color: t.textMuted, lineHeight: 1.95, marginBottom: 20 }}>{p}</p></Reveal>
            ))}
            <Reveal delay={240}><button className="btn btn-gold" style={{ marginTop: 20 }} onClick={() => navigate("ms-journey")}>Start Your Journey</button></Reveal>
          </div>
        </SimplePage>
      );
      case "ms-stories":  return (
        <SimplePage title="Transformational Stories" subtitle="Real women. Real journeys. Real transformation." t={t}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            {[
              { name: "Michelle T.", role: "Former Corporate Executive", story: "After 18 years in a career that no longer lit me up, Ms. Ellevation gave me the courage to walk away and build something of my own. I've never looked back." },
              { name: "Kezia O.", role: "Mother & Entrepreneur", story: "I came in broken and overwhelmed. I left whole. Ms. Ellevation gave me tools, community, and the belief that I was worth investing in." },
              { name: "Sasha R.", role: "Nonprofit Director", story: "The coaching was extraordinary. But more than that, it was finding my tribe — women who hold each other to a higher standard with so much love." },
              { name: "Yemi A.", role: "Healthcare Professional", story: "I had everything the world said I should want and still felt empty. This journey reconnected me to what truly matters and who I truly am." },
            ].map(({ name, role, story }, i) => (
              <Reveal key={name} delay={i * 60}>
                <div className="card" style={{ padding: "36px 28px", background: t.cardBg }}>
                  <div className="serif" style={{ fontSize: 40, color: t.gold, lineHeight: .8, marginBottom: 18, opacity: .5 }}>"</div>
                  <p className="serif" style={{ fontSize: 16, fontStyle: "italic", lineHeight: 1.85, marginBottom: 24, color: t.text }}>{story}</p>
                  <div style={{ fontSize: 13, fontWeight: 600, color: t.text }}>{name}</div>
                  <div style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: t.textMuted, marginTop: 3 }}>{role}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </SimplePage>
      );
      case "ms-journey":  return (
        <SimplePage title="Start Your Journey" subtitle="Your transformation begins with a single decision." t={t}>
          <div style={{ maxWidth: 640, margin: "0 auto" }}>
            <p style={{ fontSize: 15, color: t.textMuted, lineHeight: 1.9, marginBottom: 36, textAlign: "center" }}>Complete this form to explore which Ms. Ellevation program is the right fit for you.</p>
            <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: "24px", padding: "44px 36px", display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}><input placeholder="First Name *" /><input placeholder="Last Name *" /></div>
              <input placeholder="Email Address *" />
              <input placeholder="Phone Number" />
              <select><option>What brought you here?</option>{["Career Transition", "Life Transition", "Personal Growth", "Healing & Recovery", "Leadership Development", "Finding Purpose"].map(o => <option key={o}>{o}</option>)}</select>
              <textarea placeholder="Tell us about what you're hoping to transform..." style={{ minHeight: 110, resize: "vertical" }} />
              <button className="btn btn-rose" style={{ width: "100%", padding: 15, fontSize: 12, letterSpacing: "2px" }}>Begin My Journey</button>
            </div>
          </div>
        </SimplePage>
      );
      case "hub":          return <HubPage setPage={navigate} t={t} />;
      case "hub-ecosystem": return (
        <SimplePage title="The Ecosystem" subtitle="A thriving interconnected community of purpose and possibility." t={t}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 40 }}>
            {[["Community Forums", "🗣"], ["Professional Directories", "📋"], ["Event Network", "🎪"], ["Mentorship Matching", "🤝"], ["Alliance Programs", "🌐"], ["Resource Library", "📚"]].map(([f, ico], i) => (
              <Reveal key={f} delay={i * 60}>
                <div className="card" style={{ padding: "32px 28px", background: t.cardBg, display: "flex", gap: 18, alignItems: "center" }}>
                  <div style={{ fontSize: 32 }}>{ico}</div>
                  <h3 className="serif" style={{ fontSize: 20, fontWeight: 400, fontStyle: "italic", color: t.text }}>{f}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </SimplePage>
      );
      case "directory":   return <DirectoryPage setPage={navigate} t={t} />;
      case "events":      return <EventsPage t={t} />;
      case "contact":     return <ContactPage t={t} />;
      case "about":       return <AboutPage setPage={navigate} t={t} />;
      case "join":        return <JoinPage t={t} />;
      case "alliances":   return (
        <SimplePage title="Alliances" subtitle="Strategic partnerships for greater collective impact." t={t}>
          <div style={{ maxWidth: 740, margin: "0 auto 52px" }}>
            <Reveal><p style={{ fontSize: 15, color: t.textMuted, lineHeight: 1.9, marginBottom: 28 }}>Ellevation partners with organisations, institutions, and businesses who share our commitment to empowering women and communities.</p>
            <button className="btn btn-gold" style={{ fontSize: 12, letterSpacing: "2px" }}>Become an Alliance Partner</button></Reveal>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
            {["Corporate Partners", "Nonprofit Alliances", "Academic Partners", "Government Bodies", "Community Organisations", "International Partners"].map((p, i) => (
              <Reveal key={p} delay={i * 60}>
                <div className="card" style={{ padding: "28px 24px", textAlign: "center", background: t.cardBg }}>
                  <div className="serif" style={{ fontSize: 18, fontStyle: "italic", color: t.text }}>{p}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </SimplePage>
      );
      default: return (
        <SimplePage title="Coming Soon" subtitle="This page is being crafted with care." t={t}>
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <p style={{ color: t.textMuted }}>This section is currently in development.</p>
          </div>
        </SimplePage>
      );
    }
  };

  return (
    <>
      <style>{buildStyle(t, dark)}</style>
      <style>{`
        @media(max-width:900px){.hide-md{display:none!important;}.mobile-row{display:flex!important;gap:12px;align-items:center;}}
        .mobile-row{display:none;}
        * { transition: background-color .35s ease, border-color .35s ease, color .35s ease; }
        .btn, .card, input, textarea, select { transition: all .3s ease !important; }
      `}</style>
      <Header page={page} setPage={navigate} dark={dark} toggleDark={toggle} t={t} />
      <main>{renderPage()}</main>
      <Footer setPage={navigate} t={t} />
    </>
  );
}
