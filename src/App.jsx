import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Menu, X, Users, Trophy, Calendar, ImageIcon, Settings, LayoutDashboard,
  CheckCircle2, XCircle, Clock, Phone, User, Plus, Trash2, Pencil,
  ChevronLeft, ChevronRight, AlertTriangle, Loader2, Lock,
  MessageCircle, ArrowUpRight, Sparkles, ClipboardList, BadgeCheck,
  Eye, EyeOff, ListChecks, LogOut
} from "lucide-react";

const LOGO_SRC = "data:image/webp;base64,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";

/* ============================================================
   HAJMA — data layer
   ============================================================ */

const KEYS = {
  tournaments: "hajma_tournaments_v1",
  teams: "hajma_teams_v1",
  regs: "hajma_player_regs_v1",
  settings: "hajma_settings_v1",
  matches: "hajma_matches_v1",
  media: "hajma_media_v1",
};

// Fixed admin accounts. Only SHA-256 password hashes are stored here — never
// the plaintext password — so the real password is never readable from source.
const ADMIN_ACCOUNTS = [
  { username: "AdminH1", passwordHash: "2e875fad825a8897d02670f77963eb352fd46492d73477ef7a70d4607413c68c" },
  { username: "AdminH2", passwordHash: "eb683645c823a4581821a3ea1832224d1e4c449d6fa915951e4892eeb29067de" },
];

const DEFAULT_TOURNAMENTS = [
  {
    id: "t5",
    name: "هَجْمَة 5×5",
    type: "5x5",
    playersPerTeam: 5,
    format: "دوري من دور واحد",
    pricePerPlayer: 3500,
    maxTeams: 10,
    matchesTotal: 45,
    status: "OPEN",
  },
  {
    id: "t7",
    name: "هَجْمَة 7×7",
    type: "7x7",
    playersPerTeam: 7,
    format: "دوري من دور واحد",
    pricePerPlayer: 5000,
    maxTeams: 10,
    matchesTotal: 45,
    status: "OPEN",
  },
];

const DEFAULT_SETTINGS = {
  whatsappNumber: "08738379115",
};

const POSITIONS = ["حارس مرمى", "مدافع", "وسط ميدان", "مهاجم"];
const MEDIA_CATEGORIES = ["أهداف", "Highlights", "أفضل لاعب", "أفضل تصدي", "صور المباريات", "مقابلات"];

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

async function loadKey(key, fallback) {
  try {
    const res = await fetch(`/api/state/${key}`);
    if (!res.ok) throw new Error("load failed");
    const data = await res.json();
    return data.value === null || data.value === undefined ? fallback : data.value;
  } catch (e) {
    return fallback;
  }
}

async function saveKey(key, value) {
  try {
    const res = await fetch(`/api/state/${key}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ value }),
    });
    return res.ok;
  } catch (e) {
    return false;
  }
}

function normalizeIraqPhone(raw) {
  let digits = String(raw || "").replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = "964" + digits.slice(1);
  else if (!digits.startsWith("964")) digits = "964" + digits;
  return digits;
}

function waLink(number, text) {
  const digits = normalizeIraqPhone(number);
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

function formatPrice(n) {
  return Number(n || 0).toLocaleString("en-US");
}

// Self-contained SHA-256 (no Web Crypto / no browser API dependency at all).
// Some embedded/sandboxed contexts silently block or hang on window.crypto.subtle,
// which previously left the login button stuck waiting forever. This version
// never touches a browser API, so it always returns synchronously and reliably.
function sha256Hex(message) {
  function rotr(n, x) { return (x >>> n) | (x << (32 - n)); }
  const K = [
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2,
  ];
  let H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];

  const bytes = [];
  const utf8 = unescape(encodeURIComponent(message));
  for (let i = 0; i < utf8.length; i++) bytes.push(utf8.charCodeAt(i) & 0xff);
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  for (let i = 0; i < 4; i++) bytes.push(0);
  let bl = bitLen;
  const lenBytes = [0, 0, 0, 0, 0, 0, 0, 0];
  for (let i = 7; i >= 4; i--) { lenBytes[i] = bl & 0xff; bl = Math.floor(bl / 256); }
  for (let i = 4; i < 8; i++) bytes.push(lenBytes[i]);

  for (let chunkStart = 0; chunkStart < bytes.length; chunkStart += 64) {
    const w = new Array(64).fill(0);
    for (let i = 0; i < 16; i++) {
      w[i] = ((bytes[chunkStart + i*4] << 24) | (bytes[chunkStart + i*4+1] << 16) | (bytes[chunkStart + i*4+2] << 8) | (bytes[chunkStart + i*4+3])) >>> 0;
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(7, w[i-15]) ^ rotr(18, w[i-15]) ^ (w[i-15] >>> 3);
      const s1 = rotr(17, w[i-2]) ^ rotr(19, w[i-2]) ^ (w[i-2] >>> 10);
      w[i] = (w[i-16] + s0 + w[i-7] + s1) >>> 0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(6,e) ^ rotr(11,e) ^ rotr(25,e);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rotr(2,a) ^ rotr(13,a) ^ rotr(22,a);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      h=g; g=f; f=e; e=(d+temp1)>>>0; d=c; c=b; b=a; a=(temp1+temp2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  return H.map((x) => x.toString(16).padStart(8, "0")).join("");
}

function generateRoundRobin(teamIds) {
  const ids = [...teamIds];
  if (ids.length % 2 !== 0) ids.push(null);
  const n = ids.length;
  const rounds = n - 1;
  const half = n / 2;
  const schedule = [];
  let arr = [...ids];
  for (let r = 0; r < rounds; r++) {
    for (let i = 0; i < half; i++) {
      const home = arr[i];
      const away = arr[n - 1 - i];
      if (home !== null && away !== null) {
        schedule.push({ round: r + 1, home, away });
      }
    }
    arr = [arr[0], arr[n - 1], ...arr.slice(1, n - 1)];
  }
  return schedule;
}

function computeStandings(teams, matches, tournamentId) {
  const rows = {};
  teams
    .filter((t) => t.tournamentId === tournamentId && t.status === "CONFIRMED")
    .forEach((t) => {
      rows[t.id] = { teamId: t.id, name: t.name, played: 0, won: 0, draw: 0, lost: 0, gf: 0, ga: 0, gd: 0, points: 0 };
    });
  matches
    .filter((m) => m.tournamentId === tournamentId && m.status === "PLAYED" && rows[m.home] && rows[m.away])
    .forEach((m) => {
      const h = rows[m.home];
      const a = rows[m.away];
      h.played++; a.played++;
      h.gf += m.homeScore; h.ga += m.awayScore;
      a.gf += m.awayScore; a.ga += m.homeScore;
      if (m.homeScore > m.awayScore) { h.won++; h.points += 3; a.lost++; }
      else if (m.homeScore < m.awayScore) { a.won++; a.points += 3; h.lost++; }
      else { h.draw++; a.draw++; h.points += 1; a.points += 1; }
    });
  return Object.values(rows)
    .map((r) => ({ ...r, gd: r.gf - r.ga }))
    .sort((a, b) => b.points - a.points || b.gd - a.gd || b.gf - a.gf || a.name.localeCompare(b.name, "ar"));
}

/* ============================================================
   Small reusable UI
   ============================================================ */

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let reduced = false;
    try {
      reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {}
    if (reduced) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, className = "", delay = 0 }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`hj-reveal ${visible ? "hj-visible" : ""} ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

function Button({ variant = "primary", size = "md", icon: Icon, children, ...props }) {
  return (
    <button className={`hj-btn hj-btn-${variant} hj-btn-${size}`} {...props}>
      {children}
      {Icon ? <Icon size={size === "sm" ? 15 : 18} strokeWidth={2.25} /> : null}
    </button>
  );
}

function Badge({ tone = "default", children }) {
  return <span className={`hj-badge hj-badge-${tone}`}>{children}</span>;
}

function EmptyState({ icon: Icon, title, subtitle }) {
  return (
    <div className="hj-empty">
      <div className="hj-empty-icon">
        <Icon size={26} strokeWidth={1.75} />
      </div>
      <p className="hj-empty-title">{title}</p>
      <p className="hj-empty-sub">{subtitle}</p>
    </div>
  );
}

function CapacityRing({ value, max, id, size = 96, stroke = 7 }) {
  const pct = max > 0 ? Math.min(value / max, 1) : 0;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - pct);
  const full = value >= max && max > 0;
  return (
    <div className="hj-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={r} className="hj-ring-track" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={full ? "#22D9E6" : `url(#hjGrad-${id})`}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          className="hj-ring-progress"
        />
        <defs>
          <linearGradient id={`hjGrad-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#22D9E6" />
            <stop offset="100%" stopColor="#7CECF2" />
          </linearGradient>
        </defs>
      </svg>
      <div className="hj-ring-label">
        <span className="hj-ring-value">{value}</span>
        <span className="hj-ring-sep">/{max}</span>
      </div>
    </div>
  );
}

function Field({ label, error, optional, children }) {
  return (
    <label className="hj-field">
      <span className="hj-field-label">
        {label}
        {optional ? <span className="hj-field-optional"> — اختياري</span> : null}
      </span>
      {children}
      {error ? <span className="hj-field-error">{error}</span> : null}
    </label>
  );
}

function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className={`hj-toast hj-toast-${toast.type}`}>
      {toast.type === "error" ? <AlertTriangle size={16} /> : <CheckCircle2 size={16} />}
      <span>{toast.message}</span>
    </div>
  );
}

/* ============================================================
   Root App
   ============================================================ */

export default function HajmaApp() {
  const [loading, setLoading] = useState(true);
  const [tournaments, setTournaments] = useState([]);
  const [teams, setTeams] = useState([]);
  const [regs, setRegs] = useState([]);
  const [matches, setMatches] = useState([]);
  const [media, setMedia] = useState([]);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);

  const [page, setPage] = useState({ name: "home" });
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [adminAuthed, setAdminAuthed] = useState(false);

  const toastTimer = useRef(null);
  const notify = useCallback((message, type = "success") => {
    setToast({ message, type });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  useEffect(() => {
    try {
      document.body.style.overflow = menuOpen ? "hidden" : "";
    } catch (e) {}
  }, [menuOpen]);

  useEffect(() => {
    let buffer = "";
    const SECRET = "admin";
    const onKey = (e) => {
      const tag = (document.activeElement?.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (e.key.length !== 1) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-SECRET.length);
      if (buffer === SECRET) {
        buffer = "";
        setPage({ name: "adminLogin" });
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    try {
      document.documentElement.dir = "rtl";
      document.documentElement.lang = "ar";
    } catch (e) {}
    (async () => {
      const [t, tm, r, s, mt, md] = await Promise.all([
        loadKey(KEYS.tournaments, DEFAULT_TOURNAMENTS),
        loadKey(KEYS.teams, []),
        loadKey(KEYS.regs, []),
        loadKey(KEYS.settings, DEFAULT_SETTINGS),
        loadKey(KEYS.matches, []),
        loadKey(KEYS.media, []),
      ]);
      setTournaments(t);
      setTeams(tm);
      setRegs(r);
      setSettings(s);
      setMatches(mt);
      setMedia(md);
      setLoading(false);
    })();
  }, []);

  const goto = (name, params = {}) => {
    setPage({ name, ...params });
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const confirmedCount = useCallback(
    (tournamentId) => teams.filter((t) => t.tournamentId === tournamentId && t.status === "CONFIRMED").length,
    [teams]
  );

  const persistTeams = async (next) => {
    setTeams(next);
    const ok = await saveKey(KEYS.teams, next);
    if (!ok) notify("حدث خطأ. ما قدرنا نكمل العملية. حاول مرة ثانية.", "error");
  };
  const persistTournaments = async (next) => {
    setTournaments(next);
    const ok = await saveKey(KEYS.tournaments, next);
    if (!ok) notify("حدث خطأ. ما قدرنا نكمل العملية. حاول مرة ثانية.", "error");
  };
  const persistRegs = async (next) => {
    setRegs(next);
    const ok = await saveKey(KEYS.regs, next);
    if (!ok) notify("حدث خطأ. ما قدرنا نكمل العملية. حاول مرة ثانية.", "error");
  };
  const persistSettings = async (next) => {
    setSettings(next);
    const ok = await saveKey(KEYS.settings, next);
    if (ok) notify("تم حفظ الإعدادات");
    else notify("حدث خطأ. ما قدرنا نكمل العملية. حاول مرة ثانية.", "error");
  };
  const persistMatches = async (next) => {
    setMatches(next);
    const ok = await saveKey(KEYS.matches, next);
    if (!ok) notify("حدث خطأ. ما قدرنا نكمل العملية. حاول مرة ثانية.", "error");
  };
  const persistMedia = async (next) => {
    setMedia(next);
    const ok = await saveKey(KEYS.media, next);
    if (!ok) notify("حدث خطأ. ما قدرنا نكمل العملية. حاول مرة ثانية.", "error");
  };

  if (loading) {
    return (
      <div className="hj-root hj-loading">
        <Style />
        <Loader2 className="hj-spin" size={28} />
      </div>
    );
  }

  const onAdminPage = page.name === "admin" || page.name === "adminLogin";

  return (
    <div className="hj-root">
      <Style />
      <Toast toast={toast} />

      {!onAdminPage && (
        <Nav page={page} goto={goto} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      )}
      {!onAdminPage && (
        <MobileSheet page={page} goto={goto} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      )}

      <main className="hj-main">
        {page.name === "home" && (
          <Home tournaments={tournaments} confirmedCount={confirmedCount} goto={goto} />
        )}
        {page.name === "tournaments" && (
          <TournamentsPage tournaments={tournaments} confirmedCount={confirmedCount} goto={goto} />
        )}
        {page.name === "tournamentDetail" && (
          <TournamentDetail
            tournament={tournaments.find((t) => t.id === page.id)}
            confirmedCount={confirmedCount}
            goto={goto}
          />
        )}
        {page.name === "registerPlayer" && (
          <RegisterPlayer
            tournaments={tournaments}
            settings={settings}
            regs={regs}
            persistRegs={persistRegs}
            notify={notify}
            goto={goto}
            defaultType={page.type}
          />
        )}
        {page.name === "registerTeam" && (
          <RegisterTeam
            tournaments={tournaments}
            settings={settings}
            teams={teams}
            confirmedCount={confirmedCount}
            persistTeams={persistTeams}
            notify={notify}
            goto={goto}
            defaultType={page.type}
          />
        )}
        {page.name === "matches" && (
          <MatchesPage tournaments={tournaments} teams={teams} matches={matches} />
        )}
        {page.name === "results" && (
          <ResultsPage tournaments={tournaments} teams={teams} matches={matches} />
        )}
        {page.name === "media" && <MediaPage media={media} />}
        {onAdminPage && (
          <Admin
            authed={adminAuthed}
            setAuthed={setAdminAuthed}
            tournaments={tournaments}
            teams={teams}
            regs={regs}
            matches={matches}
            media={media}
            settings={settings}
            confirmedCount={confirmedCount}
            persistTeams={persistTeams}
            persistTournaments={persistTournaments}
            persistRegs={persistRegs}
            persistSettings={persistSettings}
            persistMatches={persistMatches}
            persistMedia={persistMedia}
            notify={notify}
            goto={goto}
          />
        )}
      </main>

      {!onAdminPage && <Footer goto={goto} />}
      {!onAdminPage && <MobileTabBar page={page} goto={goto} />}
    </div>
  );
}

/* ============================================================
   Navigation
   ============================================================ */

function Logo({ size = 34 }) {
  return (
    <img
      src={LOGO_SRC}
      alt="HAJMA"
      className="hj-logo"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      draggable={false}
    />
  );
}

const NAV_ITEMS = [
  { key: "home", label: "الرئيسية" },
  { key: "tournaments", label: "البطولات" },
  { key: "matches", label: "المباريات" },
  { key: "results", label: "النتائج" },
  { key: "media", label: "HAJMA Media" },
];

function Nav({ page, goto, menuOpen, setMenuOpen }) {
  return (
    <header className="hj-nav">
      <div className="hj-nav-inner">
        <button className="hj-brand" onClick={() => goto("home")} aria-label="HAJMA — الرئيسية">
          <Logo size={32} />
          <span className="hj-brand-word">HAJMA</span>
        </button>

        <nav className="hj-nav-links" aria-label="التنقل الرئيسي">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              className={`hj-nav-link ${page.name === item.key ? "hj-active" : ""}`}
              onClick={() => goto(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hj-nav-ctas">
          <Button variant="ghost" size="sm" onClick={() => goto("registerTeam")}>
            سجّل فريقك
          </Button>
          <Button variant="primary" size="sm" onClick={() => goto("registerPlayer")}>
            سجّل ويانا
          </Button>
        </div>

        <button className="hj-menu-btn" onClick={() => setMenuOpen(true)} aria-label="فتح القائمة">
          <Menu size={22} />
        </button>
      </div>
    </header>
  );
}

function MobileSheet({ page, goto, menuOpen, setMenuOpen }) {
  return (
    <>
      <div className={`hj-sheet-backdrop ${menuOpen ? "hj-open" : ""}`} onClick={() => setMenuOpen(false)} />
      <div className={`hj-sheet ${menuOpen ? "hj-open" : ""}`} role="dialog" aria-label="القائمة" aria-hidden={!menuOpen}>
        <div className="hj-sheet-head">
          <span className="hj-brand-word">HAJMA</span>
          <button onClick={() => setMenuOpen(false)} aria-label="إغلاق القائمة">
            <X size={22} />
          </button>
        </div>
        <div className="hj-sheet-links">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              className={`hj-sheet-link ${page.name === item.key ? "hj-active" : ""}`}
              onClick={() => goto(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="hj-sheet-ctas">
          <Button variant="secondary" onClick={() => goto("registerTeam")}>
            سجّل فريقك
          </Button>
          <Button variant="primary" onClick={() => goto("registerPlayer")}>
            سجّل ويانا الآن
          </Button>
        </div>
      </div>
    </>
  );
}

function MobileTabBar({ page, goto }) {
  const tabs = [
    { key: "home", label: "الرئيسية", icon: LayoutDashboard },
    { key: "tournaments", label: "البطولات", icon: Trophy },
    { key: "registerPlayer", label: "سجّل", icon: Sparkles, primary: true },
    { key: "results", label: "النتائج", icon: ListChecks },
    { key: "media", label: "ميديا", icon: ImageIcon },
  ];
  return (
    <nav className="hj-tabbar" aria-label="التنقل السريع">
      {tabs.map((t) => (
        <button
          key={t.key}
          className={`hj-tab ${page.name === t.key ? "hj-active" : ""} ${t.primary ? "hj-tab-primary" : ""}`}
          onClick={() => goto(t.key)}
        >
          <t.icon size={t.primary ? 20 : 18} strokeWidth={2} />
          <span>{t.label}</span>
        </button>
      ))}
    </nav>
  );
}

/* ============================================================
   Home
   ============================================================ */

function Home({ tournaments, confirmedCount, goto }) {
  const activeCount = tournaments.filter((t) => t.status === "OPEN").length;
  return (
    <>
      <section className="hj-hero">
        <div className="hj-hero-glow" aria-hidden="true" />
        <div className="hj-hero-inner">
          <div className="hj-hero-logo">
            <Logo size={84} />
          </div>
          <h1 className="hj-hero-title">هَجْمَة</h1>
          <p className="hj-hero-tagline">الدوري يبدأ هنا.</p>
          <p className="hj-hero-desc">منصة لتنظيم بطولات كرة القدم باحترافية.</p>
          <div className="hj-hero-ctas">
            <Button variant="primary" size="lg" icon={ArrowUpRight} onClick={() => goto("registerPlayer")}>
              سجّل ويانا الآن
            </Button>
            <Button variant="secondary" size="lg" onClick={() => goto("registerTeam")}>
              سجّل فريقك
            </Button>
          </div>
          {activeCount > 0 && (
            <p className="hj-hero-meta">
              {activeCount} بطولة مفتوحة للتسجيل الآن
            </p>
          )}
        </div>
      </section>

      <section className="hj-section">
        <Reveal>
          <div className="hj-section-head">
            <h2>البطولات</h2>
            <p>اختر البطولة المناسبة إلك وسجّل مكانك.</p>
          </div>
        </Reveal>
        <div className="hj-tour-grid">
          {tournaments.map((t, i) => (
            <Reveal key={t.id} delay={i * 80}>
              <TournamentCard tournament={t} confirmed={confirmedCount(t.id)} goto={goto} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

function statusInfo(tournament, confirmed) {
  const full = confirmed >= tournament.maxTeams;
  if (full) return { label: "اكتمل التسجيل", tone: "full" };
  if (tournament.status !== "OPEN") return { label: "التسجيل مغلق", tone: "closed" };
  return { label: "التسجيل مفتوح", tone: "open" };
}

function TournamentCard({ tournament, confirmed, goto }) {
  const st = statusInfo(tournament, confirmed);
  const [type, sub] = tournament.type === "5x5" ? ["5", "5"] : tournament.type.split("x");
  return (
    <article className="hj-tcard">
      <div className="hj-tcard-top">
        <div className="hj-tcard-format">
          <span>{type}</span>
          <span className="hj-tcard-x">×</span>
          <span>{sub}</span>
        </div>
        <Badge tone={st.tone}>{st.label}</Badge>
      </div>

      <div className="hj-tcard-body">
        <CapacityRing value={confirmed} max={tournament.maxTeams} id={tournament.id} />
        <div className="hj-tcard-stats">
          <div className="hj-stat">
            <span className="hj-stat-value">{confirmed} / {tournament.maxTeams}</span>
            <span className="hj-stat-label">فرق</span>
          </div>
          <div className="hj-stat">
            <span className="hj-stat-value">{tournament.matchesTotal}</span>
            <span className="hj-stat-label">مباراة</span>
          </div>
          <div className="hj-stat">
            <span className="hj-stat-value">{formatPrice(tournament.pricePerPlayer)}</span>
            <span className="hj-stat-label">د.ع / لاعب</span>
          </div>
        </div>
      </div>

      <p className="hj-tcard-format-text">{tournament.format}</p>

      <Button variant="outline" size="md" icon={ChevronLeft} onClick={() => goto("tournamentDetail", { id: tournament.id })}>
        التفاصيل
      </Button>
    </article>
  );
}

function TournamentsPage({ tournaments, confirmedCount, goto }) {
  return (
    <section className="hj-section hj-page-top">
      <Reveal>
        <div className="hj-section-head">
          <h2>البطولات</h2>
          <p>كل بطولات هَجْمَة النشطة والقادمة.</p>
        </div>
      </Reveal>
      <div className="hj-tour-grid">
        {tournaments.map((t, i) => (
          <Reveal key={t.id} delay={i * 80}>
            <TournamentCard tournament={t} confirmed={confirmedCount(t.id)} goto={goto} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function TournamentDetail({ tournament, goto, confirmedCount }) {
  if (!tournament) {
    return (
      <section className="hj-section hj-page-top">
        <EmptyState icon={Trophy} title="البطولة غير موجودة" subtitle="رجاءً ارجع لصفحة البطولات." />
        <div className="hj-center-cta">
          <Button variant="secondary" onClick={() => goto("tournaments")}>رجوع للبطولات</Button>
        </div>
      </section>
    );
  }
  const count = confirmedCount(tournament.id);
  const st = statusInfo(tournament, count);
  return (
    <section className="hj-section hj-page-top hj-detail">
      <button className="hj-back" onClick={() => goto("tournaments")}>
        <ChevronRight size={16} /> رجوع
      </button>
      <div className="hj-detail-head">
        <div>
          <h2>{tournament.name}</h2>
          <p>{tournament.format}</p>
        </div>
        <Badge tone={st.tone}>{st.label}</Badge>
      </div>

      <div className="hj-detail-grid">
        <div className="hj-detail-ring">
          <CapacityRing value={count} max={tournament.maxTeams} id={"d-" + tournament.id} size={140} stroke={9} />
          <span className="hj-detail-ring-label">فرق مؤكدة</span>
        </div>
        <div className="hj-detail-facts">
          <div className="hj-fact"><span>عدد الفرق</span><strong>{tournament.maxTeams}</strong></div>
          <div className="hj-fact"><span>عدد المباريات</span><strong>{tournament.matchesTotal}</strong></div>
          <div className="hj-fact"><span>سعر الاشتراك</span><strong>{formatPrice(tournament.pricePerPlayer)} د.ع / لاعب</strong></div>
          <div className="hj-fact"><span>نظام البطولة</span><strong>{tournament.format}</strong></div>
        </div>
      </div>

      <div className="hj-detail-ctas">
        <Button
          variant="primary"
          size="lg"
          disabled={count >= tournament.maxTeams || tournament.status !== "OPEN"}
          onClick={() => goto("registerPlayer", { type: tournament.type })}
        >
          سجّل ويانا الآن
        </Button>
        <Button
          variant="secondary"
          size="lg"
          disabled={count >= tournament.maxTeams || tournament.status !== "OPEN"}
          onClick={() => goto("registerTeam", { type: tournament.type })}
        >
          سجّل فريقك
        </Button>
      </div>
      {(count >= tournament.maxTeams || tournament.status !== "OPEN") && (
        <p className="hj-detail-note">التسجيل غير متاح حالياً لهذه البطولة.</p>
      )}
    </section>
  );
}

/* ============================================================
   Player registration
   ============================================================ */

function RegisterPlayer({ tournaments, settings, regs, persistRegs, notify, goto, defaultType }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [type, setType] = useState(defaultType || "");
  const [teamName, setTeamName] = useState("");
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const [waFallback, setWaFallback] = useState(null);

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "هذا الحقل مطلوب";
    if (!/^0?7\d{9}$/.test(phone.replace(/\s/g, ""))) e.phone = "رقم هاتف غير صالح";
    const ageN = Number(age);
    if (!age || ageN < 5 || ageN > 60) e.age = "أدخل عمر صحيح";
    if (!type) e.type = "اختر نوع البطولة";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (evt) => {
    evt.preventDefault();
    if (!validate()) return;
    const entry = { id: uid(), name, phone, age: Number(age), type, teamName, createdAt: Date.now() };
    await persistRegs([...regs, entry]);
    setDone(true);
    const tourName = tournaments.find((t) => t.type === type)?.name || type;
    const msg = `السلام عليكم، أريد التسجيل مع هَجْمَة ⚽\n\nالاسم: ${name}\nرقم الهاتف: ${phone}\nالعمر: ${age}\nالبطولة: ${tourName}\nاسم الفريق: ${teamName || "—"}`;
    setTimeout(() => {
      const win = window.open(waLink(settings.whatsappNumber, msg), "_blank");
      if (!win) setWaFallback(waLink(settings.whatsappNumber, msg));
    }, 900);
  };

  if (done) {
    return (
      <section className="hj-section hj-page-top hj-success">
        <div className="hj-success-icon"><Sparkles size={30} /></div>
        <h2>تم تجهيز طلبك ⚡</h2>
        <p>سننقلك الآن إلى WhatsApp لإكمال التسجيل.</p>
        {waFallback && (
          <Button variant="primary" size="lg" onClick={() => window.open(waFallback, "_blank")}>
            المتابعة عبر WhatsApp
          </Button>
        )}
        <button className="hj-link-btn" onClick={() => goto("home")}>رجوع للرئيسية</button>
      </section>
    );
  }

  return (
    <section className="hj-section hj-page-top hj-form-page">
      <div className="hj-section-head">
        <h2>سجّل ويانا الآن</h2>
        <p>ابدأ رحلتك مع هَجْمَة.</p>
      </div>

      <form className="hj-form" onSubmit={submit} noValidate>
        <Field label="الاسم الكامل" error={errors.name}>
          <input className="hj-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="مثال: أحمد علي" />
        </Field>
        <Field label="رقم الهاتف" error={errors.phone}>
          <input className="hj-input" inputMode="numeric" dir="ltr" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="07xxxxxxxxx" />
        </Field>
        <Field label="العمر" error={errors.age}>
          <input className="hj-input" type="number" dir="ltr" value={age} onChange={(e) => setAge(e.target.value)} placeholder="18" />
        </Field>
        <Field label="نوع البطولة" error={errors.type}>
          <div className="hj-seg">
            {tournaments.map((t) => (
              <button
                type="button"
                key={t.id}
                className={`hj-seg-opt ${type === t.type ? "hj-active" : ""}`}
                onClick={() => setType(t.type)}
              >
                {t.name.replace("هَجْمَة ", "")}
              </button>
            ))}
          </div>
        </Field>
        <Field label="اسم الفريق" optional>
          <input className="hj-input" value={teamName} onChange={(e) => setTeamName(e.target.value)} placeholder="إذا عندك فريق" />
        </Field>

        <Button variant="primary" size="lg" className="hj-submit">إرسال التسجيل</Button>
      </form>
    </section>
  );
}

/* ============================================================
   Team registration
   ============================================================ */

function emptyPlayer() {
  return { id: uid(), name: "", age: "", position: "" };
}

function RegisterTeam({ tournaments, settings, teams, confirmedCount, persistTeams, notify, goto, defaultType }) {
  const [teamName, setTeamName] = useState("");
  const [type, setType] = useState(defaultType || "");
  const [captainName, setCaptainName] = useState("");
  const [captainPhone, setCaptainPhone] = useState("");
  const [players, setPlayers] = useState([]);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [waFallback, setWaFallback] = useState(null);

  const tournament = tournaments.find((t) => t.type === type);
  const requiredPlayers = tournament ? tournament.playersPerTeam : 0;

  useEffect(() => {
    if (!requiredPlayers) {
      setPlayers([]);
      return;
    }
    setPlayers((prev) => {
      const next = prev.slice(0, requiredPlayers);
      while (next.length < requiredPlayers) next.push(emptyPlayer());
      return next;
    });
  }, [requiredPlayers]);

  const updatePlayer = (id, field, value) => {
    setPlayers((prev) => prev.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  const validate = () => {
    const e = {};
    if (!teamName.trim()) e.teamName = "هذا الحقل مطلوب";
    if (!type) e.type = "اختر نوع البطولة";
    if (!captainName.trim()) e.captainName = "هذا الحقل مطلوب";
    if (!/^0?7\d{9}$/.test(captainPhone.replace(/\s/g, ""))) e.captainPhone = "رقم هاتف غير صالح";
    const playerErrors = players.map((p) => {
      const pe = {};
      if (!p.name.trim()) pe.name = "مطلوب";
      const a = Number(p.age);
      if (!p.age || a < 5 || a > 60) pe.age = "غير صحيح";
      return pe;
    });
    if (playerErrors.some((pe) => Object.keys(pe).length)) e.players = playerErrors;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (evt) => {
    evt.preventDefault();
    if (!tournament) return;
    const count = confirmedCount(tournament.id);
    if (count >= tournament.maxTeams || tournament.status !== "OPEN") {
      setBlocked(true);
      return;
    }
    if (!validate()) return;

    const team = {
      id: uid(),
      tournamentId: tournament.id,
      type,
      name: teamName,
      captainName,
      captainPhone,
      players: players.map((p) => ({ name: p.name, age: Number(p.age), position: p.position })),
      status: "PENDING",
      createdAt: Date.now(),
    };
    await persistTeams([...teams, team]);
    setDone(true);

    const playersList = players.map((p, i) => `${i + 1}. ${p.name} (${p.age})`).join("\n");
    const msg = `السلام عليكم، أريد تسجيل فريقي في بطولة هَجْمَة ⚽\n\nاسم الفريق: ${teamName}\nاسم الكابتن: ${captainName}\nرقم الكابتن: ${captainPhone}\nالبطولة: ${tournament.name}\n\nاللاعبون:\n${playersList}`;
    setTimeout(() => {
      const win = window.open(waLink(settings.whatsappNumber, msg), "_blank");
      if (!win) setWaFallback(waLink(settings.whatsappNumber, msg));
    }, 900);
  };

  if (blocked) {
    return (
      <section className="hj-section hj-page-top hj-success">
        <div className="hj-success-icon hj-error-icon"><AlertTriangle size={28} /></div>
        <h2>عذراً، اكتمل التسجيل</h2>
        <p>اكتمل عدد الفرق في هذه البطولة، تابعنا لبطولات هَجْمَة القادمة.</p>
        <button className="hj-link-btn" onClick={() => goto("tournaments")}>رجوع للبطولات</button>
      </section>
    );
  }

  if (done) {
    return (
      <section className="hj-section hj-page-top hj-success">
        <div className="hj-success-icon"><CheckCircle2 size={30} /></div>
        <h2>تم استلام تسجيل فريقك</h2>
        <p>فريقكم الآن قيد المراجعة، وراح نأكد التسجيل عبر WhatsApp قريباً.</p>
        {waFallback && (
          <Button variant="primary" size="lg" onClick={() => window.open(waFallback, "_blank")}>
            المتابعة عبر WhatsApp
          </Button>
        )}
        <button className="hj-link-btn" onClick={() => goto("home")}>رجوع للرئيسية</button>
      </section>
    );
  }

  return (
    <section className="hj-section hj-page-top hj-form-page">
      <div className="hj-section-head">
        <h2>سجّل فريقك ويانا</h2>
        <p>احجز مكان فريقك في دوري هَجْمَة.</p>
      </div>

      <form className="hj-form" onSubmit={submit} noValidate>
        <h3 className="hj-form-sub">معلومات الفريق</h3>
        <Field label="اسم الفريق" error={errors.teamName}>
          <input className="hj-input" value={teamName} onChange={(e) => setTeamName(e.target.value)} placeholder="مثال: نجوم الكرادة" />
        </Field>
        <Field label="نوع البطولة" error={errors.type}>
          <div className="hj-seg">
            {tournaments.map((t) => (
              <button
                type="button"
                key={t.id}
                className={`hj-seg-opt ${type === t.type ? "hj-active" : ""}`}
                onClick={() => setType(t.type)}
              >
                {t.name.replace("هَجْمَة ", "")}
              </button>
            ))}
          </div>
        </Field>
        <Field label="اسم الكابتن" error={errors.captainName}>
          <input className="hj-input" value={captainName} onChange={(e) => setCaptainName(e.target.value)} />
        </Field>
        <Field label="رقم هاتف الكابتن" error={errors.captainPhone}>
          <input className="hj-input" inputMode="numeric" dir="ltr" value={captainPhone} onChange={(e) => setCaptainPhone(e.target.value)} placeholder="07xxxxxxxxx" />
        </Field>

        {requiredPlayers > 0 && (
          <>
            <h3 className="hj-form-sub">اللاعبون الأساسيون ({requiredPlayers})</h3>
            <div className="hj-players">
              {players.map((p, i) => (
                <div className="hj-player-row" key={p.id}>
                  <span className="hj-player-num">{i + 1}</span>
                  <div className="hj-player-fields">
                    <Field label="الاسم" error={errors.players?.[i]?.name}>
                      <input className="hj-input" value={p.name} onChange={(e) => updatePlayer(p.id, "name", e.target.value)} />
                    </Field>
                    <Field label="العمر" error={errors.players?.[i]?.age}>
                      <input className="hj-input" type="number" dir="ltr" value={p.age} onChange={(e) => updatePlayer(p.id, "age", e.target.value)} />
                    </Field>
                    <Field label="المركز" optional>
                      <select className="hj-input" value={p.position} onChange={(e) => updatePlayer(p.id, "position", e.target.value)}>
                        <option value="">اختياري</option>
                        {POSITIONS.map((pos) => (
                          <option key={pos} value={pos}>{pos}</option>
                        ))}
                      </select>
                    </Field>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        <Button variant="primary" size="lg" className="hj-submit">إرسال التسجيل</Button>
      </form>
    </section>
  );
}

/* ============================================================
   Matches / Results / Standings / Media (public, empty by design)
   ============================================================ */

function TeamName({ id, teams }) {
  const t = teams.find((x) => x.id === id);
  return t ? t.name : "—";
}

function MatchesPage({ tournaments, teams, matches }) {
  const withMatches = tournaments.filter((t) => matches.some((m) => m.tournamentId === t.id));
  if (withMatches.length === 0) {
    return (
      <section className="hj-section hj-page-top">
        <div className="hj-section-head"><h2>المباريات</h2></div>
        <EmptyState icon={Calendar} title="لحد الآن ماكو مباريات" subtitle="المباريات راح تظهر هنا بعد اكتمال الفرق." />
      </section>
    );
  }
  return (
    <section className="hj-section hj-page-top">
      <div className="hj-section-head"><h2>المباريات</h2></div>
      {withMatches.map((t) => {
        const ms = matches.filter((m) => m.tournamentId === t.id).sort((a, b) => a.round - b.round);
        return (
          <div className="hj-match-block" key={t.id}>
            <h3 className="hj-match-block-title">{t.name}</h3>
            <div className="hj-match-list">
              {ms.map((m) => (
                <div className="hj-match-row" key={m.id}>
                  <span className="hj-match-round">جولة {m.round}</span>
                  <div className="hj-match-teams">
                    <span><TeamName id={m.home} teams={teams} /></span>
                    {m.status === "PLAYED" ? (
                      <span className="hj-match-score">{m.homeScore} - {m.awayScore}</span>
                    ) : (
                      <span className="hj-match-vs">vs</span>
                    )}
                    <span><TeamName id={m.away} teams={teams} /></span>
                  </div>
                  <Badge tone={m.status === "PLAYED" ? "open" : "default"}>
                    {m.status === "PLAYED" ? "انتهت" : "لم تُلعب بعد"}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}

function ResultsPage({ tournaments, teams, matches }) {
  const [tab, setTab] = useState("results");
  const played = matches.filter((m) => m.status === "PLAYED").sort((a, b) => b.createdAt - a.createdAt);
  const tournamentsWithStandings = tournaments.filter((t) =>
    teams.some((tm) => tm.tournamentId === t.id && tm.status === "CONFIRMED")
  );
  const [standingsTournament, setStandingsTournament] = useState(null);
  const activeTournament = standingsTournament || tournamentsWithStandings[0]?.id || null;

  return (
    <section className="hj-section hj-page-top">
      <div className="hj-section-head"><h2>النتائج</h2></div>
      <div className="hj-seg hj-seg-wide">
        <button className={`hj-seg-opt ${tab === "results" ? "hj-active" : ""}`} onClick={() => setTab("results")}>النتائج</button>
        <button className={`hj-seg-opt ${tab === "standings" ? "hj-active" : ""}`} onClick={() => setTab("standings")}>جدول الترتيب</button>
      </div>

      {tab === "results" ? (
        played.length === 0 ? (
          <EmptyState icon={ListChecks} title="لحد الآن ماكو نتائج" subtitle="النتائج بعد كل مباراة راح تنعرض هنا." />
        ) : (
          <div className="hj-match-list">
            {played.map((m) => {
              const t = tournaments.find((x) => x.id === m.tournamentId);
              return (
                <div className="hj-match-row" key={m.id}>
                  <span className="hj-match-round">{t?.name}</span>
                  <div className="hj-match-teams">
                    <span><TeamName id={m.home} teams={teams} /></span>
                    <span className="hj-match-score">{m.homeScore} - {m.awayScore}</span>
                    <span><TeamName id={m.away} teams={teams} /></span>
                  </div>
                </div>
              );
            })}
          </div>
        )
      ) : tournamentsWithStandings.length === 0 ? (
        <EmptyState icon={Trophy} title="الجدول لسه ما بدأ" subtitle="جدول الترتيب راح يتحدث تلقائياً بعد أول مباراة." />
      ) : (
        <>
          {tournamentsWithStandings.length > 1 && (
            <div className="hj-chips">
              {tournamentsWithStandings.map((t) => (
                <button key={t.id} className={`hj-chip ${activeTournament === t.id ? "hj-active" : ""}`} onClick={() => setStandingsTournament(t.id)}>
                  {t.name}
                </button>
              ))}
            </div>
          )}
          <StandingsTable teams={teams} matches={matches} tournamentId={activeTournament} />
        </>
      )}
    </section>
  );
}

function StandingsTable({ teams, matches, tournamentId }) {
  const rows = computeStandings(teams, matches, tournamentId);
  if (rows.length === 0) {
    return <EmptyState icon={Trophy} title="الجدول لسه ما بدأ" subtitle="جدول الترتيب راح يتحدث تلقائياً بعد أول مباراة." />;
  }
  return (
    <div className="hj-standings">
      <table className="hj-standings-table">
        <thead>
          <tr>
            <th>الفريق</th><th>لعب</th><th>فوز</th><th>تعادل</th><th>خسارة</th><th>له</th><th>عليه</th><th>الفرق</th><th>نقاط</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.teamId} className={i < 3 ? "hj-standings-top" : ""}>
              <td className="hj-standings-name">{i + 1}. {r.name}</td>
              <td>{r.played}</td><td>{r.won}</td><td>{r.draw}</td><td>{r.lost}</td>
              <td>{r.gf}</td><td>{r.ga}</td><td>{r.gd}</td><td className="hj-standings-pts">{r.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MediaPage({ media }) {
  const [active, setActive] = useState(MEDIA_CATEGORIES[0]);
  const items = media.filter((m) => m.category === active);
  return (
    <section className="hj-section hj-page-top">
      <div className="hj-section-head">
        <h2>HAJMA Media</h2>
      </div>
      <div className="hj-chips">
        {MEDIA_CATEGORIES.map((c) => (
          <button key={c} className={`hj-chip ${active === c ? "hj-active" : ""}`} onClick={() => setActive(c)}>
            {c}
          </button>
        ))}
      </div>
      {items.length === 0 ? (
        <EmptyState icon={ImageIcon} title="لسه ماكو محتوى" subtitle="أهداف ولقطات وصور المباريات راح تظهر هنا أول ما تنطلق البطولة." />
      ) : (
        <div className="hj-media-grid">
          {items.map((m) => (
            <a key={m.id} className="hj-media-card" href={m.url} target="_blank" rel="noopener noreferrer">
              {m.type === "image" ? (
                <img src={m.url} alt={m.title} className="hj-media-img" />
              ) : (
                <div className="hj-media-link">
                  <ArrowUpRight size={20} />
                </div>
              )}
              <span className="hj-media-title">{m.title}</span>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}

/* ============================================================
   Footer
   ============================================================ */

function InstagramIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Footer({ goto }) {
  const tapCount = useRef(0);
  const tapTimer = useRef(null);

  const onSecretTap = () => {
    tapCount.current += 1;
    clearTimeout(tapTimer.current);
    if (tapCount.current >= 6) {
      tapCount.current = 0;
      goto("adminLogin");
      return;
    }
    tapTimer.current = setTimeout(() => {
      tapCount.current = 0;
    }, 1400);
  };

  return (
    <footer className="hj-footer">
      <div className="hj-footer-top">
        <div className="hj-footer-brand">
          <span onClick={onSecretTap} role="presentation">
            <Logo size={36} />
          </span>
          <div>
            <p className="hj-brand-word">HAJMA</p>
            <p className="hj-footer-tag">الدوري يبدأ هنا.</p>
          </div>
        </div>
        <div className="hj-footer-social">
          <a href="https://www.instagram.com/hajmaiq/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon size={18} /></a>
          <a href="https://wa.me/ymg9" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><MessageCircle size={18} /></a>
        </div>
      </div>
      <div className="hj-footer-bottom">
        <div className="hj-footer-links">
          <a href="#" onClick={(e) => e.preventDefault()}>تواصل معنا</a>
          <a href="#" onClick={(e) => e.preventDefault()}>سياسة الخصوصية</a>
          <a href="#" onClick={(e) => e.preventDefault()}>الشروط والأحكام</a>
        </div>
        <p className="hj-copyright">© {new Date().getFullYear()} HAJMA. جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  );
}

/* ============================================================
   Admin
   ============================================================ */

function Admin(props) {
  const { authed, setAuthed, goto } = props;
  if (!authed) return <AdminGate setAuthed={setAuthed} goto={goto} />;
  return <AdminDashboard {...props} />;
}

function AdminGate({ setAuthed, goto }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const submitLogin = (e) => {
    e.preventDefault();
    setError("");
    const passwordHash = sha256Hex(password);
    const match = ADMIN_ACCOUNTS.find((a) => a.username === username.trim() && a.passwordHash === passwordHash);
    if (match) {
      setAuthed(true);
    } else {
      setError("بيانات الدخول غير صحيحة");
    }
  };

  return (
    <div className="hj-admin-login">
      <button className="hj-back hj-admin-back" onClick={() => goto("home")}>
        <ChevronRight size={16} /> رجوع للموقع
      </button>
      <div className="hj-admin-login-card">
        <div className="hj-admin-login-icon"><Lock size={22} /></div>
        <h2>دخول الإدارة</h2>
        <p>أدخل بيانات الدخول للمتابعة إلى لوحة تحكم هَجْمَة.</p>
        <form onSubmit={submitLogin}>
          <Field label="اسم المستخدم">
            <input className="hj-input" dir="ltr" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" />
          </Field>
          <div className="hj-pass-wrap">
            <input
              className="hj-input"
              type={show ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="كلمة المرور"
              dir="ltr"
              autoComplete="current-password"
            />
            <button type="button" className="hj-pass-toggle" onClick={() => setShow((s) => !s)}>
              {show ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {error && <span className="hj-field-error">{error}</span>}
          <Button variant="primary" size="lg" className="hj-submit">
            دخول
          </Button>
        </form>
      </div>
    </div>
  );
}

const ADMIN_TABS = [
  { key: "overview", label: "الرئيسية", icon: LayoutDashboard },
  { key: "tournaments", label: "البطولات", icon: Trophy },
  { key: "teams", label: "الفرق", icon: Users },
  { key: "players", label: "اللاعبين", icon: User },
  { key: "registrations", label: "التسجيلات", icon: ClipboardList },
  { key: "matches", label: "المباريات", icon: Calendar },
  { key: "results", label: "النتائج", icon: ListChecks },
  { key: "standings", label: "الترتيب", icon: BadgeCheck },
  { key: "statistics", label: "الإحصائيات", icon: LayoutDashboard },
  { key: "media", label: "Media", icon: ImageIcon },
  { key: "settings", label: "الإعدادات", icon: Settings },
];

function AdminDashboard({
  tournaments, teams, regs, matches, media, settings, confirmedCount,
  persistTeams, persistTournaments, persistRegs, persistSettings, persistMatches, persistMedia,
  notify, goto, setAuthed,
}) {
  const [tab, setTab] = useState("overview");

  const totalTeams = teams.length;
  const confirmedTeams = teams.filter((t) => t.status === "CONFIRMED").length;
  const pendingTeams = teams.filter((t) => t.status === "PENDING").length;
  const availableSpots = tournaments.reduce((sum, t) => sum + Math.max(t.maxTeams - confirmedCount(t.id), 0), 0);
  const totalPlayers = teams.reduce((sum, t) => sum + t.players.length, 0) + regs.length;
  const activeTournaments = tournaments.filter((t) => t.status === "OPEN").length;

  return (
    <div className="hj-admin">
      <aside className="hj-admin-side">
        <button className="hj-brand" onClick={() => goto("home")}>
          <Logo size={28} />
          <span className="hj-brand-word">HAJMA</span>
        </button>
        <nav className="hj-admin-nav">
          {ADMIN_TABS.map((t) => (
            <button key={t.key} className={`hj-admin-nav-item ${tab === t.key ? "hj-active" : ""}`} onClick={() => setTab(t.key)}>
              <t.icon size={17} />
              <span>{t.label}</span>
            </button>
          ))}
        </nav>
        <button className="hj-admin-logout" onClick={() => setAuthed(false)}>
          <LogOut size={16} /> خروج
        </button>
      </aside>

      <div className="hj-admin-content">
        <header className="hj-admin-topbar">
          <h2>{ADMIN_TABS.find((t) => t.key === tab)?.label}</h2>
          <div className="hj-admin-tabs-mobile">
            {ADMIN_TABS.map((t) => (
              <button key={t.key} className={`hj-chip ${tab === t.key ? "hj-active" : ""}`} onClick={() => setTab(t.key)}>
                {t.label}
              </button>
            ))}
          </div>
        </header>

        {tab === "overview" && (
          <div className="hj-admin-grid">
            <StatCard label="إجمالي الفرق" value={totalTeams} icon={Users} />
            <StatCard label="الفرق المؤكدة" value={confirmedTeams} icon={BadgeCheck} />
            <StatCard label="قيد المراجعة" value={pendingTeams} icon={Clock} />
            <StatCard label="الأماكن المتاحة" value={availableSpots} icon={ClipboardList} />
            <StatCard label="إجمالي اللاعبين" value={totalPlayers} icon={User} />
            <StatCard label="البطولات النشطة" value={activeTournaments} icon={Trophy} />
          </div>
        )}

        {tab === "tournaments" && (
          <AdminTournaments tournaments={tournaments} persistTournaments={persistTournaments} notify={notify} confirmedCount={confirmedCount} />
        )}

        {tab === "teams" && (
          <AdminTeams
            teams={teams}
            tournaments={tournaments}
            confirmedCount={confirmedCount}
            persistTeams={persistTeams}
            notify={notify}
          />
        )}

        {tab === "players" && <AdminPlayersDirectory teams={teams} tournaments={tournaments} />}

        {tab === "registrations" && <AdminRegistrations regs={regs} persistRegs={persistRegs} notify={notify} />}

        {tab === "matches" && (
          <AdminMatches
            tournaments={tournaments}
            teams={teams}
            matches={matches}
            confirmedCount={confirmedCount}
            persistMatches={persistMatches}
            notify={notify}
          />
        )}

        {tab === "results" && <AdminResults tournaments={tournaments} teams={teams} matches={matches} />}

        {tab === "standings" && <AdminStandings tournaments={tournaments} teams={teams} matches={matches} />}

        {tab === "statistics" && (
          <AdminStatistics tournaments={tournaments} teams={teams} regs={regs} matches={matches} confirmedCount={confirmedCount} />
        )}

        {tab === "media" && <AdminMedia media={media} persistMedia={persistMedia} notify={notify} />}

        {tab === "settings" && (
          <AdminSettings settings={settings} persistSettings={persistSettings} />
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, icon: Icon }) {
  return (
    <div className="hj-stat-card">
      <div className="hj-stat-card-icon"><Icon size={18} /></div>
      <span className="hj-stat-card-value">{value}</span>
      <span className="hj-stat-card-label">{label}</span>
    </div>
  );
}

function ConfirmInline({ onConfirm, onCancel, label }) {
  return (
    <div className="hj-confirm-inline">
      <span>{label}</span>
      <button className="hj-mini-btn hj-mini-danger" onClick={onConfirm}>تأكيد</button>
      <button className="hj-mini-btn" onClick={onCancel}>إلغاء</button>
    </div>
  );
}

function AdminTeams({ teams, tournaments, confirmedCount, persistTeams, notify }) {
  const [expanded, setExpanded] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [filter, setFilter] = useState("ALL");

  const setStatus = async (id, status) => {
    const team = teams.find((t) => t.id === id);
    const tournament = tournaments.find((t) => t.id === team.tournamentId);
    if (status === "CONFIRMED" && tournament && confirmedCount(tournament.id) >= tournament.maxTeams) {
      notify("اكتمل عدد الفرق، ما تكدر تأكد فريق جديد", "error");
      return;
    }
    const next = teams.map((t) => (t.id === id ? { ...t, status } : t));
    await persistTeams(next);
    notify(status === "CONFIRMED" ? "تم تأكيد الفريق" : "تم رفض الفريق");
  };

  const remove = async (id) => {
    await persistTeams(teams.filter((t) => t.id !== id));
    setConfirmDelete(null);
    notify("تم حذف الفريق");
  };

  const filtered = filter === "ALL" ? teams : teams.filter((t) => t.status === filter);

  if (teams.length === 0) {
    return <EmptyState icon={Users} title="لا توجد فرق حتى الآن" subtitle="كن من أوائل الفرق المشاركة في هَجْمَة." />;
  }

  return (
    <div>
      <div className="hj-chips">
        {[
          ["ALL", "الكل"],
          ["PENDING", "قيد المراجعة"],
          ["CONFIRMED", "مؤكدة"],
          ["REJECTED", "مرفوضة"],
        ].map(([k, l]) => (
          <button key={k} className={`hj-chip ${filter === k ? "hj-active" : ""}`} onClick={() => setFilter(k)}>{l}</button>
        ))}
      </div>

      <div className="hj-list">
        {filtered.map((team) => {
          const tournament = tournaments.find((t) => t.id === team.tournamentId);
          const isOpen = expanded === team.id;
          return (
            <div className="hj-row-card" key={team.id}>
              <div className="hj-row-main" onClick={() => setExpanded(isOpen ? null : team.id)}>
                <div>
                  <p className="hj-row-title">{team.name}</p>
                  <p className="hj-row-sub">{tournament?.name} · {team.players.length} لاعب</p>
                </div>
                <StatusPill status={team.status} />
              </div>

              {isOpen && (
                <div className="hj-row-detail">
                  <div className="hj-row-detail-grid">
                    <div><Phone size={14} /> {team.captainPhone}</div>
                    <div><User size={14} /> {team.captainName} (كابتن)</div>
                  </div>
                  <div className="hj-roster">
                    {team.players.map((p, i) => (
                      <span key={i} className="hj-roster-chip">{p.name} · {p.age}{p.position ? ` · ${p.position}` : ""}</span>
                    ))}
                  </div>
                  <div className="hj-row-actions">
                    {team.status === "PENDING" && (
                      <>
                        <button className="hj-mini-btn hj-mini-primary" onClick={() => setStatus(team.id, "CONFIRMED")}>
                          <CheckCircle2 size={14} /> تأكيد
                        </button>
                        <button className="hj-mini-btn" onClick={() => setStatus(team.id, "REJECTED")}>
                          <XCircle size={14} /> رفض
                        </button>
                      </>
                    )}
                    {team.status === "CONFIRMED" && (
                      <button className="hj-mini-btn" onClick={() => setStatus(team.id, "REJECTED")}>إلغاء التأكيد</button>
                    )}
                    {team.status === "REJECTED" && (
                      <button className="hj-mini-btn hj-mini-primary" onClick={() => setStatus(team.id, "PENDING")}>إعادة للمراجعة</button>
                    )}
                    {confirmDelete === team.id ? (
                      <ConfirmInline label="حذف الفريق؟" onConfirm={() => remove(team.id)} onCancel={() => setConfirmDelete(null)} />
                    ) : (
                      <button className="hj-mini-btn hj-mini-danger" onClick={() => setConfirmDelete(team.id)}>
                        <Trash2 size={14} /> حذف
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StatusPill({ status }) {
  const map = {
    PENDING: { label: "قيد المراجعة", tone: "pending" },
    CONFIRMED: { label: "مؤكد", tone: "open" },
    REJECTED: { label: "مرفوض", tone: "rejected" },
  };
  const s = map[status];
  return <Badge tone={s.tone}>{s.label}</Badge>;
}

function AdminRegistrations({ regs, persistRegs, notify }) {
  const [editing, setEditing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [draft, setDraft] = useState({});

  const startEdit = (r) => {
    setEditing(r.id);
    setDraft(r);
  };
  const saveEdit = async () => {
    const next = regs.map((r) => (r.id === editing ? draft : r));
    await persistRegs(next);
    setEditing(null);
    notify("تم حفظ التعديل");
  };
  const remove = async (id) => {
    await persistRegs(regs.filter((r) => r.id !== id));
    setConfirmDelete(null);
    notify("تم حذف التسجيل");
  };

  if (regs.length === 0) {
    return <EmptyState icon={User} title="ماكو تسجيلات لحد الآن" subtitle="تسجيلات (سجّل ويانا) راح تظهر هنا." />;
  }

  return (
    <div className="hj-list">
      {regs.map((r) => (
        <div className="hj-row-card" key={r.id}>
          {editing === r.id ? (
            <div className="hj-row-detail">
              <div className="hj-players">
                <Field label="الاسم"><input className="hj-input" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></Field>
                <Field label="رقم الهاتف"><input className="hj-input" dir="ltr" value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} /></Field>
                <Field label="العمر"><input className="hj-input" type="number" dir="ltr" value={draft.age} onChange={(e) => setDraft({ ...draft, age: e.target.value })} /></Field>
              </div>
              <div className="hj-row-actions">
                <button className="hj-mini-btn hj-mini-primary" onClick={saveEdit}>حفظ</button>
                <button className="hj-mini-btn" onClick={() => setEditing(null)}>إلغاء</button>
              </div>
            </div>
          ) : (
            <div className="hj-row-main">
              <div>
                <p className="hj-row-title">{r.name}</p>
                <p className="hj-row-sub">{r.phone} · {r.age} سنة · {r.type} {r.teamName ? `· ${r.teamName}` : ""}</p>
              </div>
              <div className="hj-row-actions">
                <button className="hj-mini-btn" onClick={() => startEdit(r)}><Pencil size={14} /></button>
                {confirmDelete === r.id ? (
                  <ConfirmInline label="حذف؟" onConfirm={() => remove(r.id)} onCancel={() => setConfirmDelete(null)} />
                ) : (
                  <button className="hj-mini-btn hj-mini-danger" onClick={() => setConfirmDelete(r.id)}><Trash2 size={14} /></button>
                )}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function AdminPlayersDirectory({ teams, tournaments }) {
  const [filterType, setFilterType] = useState("ALL");
  const [q, setQ] = useState("");

  const rows = [];
  teams
    .filter((t) => t.status !== "REJECTED")
    .forEach((t) => {
      const tour = tournaments.find((x) => x.id === t.tournamentId);
      t.players.forEach((p) => {
        rows.push({ ...p, teamName: t.name, teamStatus: t.status, type: t.type, tourName: tour?.name || t.type });
      });
    });

  const filtered = rows.filter((r) => {
    if (filterType !== "ALL" && r.type !== filterType) return false;
    if (q && !r.name.toLowerCase().includes(q.toLowerCase()) && !r.teamName.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  if (rows.length === 0) {
    return <EmptyState icon={User} title="ماكو لاعبين مسجلين ضمن فرق لحد الآن" subtitle="لاعبو الفرق المسجلة راح يظهرون هنا." />;
  }

  return (
    <div>
      <div className="hj-admin-filters">
        <input className="hj-input hj-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث بالاسم أو الفريق" />
        <div className="hj-chips hj-chips-inline">
          {[["ALL", "الكل"], ["5x5", "5×5"], ["7x7", "7×7"]].map(([k, l]) => (
            <button key={k} className={`hj-chip ${filterType === k ? "hj-active" : ""}`} onClick={() => setFilterType(k)}>{l}</button>
          ))}
        </div>
      </div>
      <div className="hj-list">
        {filtered.map((p, i) => (
          <div className="hj-row-card" key={i}>
            <div className="hj-row-main">
              <div>
                <p className="hj-row-title">{p.name}</p>
                <p className="hj-row-sub">{p.age} سنة {p.position ? `· ${p.position}` : ""} · {p.teamName} · {p.tourName}</p>
              </div>
              <StatusPill status={p.teamStatus} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminMatches({ tournaments, teams, matches, confirmedCount, persistMatches, notify }) {
  const [confirmRegen, setConfirmRegen] = useState(null);
  const [scores, setScores] = useState({});

  const generate = async (tournament) => {
    const confirmedTeams = teams.filter((t) => t.tournamentId === tournament.id && t.status === "CONFIRMED");
    if (confirmedTeams.length < 2) {
      notify("لازم فريقين مؤكدين على الأقل لتوليد الجدول", "error");
      return;
    }
    const pairs = generateRoundRobin(confirmedTeams.map((t) => t.id));
    const newMatches = pairs.map((p) => ({
      id: uid(),
      tournamentId: tournament.id,
      round: p.round,
      home: p.home,
      away: p.away,
      homeScore: null,
      awayScore: null,
      status: "SCHEDULED",
      createdAt: Date.now(),
    }));
    const others = matches.filter((m) => m.tournamentId !== tournament.id);
    await persistMatches([...others, ...newMatches]);
    setConfirmRegen(null);
    notify("تم توليد جدول المباريات");
  };

  const saveScore = async (matchId) => {
    const s = scores[matchId];
    if (!s || s.home === "" || s.away === "") {
      notify("أدخل النتيجة كاملة", "error");
      return;
    }
    const next = matches.map((m) =>
      m.id === matchId ? { ...m, homeScore: Number(s.home), awayScore: Number(s.away), status: "PLAYED" } : m
    );
    await persistMatches(next);
    notify("تم حفظ النتيجة");
  };

  return (
    <div>
      {tournaments.map((t) => {
        const tMatches = matches.filter((m) => m.tournamentId === t.id).sort((a, b) => a.round - b.round);
        const confirmed = confirmedCount(t.id);
        return (
          <div className="hj-admin-tournament-block" key={t.id}>
            <div className="hj-admin-tournament-head">
              <h3>{t.name}</h3>
              {tMatches.length === 0 ? (
                <button className="hj-mini-btn hj-mini-primary" onClick={() => generate(t)} disabled={confirmed < 2}>
                  توليد الجدول
                </button>
              ) : confirmRegen === t.id ? (
                <ConfirmInline label="حذف الجدول الحالي وتوليد جديد؟" onConfirm={() => generate(t)} onCancel={() => setConfirmRegen(null)} />
              ) : (
                <button className="hj-mini-btn" onClick={() => setConfirmRegen(t.id)}>إعادة التوليد</button>
              )}
            </div>
            {tMatches.length === 0 ? (
              <p className="hj-settings-hint">
                {confirmed < 2 ? "لازم فريقين مؤكدين على الأقل قبل توليد الجدول." : "الجدول جاهز للتوليد."}
              </p>
            ) : (
              <div className="hj-list">
                {tMatches.map((m) => (
                  <div className="hj-row-card" key={m.id}>
                    <div className="hj-row-detail">
                      <div className="hj-match-teams">
                        <span><TeamName id={m.home} teams={teams} /></span>
                        <span className="hj-match-vs">جولة {m.round}</span>
                        <span><TeamName id={m.away} teams={teams} /></span>
                      </div>
                      <div className="hj-score-entry">
                        <input
                          className="hj-input hj-score-input"
                          type="number"
                          dir="ltr"
                          placeholder={m.status === "PLAYED" ? String(m.homeScore) : "-"}
                          value={scores[m.id]?.home ?? ""}
                          onChange={(e) => setScores({ ...scores, [m.id]: { ...scores[m.id], home: e.target.value } })}
                        />
                        <span>—</span>
                        <input
                          className="hj-input hj-score-input"
                          type="number"
                          dir="ltr"
                          placeholder={m.status === "PLAYED" ? String(m.awayScore) : "-"}
                          value={scores[m.id]?.away ?? ""}
                          onChange={(e) => setScores({ ...scores, [m.id]: { ...scores[m.id], away: e.target.value } })}
                        />
                        <button className="hj-mini-btn hj-mini-primary" onClick={() => saveScore(m.id)}>حفظ النتيجة</button>
                        <Badge tone={m.status === "PLAYED" ? "open" : "default"}>{m.status === "PLAYED" ? "انتهت" : "لم تُلعب بعد"}</Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function AdminResults({ tournaments, teams, matches }) {
  return <ResultsPage tournaments={tournaments} teams={teams} matches={matches} />;
}

function AdminStandings({ tournaments, teams, matches }) {
  const withConfirmed = tournaments.filter((t) => teams.some((tm) => tm.tournamentId === t.id && tm.status === "CONFIRMED"));
  const [active, setActive] = useState(null);
  if (withConfirmed.length === 0) {
    return <EmptyState icon={Trophy} title="الجدول لسه ما بدأ" subtitle="جدول الترتيب راح يتحدث تلقائياً بعد أول مباراة." />;
  }
  const activeId = active || withConfirmed[0].id;
  return (
    <div>
      {withConfirmed.length > 1 && (
        <div className="hj-chips">
          {withConfirmed.map((t) => (
            <button key={t.id} className={`hj-chip ${activeId === t.id ? "hj-active" : ""}`} onClick={() => setActive(t.id)}>{t.name}</button>
          ))}
        </div>
      )}
      <StandingsTable teams={teams} matches={matches} tournamentId={activeId} />
    </div>
  );
}

function AdminStatistics({ tournaments, teams, regs, matches, confirmedCount }) {
  return (
    <div className="hj-list">
      {tournaments.map((t) => {
        const confirmed = confirmedCount(t.id);
        const played = matches.filter((m) => m.tournamentId === t.id && m.status === "PLAYED");
        const scheduled = matches.filter((m) => m.tournamentId === t.id).length;
        const goals = played.reduce((sum, m) => sum + m.homeScore + m.awayScore, 0);
        const avgGoals = played.length ? (goals / played.length).toFixed(1) : "0";
        const playersCount = teams.filter((tm) => tm.tournamentId === t.id && tm.status !== "REJECTED").reduce((s, tm) => s + tm.players.length, 0);
        return (
          <div className="hj-row-card" key={t.id}>
            <div className="hj-row-detail">
              <h3 className="hj-form-sub">{t.name}</h3>
              <div className="hj-admin-grid">
                <StatCard label="فرق مؤكدة" value={`${confirmed} / ${t.maxTeams}`} icon={Users} />
                <StatCard label="مباريات (لُعبت / الكل)" value={`${played.length} / ${scheduled}`} icon={Calendar} />
                <StatCard label="إجمالي الأهداف" value={goals} icon={BadgeCheck} />
                <StatCard label="معدل الأهداف بالمباراة" value={avgGoals} icon={ListChecks} />
                <StatCard label="عدد اللاعبين المسجلين" value={playersCount} icon={User} />
              </div>
            </div>
          </div>
        );
      })}
      <div className="hj-row-card">
        <div className="hj-row-detail">
          <h3 className="hj-form-sub">إجمالي عام</h3>
          <div className="hj-admin-grid">
            <StatCard label="طلبات سجّل ويانا" value={regs.length} icon={ClipboardList} />
            <StatCard label="إجمالي الفرق المسجلة" value={teams.length} icon={Users} />
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminMedia({ media, persistMedia, notify }) {
  const [adding, setAdding] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [form, setForm] = useState({ category: MEDIA_CATEGORIES[0], title: "", url: "", type: "image" });

  const add = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.url.trim()) {
      notify("رجاءً أكمل العنوان والرابط", "error");
      return;
    }
    const item = { id: uid(), ...form, createdAt: Date.now() };
    await persistMedia([item, ...media]);
    setForm({ category: MEDIA_CATEGORIES[0], title: "", url: "", type: "image" });
    setAdding(false);
    notify("تمت إضافة المحتوى");
  };

  const remove = async (id) => {
    await persistMedia(media.filter((m) => m.id !== id));
    setConfirmDelete(null);
    notify("تم الحذف");
  };

  return (
    <div>
      {media.length === 0 ? (
        <EmptyState icon={ImageIcon} title="لسه ماكو محتوى" subtitle="أضف أول محتوى لـ HAJMA Media من الأسفل." />
      ) : (
        <div className="hj-list">
          {media.map((m) => (
            <div className="hj-row-card" key={m.id}>
              <div className="hj-row-main">
                <div>
                  <p className="hj-row-title">{m.title}</p>
                  <p className="hj-row-sub">{m.category} · {m.type === "image" ? "صورة" : "رابط"}</p>
                </div>
                {confirmDelete === m.id ? (
                  <ConfirmInline label="حذف؟" onConfirm={() => remove(m.id)} onCancel={() => setConfirmDelete(null)} />
                ) : (
                  <button className="hj-mini-btn hj-mini-danger" onClick={() => setConfirmDelete(m.id)}><Trash2 size={14} /></button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {adding ? (
        <form className="hj-form hj-add-tournament" onSubmit={add}>
          <h3 className="hj-form-sub">محتوى جديد</h3>
          <Field label="التصنيف">
            <select className="hj-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {MEDIA_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="العنوان">
            <input className="hj-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </Field>
          <Field label="النوع">
            <div className="hj-seg">
              {[["image", "صورة"], ["link", "رابط فيديو"]].map(([k, l]) => (
                <button type="button" key={k} className={`hj-seg-opt ${form.type === k ? "hj-active" : ""}`} onClick={() => setForm({ ...form, type: k })}>{l}</button>
              ))}
            </div>
          </Field>
          <Field label="الرابط" optional={false}>
            <input className="hj-input" dir="ltr" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://..." />
          </Field>
          <div className="hj-row-actions">
            <button className="hj-mini-btn hj-mini-primary" type="submit">إضافة</button>
            <button className="hj-mini-btn" type="button" onClick={() => setAdding(false)}>إلغاء</button>
          </div>
        </form>
      ) : (
        <button className="hj-add-btn" onClick={() => setAdding(true)}>
          <Plus size={16} /> إضافة محتوى
        </button>
      )}
    </div>
  );
}

function AdminTournaments({ tournaments, persistTournaments, notify, confirmedCount }) {
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState({});
  const [adding, setAdding] = useState(false);
  const [newT, setNewT] = useState({ name: "", type: "5x5", playersPerTeam: 5, format: "دوري من دور واحد", pricePerPlayer: "", maxTeams: "" });

  const startEdit = (t) => { setEditing(t.id); setDraft(t); };
  const saveEdit = async () => {
    const next = tournaments.map((t) => (t.id === editing ? { ...draft, pricePerPlayer: Number(draft.pricePerPlayer), maxTeams: Number(draft.maxTeams) } : t));
    await persistTournaments(next);
    setEditing(null);
    notify("تم حفظ التغييرات");
  };
  const toggleStatus = async (t) => {
    const next = tournaments.map((x) => (x.id === t.id ? { ...x, status: x.status === "OPEN" ? "CLOSED" : "OPEN" } : x));
    await persistTournaments(next);
  };
  const addTournament = async (e) => {
    e.preventDefault();
    if (!newT.name.trim() || !newT.pricePerPlayer || !newT.maxTeams) {
      notify("رجاءً أكمل كل الحقول", "error");
      return;
    }
    const t = {
      id: uid(),
      name: newT.name,
      type: newT.type,
      playersPerTeam: Number(newT.playersPerTeam),
      format: newT.format,
      pricePerPlayer: Number(newT.pricePerPlayer),
      maxTeams: Number(newT.maxTeams),
      matchesTotal: Number(newT.maxTeams) * (Number(newT.maxTeams) - 1) / 2,
      status: "OPEN",
    };
    await persistTournaments([...tournaments, t]);
    setAdding(false);
    setNewT({ name: "", type: "5x5", playersPerTeam: 5, format: "دوري من دور واحد", pricePerPlayer: "", maxTeams: "" });
    notify("تمت إضافة البطولة");
  };

  return (
    <div>
      <div className="hj-list">
        {tournaments.map((t) => (
          <div className="hj-row-card" key={t.id}>
            {editing === t.id ? (
              <div className="hj-row-detail">
                <div className="hj-players">
                  <Field label="السعر لكل لاعب (د.ع)"><input className="hj-input" type="number" dir="ltr" value={draft.pricePerPlayer} onChange={(e) => setDraft({ ...draft, pricePerPlayer: e.target.value })} /></Field>
                  <Field label="أقصى عدد فرق"><input className="hj-input" type="number" dir="ltr" value={draft.maxTeams} onChange={(e) => setDraft({ ...draft, maxTeams: e.target.value })} /></Field>
                </div>
                <div className="hj-row-actions">
                  <button className="hj-mini-btn hj-mini-primary" onClick={saveEdit}>حفظ</button>
                  <button className="hj-mini-btn" onClick={() => setEditing(null)}>إلغاء</button>
                </div>
              </div>
            ) : (
              <div className="hj-row-main">
                <div>
                  <p className="hj-row-title">{t.name}</p>
                  <p className="hj-row-sub">{confirmedCount(t.id)} / {t.maxTeams} فرق · {formatPrice(t.pricePerPlayer)} د.ع</p>
                </div>
                <div className="hj-row-actions">
                  <button className={`hj-mini-btn ${t.status === "OPEN" ? "hj-mini-primary" : ""}`} onClick={() => toggleStatus(t)}>
                    {t.status === "OPEN" ? "مفتوح" : "مغلق"}
                  </button>
                  <button className="hj-mini-btn" onClick={() => startEdit(t)}><Pencil size={14} /></button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {adding ? (
        <form className="hj-form hj-add-tournament" onSubmit={addTournament}>
          <h3 className="hj-form-sub">بطولة جديدة</h3>
          <Field label="اسم البطولة"><input className="hj-input" value={newT.name} onChange={(e) => setNewT({ ...newT, name: e.target.value })} /></Field>
          <Field label="نوع البطولة">
            <div className="hj-seg">
              {["5x5", "7x7"].map((ty) => (
                <button
                  type="button"
                  key={ty}
                  className={`hj-seg-opt ${newT.type === ty ? "hj-active" : ""}`}
                  onClick={() => setNewT({ ...newT, type: ty, playersPerTeam: ty === "5x5" ? 5 : 7 })}
                >
                  {ty.replace("x", "×")}
                </button>
              ))}
            </div>
          </Field>
          <div className="hj-players">
            <Field label="عدد اللاعبين بالفريق"><input className="hj-input" type="number" dir="ltr" value={newT.playersPerTeam} onChange={(e) => setNewT({ ...newT, playersPerTeam: e.target.value })} /></Field>
            <Field label="السعر لكل لاعب"><input className="hj-input" type="number" dir="ltr" value={newT.pricePerPlayer} onChange={(e) => setNewT({ ...newT, pricePerPlayer: e.target.value })} /></Field>
            <Field label="أقصى عدد فرق"><input className="hj-input" type="number" dir="ltr" value={newT.maxTeams} onChange={(e) => setNewT({ ...newT, maxTeams: e.target.value })} /></Field>
          </div>
          <div className="hj-row-actions">
            <button className="hj-mini-btn hj-mini-primary" type="submit">إضافة</button>
            <button className="hj-mini-btn" type="button" onClick={() => setAdding(false)}>إلغاء</button>
          </div>
        </form>
      ) : (
        <button className="hj-add-btn" onClick={() => setAdding(true)}>
          <Plus size={16} /> إضافة بطولة
        </button>
      )}
    </div>
  );
}

function AdminSettings({ settings, persistSettings }) {
  const [number, setNumber] = useState(settings.whatsappNumber);
  const save = (e) => {
    e.preventDefault();
    persistSettings({ ...settings, whatsappNumber: number });
  };

  return (
    <form className="hj-form" onSubmit={save}>
      <h3 className="hj-form-sub">WhatsApp</h3>
      <Field label="رقم WhatsApp الرسمي لهَجْمَة">
        <input className="hj-input" dir="ltr" value={number} onChange={(e) => setNumber(e.target.value)} placeholder="07xxxxxxxxx" />
      </Field>
      <p className="hj-settings-hint">أدخل الرقم بصيغته المحلية (07xxxxxxxxx) — هذا الرقم يستقبل كل طلبات التسجيل تلقائياً عبر WhatsApp.</p>
      <Button variant="primary" size="lg" className="hj-submit">حفظ الإعدادات</Button>
    </form>
  );
}

/* ============================================================
   Styles
   ============================================================ */

function Style() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');

      .hj-root {
        --bg: #050709;
        --bg2: #0B1014;
        --cyan: #22D9E6;
        --cyan2: #7CECF2;
        --text: #F5F7F8;
        --text2: #8D989F;
        --border: rgba(255,255,255,0.08);
        --amber: #F5A623;
        --red: #E5484D;
        --font-ar: 'IBM Plex Sans Arabic', system-ui, sans-serif;
        --font-lt: 'Space Grotesk', sans-serif;

        background: var(--bg);
        color: var(--text);
        font-family: var(--font-ar);
        min-height: 100vh;
        max-width: 100vw;
        overflow-x: hidden;
        direction: rtl;
        line-height: 1.55;
        -webkit-font-smoothing: antialiased;
      }
      .hj-root * { box-sizing: border-box; }
      .hj-loading { display:flex; align-items:center; justify-content:center; height:100vh; color:var(--cyan); }
      .hj-spin { animation: hj-spin 1s linear infinite; }
      @keyframes hj-spin { to { transform: rotate(360deg); } }

      .hj-main { min-height: 60vh; padding-bottom: 88px; }
      @media (min-width: 861px) { .hj-main { padding-bottom: 0; } }

      /* ---------- Nav ---------- */
      .hj-nav { position: sticky; top:0; z-index:40; background: rgba(5,7,9,0.82); backdrop-filter: blur(14px); border-bottom: 1px solid var(--border); }
      .hj-nav-inner { max-width: 1180px; margin:0 auto; display:flex; align-items:center; justify-content:space-between; padding: 14px 20px; gap:16px; }
      .hj-brand { display:flex; align-items:center; gap:10px; background:none; border:none; cursor:pointer; padding:0; }
      .hj-brand-word { font-family: var(--font-lt); font-weight:700; font-size:18px; letter-spacing: 0.5px; color: var(--text); }
      .hj-logo { display:block; object-fit: contain; flex-shrink:0; border-radius: 50%; }
      .hj-nav-links { display:none; gap:6px; }
      .hj-nav-link { background:none; border:none; color:var(--text2); font-family:var(--font-ar); font-size:14.5px; padding:8px 12px; border-radius:999px; cursor:pointer; transition: color .2s, background .2s; }
      .hj-nav-link:hover { color: var(--text); }
      .hj-nav-link.hj-active { color: var(--bg); background: var(--cyan); font-weight:600; }
      .hj-nav-ctas { display:none; align-items:center; gap:10px; }
      .hj-menu-btn { display:flex; background:none; border:1px solid var(--border); color:var(--text); border-radius:10px; padding:8px; cursor:pointer; }
      @media (min-width: 1020px) {
        .hj-nav-links { display:flex; }
        .hj-nav-ctas { display:flex; }
        .hj-menu-btn { display:none; }
      }

      .hj-sheet-backdrop { position:fixed; inset:0; background:#05070A; opacity:0; pointer-events:none; transition:opacity .25s ease; z-index:200; backdrop-filter:none; -webkit-backdrop-filter:none; }
      .hj-sheet-backdrop.hj-open { opacity:1; pointer-events:auto; }
      .hj-sheet { position:fixed; top:0; bottom:0; left:0; width: min(84vw, 340px); background: linear-gradient(180deg, #0B1014 0%, #05080A 100%); background-color:#0B1014; opacity:1; backdrop-filter:none; -webkit-backdrop-filter:none; isolation:isolate; border-right:1px solid var(--border); z-index:210; transform: translateX(-100%); transition: transform .32s cubic-bezier(.22,1,.36,1); display:flex; flex-direction:column; padding:20px; box-shadow: 10px 0 40px rgba(0,0,0,0.5); }
      .hj-sheet.hj-open { transform: translateX(0); }
      .hj-sheet-head { display:flex; align-items:center; justify-content:space-between; margin-bottom:28px; }
      .hj-sheet-head button { background:none; border:none; color:var(--text); cursor:pointer; }
      .hj-sheet-links { display:flex; flex-direction:column; gap:4px; flex:1; }
      .hj-sheet-link { text-align:right; background:none; border:none; color:var(--text2); font-family:var(--font-ar); font-size:16px; padding:12px 10px; border-radius:10px; cursor:pointer; }
      .hj-sheet-link.hj-active { color:var(--cyan); background:rgba(34,217,230,0.08); }
      .hj-sheet-ctas { display:flex; flex-direction:column; gap:10px; margin-top:20px; }

      /* ---------- Buttons ---------- */
      .hj-btn { display:inline-flex; align-items:center; justify-content:center; gap:8px; font-family:var(--font-ar); font-weight:600; border-radius:999px; cursor:pointer; border:1px solid transparent; transition: transform .15s ease, box-shadow .2s ease, background .2s ease, border-color .2s ease; white-space:nowrap; }
      .hj-btn:active { transform: scale(0.97); }
      .hj-btn:disabled { opacity:0.4; cursor:not-allowed; }
      .hj-btn-sm { font-size:13.5px; padding:8px 16px; }
      .hj-btn-md { font-size:14.5px; padding:11px 20px; }
      .hj-btn-lg { font-size:16px; padding:15px 26px; width:100%; }
      .hj-btn-primary { background: var(--cyan); color: #04151a; }
      .hj-btn-primary:hover:not(:disabled) { box-shadow: 0 0 0 4px rgba(34,217,230,0.15); }
      .hj-btn-secondary { background: transparent; border-color: rgba(255,255,255,0.16); color: var(--text); }
      .hj-btn-secondary:hover:not(:disabled) { border-color: var(--cyan); color: var(--cyan); }
      .hj-btn-outline { background: transparent; border-color: rgba(34,217,230,0.35); color: var(--cyan); width:100%; }
      .hj-btn-outline:hover:not(:disabled) { background: rgba(34,217,230,0.08); }
      .hj-btn-ghost { background: none; color: var(--text2); }
      .hj-btn-ghost:hover { color: var(--text); }

      /* ---------- Hero ---------- */
      .hj-hero { position:relative; padding: 64px 20px 56px; text-align:center; overflow:hidden; }
      .hj-hero-glow { position:absolute; top:-160px; left:50%; transform:translateX(-50%); width:520px; height:520px; background: radial-gradient(circle, rgba(34,217,230,0.16), transparent 68%); filter: blur(10px); animation: hj-pulse 6s ease-in-out infinite; }
      @keyframes hj-pulse { 0%,100% { opacity:0.7; } 50% { opacity:1; } }
      .hj-hero-inner { position:relative; max-width:560px; margin:0 auto; }
      .hj-hero-logo { display:flex; justify-content:center; margin-bottom: 20px; }
      .hj-hero-title { font-family: var(--font-ar); font-weight:700; font-size: clamp(2.6rem, 11vw, 4.2rem); margin:0 0 6px; letter-spacing: 1px; }
      .hj-hero-tagline { color: var(--cyan); font-size: clamp(1.05rem, 3vw, 1.3rem); font-weight:600; margin:0 0 14px; }
      .hj-hero-desc { color: var(--text2); font-size:15px; margin:0 0 30px; }
      .hj-hero-ctas { display:flex; flex-direction:column; gap:12px; max-width:340px; margin:0 auto; }
      @media (min-width:480px) { .hj-hero-ctas { flex-direction:row; max-width:none; } .hj-hero-ctas .hj-btn { width:auto; } }
      .hj-hero-meta { margin-top:22px; color:var(--text2); font-size:13px; }

      /* ---------- Sections ---------- */
      .hj-section { max-width:1180px; margin:0 auto; padding: 56px 20px; }
      .hj-page-top { padding-top: 36px; }
      .hj-section-head { margin-bottom: 26px; text-align:center; }
      .hj-section-head h2 { font-size: clamp(1.5rem, 4vw, 2rem); margin:0 0 8px; font-weight:700; }
      .hj-section-head p { color: var(--text2); font-size:14.5px; margin:0; }

      .hj-reveal { opacity:0; transform: translateY(16px); transition: opacity .6s cubic-bezier(.22,1,.36,1), transform .6s cubic-bezier(.22,1,.36,1); }
      .hj-reveal.hj-visible { opacity:1; transform: translateY(0); }

      /* ---------- Tournament cards ---------- */
      .hj-tour-grid { display:grid; grid-template-columns: 1fr; gap:18px; }
      @media (min-width:720px) { .hj-tour-grid { grid-template-columns: 1fr 1fr; } }
      .hj-tcard { background: linear-gradient(160deg, var(--bg2), rgba(11,16,20,0.4)); border:1px solid var(--border); border-radius:20px; padding:22px; display:flex; flex-direction:column; gap:16px; transition: border-color .25s ease, transform .25s ease; }
      .hj-tcard:hover { border-color: rgba(34,217,230,0.3); transform: translateY(-2px); }
      .hj-tcard-top { display:flex; align-items:flex-start; justify-content:space-between; }
      .hj-tcard-format { font-family:var(--font-lt); font-size:30px; font-weight:600; display:flex; align-items:baseline; gap:2px; }
      .hj-tcard-x { color: var(--cyan); font-weight:400; font-size:22px; margin: 0 2px; }
      .hj-tcard-body { display:flex; align-items:center; gap:20px; }
      .hj-tcard-stats { display:flex; flex-direction:column; gap:8px; flex:1; }
      .hj-stat { display:flex; align-items:baseline; justify-content:space-between; border-bottom:1px dashed var(--border); padding-bottom:6px; }
      .hj-stat:last-child { border-bottom:none; padding-bottom:0; }
      .hj-stat-value { font-family:var(--font-lt); font-weight:600; font-size:15px; font-variant-numeric: tabular-nums; }
      .hj-stat-label { color:var(--text2); font-size:12.5px; }
      .hj-tcard-format-text { color:var(--text2); font-size:13px; margin:0; }

      .hj-ring { position:relative; flex-shrink:0; }
      .hj-ring svg { display:block; }
      .hj-ring-track { stroke: rgba(255,255,255,0.08); }
      .hj-ring-label { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; flex-direction:column; font-family:var(--font-lt); }
      .hj-ring-value { font-size:22px; font-weight:700; font-variant-numeric: tabular-nums; }
      .hj-ring-sep { font-size:11px; color:var(--text2); }

      .hj-badge { display:inline-flex; align-items:center; padding:5px 12px; border-radius:999px; font-size:11.5px; font-weight:600; white-space:nowrap; }
      .hj-badge-open { background: rgba(34,217,230,0.12); color: var(--cyan); }
      .hj-badge-full { background: rgba(255,255,255,0.08); color: var(--text); }
      .hj-badge-closed { background: rgba(255,255,255,0.05); color: var(--text2); }
      .hj-badge-pending { background: rgba(245,166,35,0.12); color: var(--amber); }
      .hj-badge-rejected { background: rgba(229,72,77,0.12); color: var(--red); }
      .hj-badge-default { background: rgba(255,255,255,0.06); color: var(--text2); }

      /* ---------- Detail ---------- */
      .hj-detail { max-width: 640px; }
      .hj-back { display:inline-flex; align-items:center; gap:4px; background:none; border:none; color:var(--text2); font-family:var(--font-ar); font-size:14px; cursor:pointer; margin-bottom:20px; padding:0; }
      .hj-back:hover { color: var(--cyan); }
      .hj-detail-head { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; margin-bottom:28px; }
      .hj-detail-head h2 { margin:0 0 4px; font-size:1.5rem; }
      .hj-detail-head p { margin:0; color:var(--text2); font-size:13.5px; }
      .hj-detail-grid { display:flex; flex-wrap:wrap; align-items:center; gap:32px; background:var(--bg2); border:1px solid var(--border); border-radius:20px; padding:28px; margin-bottom:24px; }
      .hj-detail-ring { display:flex; flex-direction:column; align-items:center; gap:10px; }
      .hj-detail-ring-label { color:var(--text2); font-size:12.5px; }
      .hj-detail-facts { flex:1; min-width:200px; display:flex; flex-direction:column; gap:12px; }
      .hj-fact { display:flex; justify-content:space-between; font-size:14px; border-bottom:1px dashed var(--border); padding-bottom:10px; }
      .hj-fact:last-child { border:none; }
      .hj-fact span { color:var(--text2); }
      .hj-fact strong { font-family:var(--font-lt); font-variant-numeric: tabular-nums; }
      .hj-detail-ctas { display:flex; flex-direction:column; gap:12px; }
      @media (min-width:480px) { .hj-detail-ctas { flex-direction:row; } .hj-detail-ctas .hj-btn { width:auto; flex:1; } }
      .hj-detail-note { text-align:center; color:var(--text2); font-size:13px; margin-top:14px; }
      .hj-center-cta { display:flex; justify-content:center; margin-top:20px; }

      /* ---------- Forms ---------- */
      .hj-form-page { max-width:560px; }
      .hj-form { display:flex; flex-direction:column; gap:16px; }
      .hj-form-sub { font-size:14px; color:var(--cyan); margin: 8px 0 -4px; font-weight:600; }
      .hj-field { display:flex; flex-direction:column; gap:6px; }
      .hj-field-label { font-size:13.5px; color:var(--text2); }
      .hj-field-optional { color:var(--text2); font-weight:400; }
      .hj-field-error { color: var(--red); font-size:12px; }
      .hj-input { width:100%; background: var(--bg2); border:1px solid var(--border); color:var(--text); border-radius:12px; padding:13px 15px; font-family:var(--font-ar); font-size:14.5px; outline:none; transition: border-color .2s ease, box-shadow .2s ease; }
      .hj-input:focus { border-color: var(--cyan); box-shadow: 0 0 0 3px rgba(34,217,230,0.14); }
      select.hj-input { appearance:none; }
      .hj-submit { margin-top:8px; }

      .hj-seg { display:flex; flex-wrap:wrap; gap:8px; }
      .hj-seg-wide { max-width:360px; margin: 0 auto 24px; justify-content:center; }
      .hj-seg-opt { background: var(--bg2); border:1px solid var(--border); color:var(--text2); padding:10px 18px; border-radius:999px; font-family:var(--font-ar); font-size:14px; cursor:pointer; transition: all .2s ease; }
      .hj-seg-opt.hj-active { background: var(--cyan); border-color: var(--cyan); color:#04151a; font-weight:600; }

      .hj-players { display:flex; flex-direction:column; gap:14px; }
      .hj-player-row { display:flex; gap:12px; align-items:flex-start; background: var(--bg2); border:1px solid var(--border); border-radius:16px; padding:16px; }
      .hj-player-num { flex-shrink:0; width:26px; height:26px; border-radius:50%; background: rgba(34,217,230,0.12); color:var(--cyan); display:flex; align-items:center; justify-content:center; font-size:12.5px; font-family:var(--font-lt); font-weight:700; margin-top:4px; }
      .hj-player-fields { flex:1; display:flex; flex-direction:column; gap:12px; }
      @media (min-width:560px) { .hj-player-fields { display:grid; grid-template-columns: 1.4fr 0.8fr 1fr; gap:10px; } }

      /* ---------- Success / error screens ---------- */
      .hj-success { max-width:440px; text-align:center; display:flex; flex-direction:column; align-items:center; gap:6px; padding-top:64px; }
      .hj-success-icon { width:64px; height:64px; border-radius:50%; background:rgba(34,217,230,0.12); color:var(--cyan); display:flex; align-items:center; justify-content:center; margin-bottom:14px; }
      .hj-error-icon { background: rgba(229,72,77,0.12); color: var(--red); }
      .hj-success h2 { margin:0 0 8px; font-size:1.4rem; }
      .hj-success p { color:var(--text2); font-size:14.5px; margin:0 0 22px; }
      .hj-success .hj-btn { width:100%; margin-bottom:14px; }
      .hj-link-btn { background:none; border:none; color:var(--text2); font-family:var(--font-ar); font-size:13.5px; cursor:pointer; text-decoration:underline; }

      /* ---------- Empty states ---------- */
      .hj-empty { text-align:center; padding: 52px 20px; max-width:360px; margin:0 auto; }
      .hj-empty-icon { width:52px; height:52px; border-radius:50%; background:var(--bg2); border:1px solid var(--border); color:var(--cyan); display:flex; align-items:center; justify-content:center; margin:0 auto 16px; }
      .hj-empty-title { font-weight:600; font-size:15.5px; margin:0 0 6px; }
      .hj-empty-sub { color:var(--text2); font-size:13.5px; margin:0; }

      .hj-chips { display:flex; flex-wrap:wrap; gap:8px; justify-content:center; margin-bottom:28px; }
      .hj-chip { background: var(--bg2); border:1px solid var(--border); color:var(--text2); padding:8px 16px; border-radius:999px; font-family:var(--font-ar); font-size:13px; cursor:pointer; white-space:nowrap; }
      .hj-chip.hj-active { color: var(--bg); background: var(--cyan); font-weight:600; }

      /* ---------- Toast ---------- */
      .hj-toast { position:fixed; bottom: 96px; left:50%; transform:translateX(-50%); background: var(--bg2); border:1px solid var(--border); color:var(--text); padding:12px 18px; border-radius:999px; display:flex; align-items:center; gap:8px; font-size:13.5px; z-index:100; box-shadow: 0 10px 40px rgba(0,0,0,0.5); animation: hj-toast-in .3s ease; }
      @media (min-width:861px) { .hj-toast { bottom:28px; } }
      @keyframes hj-toast-in { from { opacity:0; transform: translate(-50%, 10px); } to { opacity:1; transform: translate(-50%,0); } }
      .hj-toast-error { border-color: rgba(229,72,77,0.4); color: var(--red); }
      .hj-toast-success { border-color: rgba(34,217,230,0.4); }

      /* ---------- Footer ---------- */
      .hj-footer { border-top:1px solid var(--border); padding: 40px 20px 100px; max-width:1180px; margin:0 auto; }
      @media (min-width:861px) { .hj-footer { padding-bottom:40px; } }
      .hj-footer-top { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:20px; margin-bottom:28px; }
      .hj-footer-brand { display:flex; align-items:center; gap:12px; }
      .hj-footer-tag { color:var(--text2); font-size:12.5px; margin:2px 0 0; }
      .hj-footer-social { display:flex; gap:12px; }
      .hj-footer-social a { width:36px; height:36px; border-radius:50%; border:1px solid var(--border); display:flex; align-items:center; justify-content:center; color:var(--text2); text-decoration:none; font-size:11px; font-family:var(--font-lt); transition: color .2s, border-color .2s; }
      .hj-footer-social a:hover { color: var(--cyan); border-color: var(--cyan); }
      .hj-footer-bottom { border-top:1px solid var(--border); padding-top:20px; display:flex; flex-direction:column; gap:14px; }
      .hj-footer-links { display:flex; flex-wrap:wrap; gap:18px; }
      .hj-footer-links a, .hj-admin-link { color:var(--text2); text-decoration:none; font-size:12.5px; background:none; border:none; font-family:var(--font-ar); cursor:pointer; padding:0; }
      .hj-footer-links a:hover, .hj-admin-link:hover { color: var(--cyan); }
      .hj-copyright { color:var(--text2); font-size:11.5px; margin:0; }

      /* ---------- Mobile tab bar ---------- */
      .hj-tabbar { position:fixed; bottom:0; left:0; right:0; background: rgba(11,16,20,0.92); backdrop-filter: blur(16px); border-top:1px solid var(--border); display:flex; z-index:40; padding: 6px 4px calc(6px + env(safe-area-inset-bottom)); }
      @media (min-width:861px) { .hj-tabbar { display:none; } }
      .hj-tab { flex:1; display:flex; flex-direction:column; align-items:center; gap:3px; background:none; border:none; color:var(--text2); font-family:var(--font-ar); font-size:10.5px; padding:6px 2px; cursor:pointer; }
      .hj-tab.hj-active { color: var(--cyan); }
      .hj-tab-primary { color: var(--bg); }
      .hj-tab-primary svg { background: var(--cyan); border-radius:50%; padding:8px; width:36px; height:36px; box-sizing:border-box; margin-bottom:1px; }
      .hj-tab-primary.hj-active svg, .hj-tab-primary svg { color:#04151a; }

      /* ---------- Admin ---------- */
      .hj-admin-login { min-height:100vh; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:24px; position:relative; }
      .hj-admin-back { position:absolute; top:24px; right:24px; margin:0; }
      .hj-admin-login-card { max-width:360px; width:100%; text-align:center; }
      .hj-admin-login-icon { width:52px; height:52px; border-radius:50%; background:rgba(34,217,230,0.1); color:var(--cyan); display:flex; align-items:center; justify-content:center; margin:0 auto 18px; }
      .hj-admin-login-card h2 { margin:0 0 8px; }
      .hj-admin-login-card p { color:var(--text2); font-size:13.5px; margin:0 0 24px; }
      .hj-admin-login-card form { display:flex; flex-direction:column; gap:14px; }
      .hj-pass-wrap { position:relative; }
      .hj-pass-wrap .hj-input { padding-left: 44px; }
      .hj-pass-toggle { position:absolute; top:50%; left:14px; transform:translateY(-50%); background:none; border:none; color:var(--text2); cursor:pointer; z-index:2; }

      .hj-admin { display:flex; min-height:100vh; max-width:100vw; overflow-x:hidden; }
      .hj-admin-side { width:220px; flex-shrink:0; border-left:1px solid var(--border); padding:20px 14px; display:none; flex-direction:column; gap:24px; position:sticky; top:0; height:100vh; }
      @media (min-width:861px) { .hj-admin-side { display:flex; } }
      .hj-admin-nav { display:flex; flex-direction:column; gap:2px; flex:1; }
      .hj-admin-nav-item { display:flex; align-items:center; gap:10px; background:none; border:none; color:var(--text2); font-family:var(--font-ar); font-size:14px; padding:11px 12px; border-radius:10px; cursor:pointer; text-align:right; }
      .hj-admin-nav-item.hj-active { background: rgba(34,217,230,0.1); color:var(--cyan); }
      .hj-admin-logout { display:flex; align-items:center; gap:8px; background:none; border:1px solid var(--border); color:var(--text2); font-family:var(--font-ar); font-size:13px; padding:10px; border-radius:10px; cursor:pointer; }

      .hj-admin-content { flex:1; min-width:0; padding: 24px 20px 100px; max-width: 940px; }
      .hj-admin-topbar { margin-bottom:22px; }
      .hj-admin-topbar h2 { margin:0 0 12px; font-size:1.3rem; display:none; }
      @media (min-width:861px) { .hj-admin-topbar h2 { display:block; } }
      .hj-admin-tabs-mobile { display:flex; gap:8px; overflow-x:auto; padding-bottom:4px; width:100%; max-width:100%; -webkit-overflow-scrolling:touch; }
      .hj-admin-tabs-mobile .hj-chip { flex-shrink:0; }
      @media (min-width:861px) { .hj-admin-tabs-mobile { display:none; } }

      .hj-admin-grid { display:grid; grid-template-columns: 1fr 1fr; gap:14px; }
      @media (min-width:600px) { .hj-admin-grid { grid-template-columns: repeat(3, 1fr); } }
      .hj-stat-card { background:var(--bg2); border:1px solid var(--border); border-radius:16px; padding:18px; display:flex; flex-direction:column; gap:8px; }
      .hj-stat-card-icon { width:32px; height:32px; border-radius:9px; background:rgba(34,217,230,0.1); color:var(--cyan); display:flex; align-items:center; justify-content:center; }
      .hj-stat-card-value { font-family:var(--font-lt); font-size:26px; font-weight:700; font-variant-numeric: tabular-nums; }
      .hj-stat-card-label { color:var(--text2); font-size:12.5px; }

      .hj-list { display:flex; flex-direction:column; gap:10px; }
      .hj-row-card { background:var(--bg2); border:1px solid var(--border); border-radius:16px; overflow:hidden; }
      .hj-row-main { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:15px 16px; cursor:pointer; }
      .hj-row-title { margin:0; font-weight:600; font-size:14.5px; }
      .hj-row-sub { margin:2px 0 0; color:var(--text2); font-size:12.5px; }
      .hj-row-detail { border-top:1px solid var(--border); padding:16px; display:flex; flex-direction:column; gap:14px; }
      .hj-row-detail-grid { display:flex; flex-wrap:wrap; gap:16px; font-size:13.5px; color:var(--text2); }
      .hj-row-detail-grid div { display:flex; align-items:center; gap:6px; }
      .hj-roster { display:flex; flex-wrap:wrap; gap:8px; }
      .hj-roster-chip { background:rgba(255,255,255,0.05); border:1px solid var(--border); padding:6px 12px; border-radius:999px; font-size:12px; color:var(--text2); }
      .hj-row-actions { display:flex; flex-wrap:wrap; gap:8px; align-items:center; }
      .hj-mini-btn { display:inline-flex; align-items:center; gap:5px; background:rgba(255,255,255,0.05); border:1px solid var(--border); color:var(--text); font-family:var(--font-ar); font-size:12.5px; padding:8px 13px; border-radius:999px; cursor:pointer; }
      .hj-mini-primary { background:rgba(34,217,230,0.14); border-color:rgba(34,217,230,0.3); color:var(--cyan); }
      .hj-mini-danger { background:rgba(229,72,77,0.1); border-color:rgba(229,72,77,0.25); color:var(--red); }
      .hj-confirm-inline { display:flex; align-items:center; gap:8px; font-size:12.5px; color:var(--text2); }

      .hj-add-btn { display:flex; align-items:center; gap:8px; justify-content:center; width:100%; background:none; border:1px dashed rgba(255,255,255,0.16); color:var(--text2); font-family:var(--font-ar); font-size:14px; padding:14px; border-radius:14px; cursor:pointer; margin-top:14px; }
      .hj-add-btn:hover { color:var(--cyan); border-color:var(--cyan); }
      .hj-add-tournament { margin-top:16px; background:var(--bg2); border:1px solid var(--border); border-radius:16px; padding:18px; }
      .hj-settings-hint { color:var(--text2); font-size:12.5px; margin:-8px 0 4px; }

      /* ---------- Matches / Results / Standings ---------- */
      .hj-match-block { margin-bottom:32px; }
      .hj-match-block-title { font-size:16px; margin:0 0 12px; color:var(--cyan); }
      .hj-match-list { display:flex; flex-direction:column; gap:8px; }
      .hj-match-row { display:flex; align-items:center; justify-content:space-between; gap:12px; background:var(--bg2); border:1px solid var(--border); border-radius:14px; padding:13px 16px; flex-wrap:wrap; }
      .hj-match-round { color:var(--text2); font-size:12px; flex-shrink:0; min-width:56px; }
      .hj-match-teams { display:flex; align-items:center; gap:12px; font-size:14px; font-weight:500; flex:1; justify-content:center; flex-wrap:wrap; }
      .hj-match-score { font-family:var(--font-lt); font-weight:700; color:var(--cyan); font-variant-numeric: tabular-nums; }
      .hj-match-vs { color:var(--text2); font-size:12px; }
      .hj-standings { overflow-x:auto; }
      .hj-standings-table { width:100%; border-collapse:collapse; font-size:13px; min-width:480px; }
      .hj-standings-table th { color:var(--text2); font-weight:500; font-size:11.5px; padding:10px 8px; border-bottom:1px solid var(--border); text-align:center; }
      .hj-standings-table th:first-child, .hj-standings-table td:first-child { text-align:right; }
      .hj-standings-table td { padding:10px 8px; text-align:center; border-bottom:1px solid var(--border); font-variant-numeric: tabular-nums; }
      .hj-standings-name { font-weight:600; }
      .hj-standings-pts { color:var(--cyan); font-weight:700; font-family:var(--font-lt); }
      .hj-standings-top td { background: rgba(34,217,230,0.04); }

      /* ---------- Media grid ---------- */
      .hj-media-grid { display:grid; grid-template-columns: repeat(2, 1fr); gap:12px; }
      @media (min-width:600px) { .hj-media-grid { grid-template-columns: repeat(3, 1fr); } }
      .hj-media-card { display:flex; flex-direction:column; background:var(--bg2); border:1px solid var(--border); border-radius:16px; overflow:hidden; text-decoration:none; color:var(--text); transition: border-color .2s ease; }
      .hj-media-card:hover { border-color: rgba(34,217,230,0.35); }
      .hj-media-img { width:100%; aspect-ratio:1; object-fit:cover; }
      .hj-media-link { width:100%; aspect-ratio:1; display:flex; align-items:center; justify-content:center; background: rgba(34,217,230,0.06); color:var(--cyan); }
      .hj-media-title { padding:10px 12px; font-size:12.5px; }

      /* ---------- Admin extras ---------- */
      .hj-admin-filters { display:flex; flex-direction:column; gap:12px; margin-bottom:16px; }
      @media (min-width:600px) { .hj-admin-filters { flex-direction:row; align-items:center; justify-content:space-between; } }
      .hj-search { max-width:280px; }
      .hj-chips-inline { margin-bottom:0; justify-content:flex-start; }
      .hj-admin-tournament-block { margin-bottom:28px; }
      .hj-admin-tournament-head { display:flex; align-items:center; justify-content:space-between; margin-bottom:12px; gap:10px; flex-wrap:wrap; }
      .hj-admin-tournament-head h3 { margin:0; font-size:15px; }
      .hj-score-entry { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
      .hj-score-input { width:56px; text-align:center; padding:9px 6px; flex-shrink:0; }

      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; }
      }
    `}</style>
  );
}
