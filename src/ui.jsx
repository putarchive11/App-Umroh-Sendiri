import { useEffect, useRef, useState } from "react";
import { HUGE } from "./ikonHaram";

const svg = (children) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

// Ikon garis Hugeicons (src/ikonHaram.js), satu-satunya set ikon aplikasi.
function Huge({ k }) {
  return <svg className="hg" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" dangerouslySetInnerHTML={{ __html: HUGE[k] }} />;
}

export const Icon = {
  home: <Huge k="nav-home" />,
  book: <Huge k="nav-book" />,
  check: <Huge k="nav-check" />,
  mosque: <Huge k="nav-mosque" />,
  user: <Huge k="nav-user" />,
  back: svg(<path d="M15 18l-6-6 6-6" />),
  chev: svg(<path d="M9 18l6-6-6-6" />),
  play: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg>,
  pause: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>,
  trash: svg(<><path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="M19 6l-1 14H6L5 6" /></>),
  kaaba: svg(<><path d="M4 8l8-4 8 4v12H4z" /><path d="M4 11h16" /></>),
};

export function Card({ children, onClick, className = "", style }) {
  return (
    <div className={`card ${onClick ? "tap" : ""} ${className}`} onClick={onClick} style={style}>
      {children}
    </div>
  );
}

/** Ikon aplikasi. `name` memakai nama Phosphor ("ph-nama") yang dipetakan ke Hugeicons di src/ikonHaram.js;
 *  teks lain (mis. emoji) ditampilkan apa adanya. */
export function PhIcon({ name }) {
  if (typeof name === "string" && name.startsWith("ph-")) return HUGE[name] ? <Huge k={name} /> : null;
  return name;
}

export function MenuCard({ icon, title, desc, onClick, href }) {
  const inner = (
    <>
      <div className="menu-icon"><PhIcon name={icon} /></div>
      <div style={{ minWidth: 0 }}>
        <div className="menu-title">{title}</div>
        {desc && <div className="menu-desc">{desc}</div>}
      </div>
      <div className="chev">{Icon.chev}</div>
    </>
  );
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="card tap menu-card">
        {inner}
      </a>
    );
  }
  return <div className="card tap menu-card" onClick={onClick}>{inner}</div>;
}

export function Badge({ children, green }) {
  return <span className={`badge ${green ? "green" : ""}`}>{children}</span>;
}

export function SubHeader({ title, onBack, right }) {
  return (
    <div className="subheader">
      <button className="icon-btn" onClick={onBack} aria-label="Kembali">{Icon.back}</button>
      <h2>{title}</h2>
      {right}
    </div>
  );
}

export function SubPage({ title, onBack, right, children }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div>
      <SubHeader title={title} onBack={onBack} right={right} />
      <div className="sub-body fade-up">{children}</div>
    </div>
  );
}

// Teks Arab berharokat, khat Utsman Taha, arah kanan-ke-kiri
export function Arab({ children, size = "", align = "" }) {
  return (
    <div className={`arab ${size} ${align}`} dir="rtl" lang="ar">
      {children}
    </div>
  );
}

// ── Pemutar audio doa ─────────────────────────────────────────
// Hanya satu audio yang berbunyi dalam satu waktu. `src` boleh berupa
// satu URL atau daftar URL (diputar berurutan, mis. ayat per ayat).
let stopCurrent = null;
const fmt = (s) => (isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00");

export function AudioPlayer({ audio }) {
  // Tiap item: URL biasa, atau { src, mulai, selesai } (detik) untuk memutar sebagian ayat saja.
  const list = (Array.isArray(audio.src) ? audio.src : [audio.src]).map((x) =>
    typeof x === "string" ? { src: x, mulai: 0, selesai: null } : { mulai: 0, selesai: null, ...x });
  const ref = useRef(null);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [t, setT] = useState({ cur: 0, dur: 0 });
  const item = list[idx];
  // Media fragment (#t=) membuat browser langsung mulai di kata pertama doa.
  const srcItem = item.mulai ? `${item.src}#t=${item.mulai}` : item.src;

  const stop = () => {
    const a = ref.current;
    if (a) a.pause();
    setPlaying(false);
  };

  useEffect(() => () => { if (stopCurrent === stop) stopCurrent = null; ref.current && ref.current.pause(); }, []);

  // Pindah ke file berikutnya dalam daftar → langsung putar
  const advancing = useRef(false);
  useEffect(() => {
    if (!advancing.current) return;
    advancing.current = false;
    ref.current && ref.current.play().catch(() => { setError(true); setPlaying(false); });
  }, [idx]);

  const hitung = (a) => {
    const akhir = item.selesai ?? (a.duration || 0);
    setT({ cur: Math.max(0, a.currentTime - item.mulai), dur: Math.max(0, akhir - item.mulai) });
  };

  const onEnded = () => {
    if (idx < list.length - 1) {
      advancing.current = true;
      setIdx(idx + 1);
    } else {
      setPlaying(false);
      setIdx(0);
      setT((x) => ({ cur: 0, dur: x.dur }));
    }
  };

  // Berhenti tepat di akhir kata terakhir doa (dicek tiap frame, lebih presisi dari timeupdate).
  const selesaiRef = useRef(false);
  useEffect(() => {
    if (!playing || item.selesai == null) return;
    selesaiRef.current = false;
    let id;
    const cek = () => {
      const a = ref.current;
      if (a && a.currentTime >= item.selesai && !selesaiRef.current) {
        selesaiRef.current = true;
        a.pause();
        onEnded();
        return;
      }
      id = requestAnimationFrame(cek);
    };
    id = requestAnimationFrame(cek);
    return () => cancelAnimationFrame(id);
  }, [playing, idx]); // eslint-disable-line

  const toggle = () => {
    const a = ref.current;
    if (!a) return;
    if (playing) { stop(); return; }
    if (stopCurrent && stopCurrent !== stop) stopCurrent();
    stopCurrent = stop;
    // Putar ulang dari kata pertama doa bila sudah lewat batasnya
    if (a.readyState > 0 && (a.currentTime < item.mulai || (item.selesai != null && a.currentTime >= item.selesai - 0.05))) {
      a.currentTime = item.mulai;
    }
    setError(false);
    setLoading(true);
    a.play().then(() => setPlaying(true)).catch(() => { setError(true); setPlaying(false); }).finally(() => setLoading(false));
  };

  const seek = (e) => {
    const a = ref.current;
    if (!a || !t.dur) return;
    const r = e.currentTarget.getBoundingClientRect();
    a.currentTime = item.mulai + Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * t.dur;
  };

  const pct = t.dur ? Math.min(100, (t.cur / t.dur) * 100) : 0;
  return (
    <div className="audio">
      <audio
        ref={ref}
        src={srcItem}
        preload="none"
        onTimeUpdate={(e) => hitung(e.currentTarget)}
        onLoadedMetadata={(e) => {
          const a = e.currentTarget;
          if (item.mulai && a.currentTime < item.mulai) a.currentTime = item.mulai;
          hitung(a);
        }}
        onWaiting={() => setLoading(true)}
        onPlaying={() => setLoading(false)}
        onEnded={onEnded}
        onError={() => { setError(true); setPlaying(false); setLoading(false); }}
      />
      <button className="audio-btn" onClick={toggle} aria-label={playing ? "Jeda audio" : "Putar audio"}>
        {loading ? <span className="spin" /> : playing ? Icon.pause : Icon.play}
      </button>
      <div className="audio-body">
        <div className="audio-bar" onClick={seek}><div style={{ width: `${pct}%` }} /></div>
        <div className="audio-meta">
          <span>{error ? "Audio gagal dimuat — cek koneksi" : audio.label}</span>
          <span>{list.length > 1 ? `${idx + 1}/${list.length} · ` : ""}{fmt(t.cur)}{t.dur ? ` / ${fmt(t.dur)}` : ""}</span>
        </div>
      </div>
    </div>
  );
}

// Blok doa lengkap: Arab + audio + latin + arti + sumber
export function Doa({ d, size, boxed = true }) {
  const body = (
    <>
      <Arab size={size}>{d.doa}</Arab>
      {d.audio && <AudioPlayer audio={d.audio} />}
      {d.latin && <div className="latin">{d.latin}</div>}
      {d.arti && <div className="arti">“{d.arti}”</div>}
      {d.sumber && <div className="sumber">{d.sumber}</div>}
    </>
  );
  return boxed ? <div className="doa-box">{body}</div> : body;
}

export function Progress({ pct }) {
  return (
    <div className="progress">
      <div style={{ width: `${Math.min(100, Math.max(0, pct))}%` }} />
    </div>
  );
}

export function CheckBox({ on }) {
  return <span className={`box ${on ? "on" : ""}`}>{on ? "✓" : ""}</span>;
}

// Banner "Pasang aplikasi" (PWA)
export function InstallBanner() {
  const [evt, setEvt] = useState(null);
  const [hidden, setHidden] = useState(() => {
    try { return localStorage.getItem("umroh_install_hidden") === "1"; } catch { return false; }
  });
  useEffect(() => {
    const h = (e) => { e.preventDefault(); setEvt(e); };
    window.addEventListener("beforeinstallprompt", h);
    return () => window.removeEventListener("beforeinstallprompt", h);
  }, []);
  if (!evt || hidden) return null;
  const close = () => {
    setHidden(true);
    try { localStorage.setItem("umroh_install_hidden", "1"); } catch { /* abaikan */ }
  };
  return (
    <div className="card install">
      <div style={{ fontSize: 26 }}>📲</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 700 }}>Pasang Kunci Umroh Mandiri</div>
        <div className="xs muted">Buka cepat dari layar utama HP</div>
      </div>
      <button className="btn sm" onClick={async () => { evt.prompt(); await evt.userChoice; setEvt(null); }}>Pasang</button>
      <button className="icon-btn" onClick={close} aria-label="Tutup">×</button>
    </div>
  );
}

