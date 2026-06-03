import { useState, useEffect, useRef } from "react";

const PRINTABLE_ASCII = '!"#$%&\'()*+,-./<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~0123456789';

// 7 families from Pattern Retrieval — colors matched exactly from the specimen grid
const FAMILIES = [
  {
    id: "dense",
    name: "DENSE SYMBOLS",
    short: "DENSE",
    color: "#ffd700",
    dim: "#ffd70088",
    faint: "#ffd70022",
    bg: "rgba(255,215,0,0.04)",
    glitch: "#ffffff",
    pop: 5, passes: 7, cells: 18,
  },
  {
    id: "containers",
    name: "CONTAINERS",
    short: "CONTAIN",
    color: "#00ff41",
    dim: "#00ff4188",
    faint: "#00ff4122",
    bg: "rgba(0,255,65,0.04)",
    glitch: "#ffff00",
    pop: 8, passes: 8, cells: 14,
  },
  {
    id: "floating",
    name: "FLOATING MARKS",
    short: "FLOATING",
    color: "#ff3c3c",
    dim: "#ff3c3c88",
    faint: "#ff3c3c22",
    bg: "rgba(255,60,60,0.04)",
    glitch: "#ffaa00",
    pop: 9, passes: 8, cells: 12,
  },
  {
    id: "crossbars",
    name: "CROSSBARS",
    short: "CROSSBAR",
    color: "#ffb800",
    dim: "#ffb80088",
    faint: "#ffb80022",
    bg: "rgba(255,184,0,0.04)",
    glitch: "#ffffff",
    pop: 11, passes: 8, cells: 18,
  },
  {
    id: "ghosts",
    name: "GHOSTS",
    short: "GHOSTS",
    color: "#bb44ff",
    dim: "#bb44ff88",
    faint: "#bb44ff22",
    bg: "rgba(187,68,255,0.04)",
    glitch: "#ff88ff",
    pop: 12, passes: 8, cells: 0,
  },
  {
    id: "angles",
    name: "ANGLES",
    short: "ANGLES",
    color: "#ff7700",
    dim: "#ff770088",
    faint: "#ff770022",
    bg: "rgba(255,119,0,0.04)",
    glitch: "#ffdd00",
    pop: 17, passes: 8, cells: 16,
  },
  {
    id: "curves",
    name: "CURVES",
    short: "CURVES",
    color: "#cccccc",
    dim: "#cccccc88",
    faint: "#cccccc22",
    bg: "rgba(200,200,200,0.04)",
    glitch: "#ffffff",
    pop: 32, passes: 8, cells: 17,
  },
];

const TIMEZONES = [
  { label: "UTC",  value: "UTC",                  tag: "UNIVERSAL" },
  { label: "EST",  value: "America/New_York",      tag: "NEW YORK" },
  { label: "CST",  value: "America/Chicago",       tag: "CHICAGO" },
  { label: "PST",  value: "America/Los_Angeles",   tag: "LOS ANGELES" },
  { label: "BRT",  value: "America/Sao_Paulo",     tag: "SÃO PAULO" },
  { label: "GMT",  value: "Europe/London",         tag: "LONDON" },
  { label: "CET",  value: "Europe/Paris",          tag: "PARIS" },
  { label: "GST",  value: "Asia/Dubai",            tag: "DUBAI" },
  { label: "IST",  value: "Asia/Kolkata",          tag: "INDIA" },
  { label: "MYT",  value: "Asia/Kuala_Lumpur",     tag: "KUALA LUMPUR" },
  { label: "SGT",  value: "Asia/Singapore",        tag: "SINGAPORE" },
  { label: "JST",  value: "Asia/Tokyo",            tag: "TOKYO" },
  { label: "AEST", value: "Australia/Sydney",      tag: "SYDNEY" },
];

function getTimeStr(tz) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
  }).format(new Date());
}

function getDateStr(tz) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: tz, weekday: "short", year: "numeric", month: "short", day: "2-digit",
  }).format(new Date()).toUpperCase();
}

function GlitchChar({ char, isGlitching, theme }) {
  const [display, setDisplay] = useState(char);
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) clearInterval(ref.current);
    if (isGlitching) {
      let count = 0;
      ref.current = setInterval(() => {
        if (count < 10) {
          setDisplay(PRINTABLE_ASCII[Math.floor(Math.random() * PRINTABLE_ASCII.length)]);
          count++;
        } else {
          clearInterval(ref.current);
          setDisplay(char);
        }
      }, 35);
    } else {
      setDisplay(char);
    }
    return () => clearInterval(ref.current);
  }, [isGlitching, char]);

  const isColon = char === ":";

  return (
    <span style={{
      display: "inline-block",
      color: isGlitching ? theme.glitch : isColon ? theme.dim : theme.color,
      textShadow: isGlitching
        ? `0 0 8px ${theme.glitch}, 0 0 24px ${theme.glitch}88`
        : isColon
          ? `0 0 6px ${theme.dim}`
          : `0 0 12px ${theme.dim}, 0 0 24px ${theme.faint}`,
      transition: isGlitching ? "none" : "color 0.3s ease, text-shadow 0.3s ease",
      minWidth: isColon ? "0.45em" : "0.75em",
      textAlign: "center",
      fontFamily: "'VT323', monospace",
    }}>
      {display}
    </span>
  );
}

const BASE_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=VT323&family=Share+Tech+Mono&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #060a06; min-height: 100vh; }

  .pr-root {
    min-height: 100vh;
    background: #060608;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Share Tech Mono', monospace;
    position: relative;
    transition: background 0.5s ease;
  }

  .pr-root::before {
    content: '';
    position: fixed; inset: 0;
    background: repeating-linear-gradient(
      0deg, transparent, transparent 2px,
      rgba(0,0,0,0.16) 2px, rgba(0,0,0,0.16) 4px
    );
    pointer-events: none; z-index: 10;
  }

  .pr-root::after {
    content: '';
    position: fixed; inset: 0;
    background: radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.82) 100%);
    pointer-events: none; z-index: 9;
  }

  .pr-card {
    position: relative; z-index: 1;
    width: 580px;
    padding: 32px 40px 28px;
    transition: border-color 0.5s ease, box-shadow 0.5s ease, background 0.5s ease;
  }

  .pr-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 24px;
    padding-bottom: 14px;
  }

  .pr-logo {
    font-size: 10px;
    letter-spacing: 0.18em;
    line-height: 1.9;
    transition: color 0.4s ease;
  }
  .pr-logo strong {
    display: block;
    font-size: 14px;
    letter-spacing: 0.22em;
    font-weight: 400;
    transition: color 0.4s ease, text-shadow 0.4s ease;
  }

  .pr-status {
    font-size: 10px;
    letter-spacing: 0.1em;
    text-align: right;
    line-height: 1.9;
    transition: color 0.4s ease;
  }

  .pr-dot {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 10px;
    letter-spacing: 0.14em;
  }
  .pr-dot::before {
    content: '';
    width: 6px; height: 6px;
    border-radius: 50%;
    animation: blink 1.6s ease-in-out infinite;
    transition: background 0.4s ease, box-shadow 0.4s ease;
  }

  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.15} }

  .pr-time-display {
    text-align: center;
    font-size: 100px;
    line-height: 1;
    margin: 4px 0 14px;
    letter-spacing: 0.02em;
  }

  .pr-location-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 20px;
    padding: 0 2px;
  }

  .pr-tz-label {
    font-size: 12px;
    letter-spacing: 0.2em;
    transition: color 0.4s ease, text-shadow 0.4s ease;
  }

  .pr-date {
    font-size: 10px;
    letter-spacing: 0.12em;
    transition: color 0.4s ease;
  }

  .pr-divider {
    border: none;
    height: 1px;
    margin: 0 0 16px;
    transition: background 0.4s ease;
  }

  /* ── FAMILY SELECTOR ── */
  .pr-family-section { margin-bottom: 18px; }

  .pr-section-label {
    font-size: 8px;
    letter-spacing: 0.24em;
    margin-bottom: 10px;
    transition: color 0.4s ease;
  }

  .pr-family-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 5px;
  }

  .pr-family-btn {
    background: transparent;
    border: 1px solid;
    font-family: 'Share Tech Mono', monospace;
    font-size: 7.5px;
    letter-spacing: 0.08em;
    padding: 8px 4px 6px;
    cursor: pointer;
    transition: all 0.18s ease;
    text-align: center;
    line-height: 1.5;
    position: relative;
  }

  .pr-family-swatch {
    width: 10px;
    height: 10px;
    border-radius: 2px;
    margin: 0 auto 5px;
    transition: box-shadow 0.2s ease;
  }

  .pr-family-btn.active .pr-family-swatch {
    box-shadow: 0 0 8px currentColor;
  }

  /* ── TIMEZONE SELECTOR ── */
  .pr-tz-section { }

  .pr-tz-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
  }

  .pr-tz-btn {
    background: transparent;
    border: 1px solid;
    font-family: 'Share Tech Mono', monospace;
    font-size: 9px;
    letter-spacing: 0.12em;
    padding: 5px 10px;
    cursor: pointer;
    transition: all 0.15s ease;
    line-height: 1;
  }

  .pr-tz-btn.active::before { content: '▸ '; font-size: 8px; }

  .pr-footer {
    margin-top: 20px;
    padding-top: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    transition: border-color 0.4s ease;
    border-top: 1px solid;
  }

  .pr-footer-text {
    font-size: 8px;
    letter-spacing: 0.14em;
    transition: color 0.4s ease;
  }

  .pr-noise-bar { display: flex; gap: 3px; align-items: center; }

  .pr-noise-dot {
    width: 3px;
    animation: bar-pulse 1.2s ease-in-out infinite;
    transition: background 0.4s ease;
  }
  .pr-noise-dot:nth-child(2){animation-delay:0.1s}
  .pr-noise-dot:nth-child(3){animation-delay:0.22s}
  .pr-noise-dot:nth-child(4){animation-delay:0.14s}
  .pr-noise-dot:nth-child(5){animation-delay:0.3s}

  @keyframes bar-pulse {
    0%,100%{ height: 4px; }
    50%{ height: 14px; }
  }
`;

export default function PatternClock() {
  const [tz, setTz] = useState("UTC");
  const [familyId, setFamilyId] = useState("containers");
  const [timeStr, setTimeStr] = useState(() => getTimeStr("UTC"));
  const [dateStr, setDateStr] = useState(() => getDateStr("UTC"));
  const [glitchMap, setGlitchMap] = useState({});
  const prevTimeRef = useRef(getTimeStr("UTC"));
  const ambientRef = useRef(null);

  const theme = FAMILIES.find(f => f.id === familyId);

  // Tick
  useEffect(() => {
    const tick = () => {
      const newTime = getTimeStr(tz);
      const newDate = getDateStr(tz);
      const prev = prevTimeRef.current;
      const changed = {};
      for (let i = 0; i < newTime.length; i++) {
        if (newTime[i] !== prev[i]) changed[i] = true;
      }
      if (Object.keys(changed).length > 0) {
        setGlitchMap(changed);
        setTimeout(() => setGlitchMap({}), 400);
      }
      prevTimeRef.current = newTime;
      setTimeStr(newTime);
      setDateStr(newDate);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [tz]);

  // Ambient glitch
  useEffect(() => {
    const schedule = () => {
      ambientRef.current = setTimeout(() => {
        const pos = [0,1,3,4,6,7][Math.floor(Math.random() * 6)];
        setGlitchMap({ [pos]: true });
        setTimeout(() => setGlitchMap({}), 300);
        schedule();
      }, 4000 + Math.random() * 4000);
    };
    schedule();
    return () => clearTimeout(ambientRef.current);
  }, []);

  const triggerFullGlitch = (cb) => {
    const all = {};
    [0,1,3,4,6,7].forEach(i => all[i] = true);
    setGlitchMap(all);
    setTimeout(() => { cb(); setGlitchMap({}); }, 420);
  };

  const handleTzChange = (newTz) => {
    if (newTz === tz) return;
    triggerFullGlitch(() => {
      setTz(newTz);
      prevTimeRef.current = getTimeStr(newTz);
    });
  };

  const handleFamilyChange = (id) => {
    if (id === familyId) return;
    triggerFullGlitch(() => setFamilyId(id));
  };

  const selectedTz = TIMEZONES.find(t => t.value === tz);
  const chars = timeStr.split("");
  const c = theme.color;
  const d = theme.dim;
  const f = theme.faint;

  return (
    <>
      <style>{BASE_CSS}</style>
      <div className="pr-root" style={{ background: `#060608` }}>
        <div
          className="pr-card"
          style={{
            border: `1px solid ${f}`,
            background: `rgba(4,4,6,0.85)`,
            boxShadow: `0 0 0 1px ${theme.faint}, 0 0 50px ${theme.faint}, inset 0 0 30px ${theme.bg}`,
          }}
        >
          {/* Header */}
          <div className="pr-header" style={{ borderBottom: `1px solid ${f}` }}>
            <div className="pr-logo" style={{ color: d }}>
              PATTERN//RETRIEVAL
              <strong style={{ color: c, textShadow: `0 0 10px ${d}` }}>
                CLOCK NODE v1.0
              </strong>
            </div>
            <div className="pr-status" style={{ color: d }}>
              <span
                className="pr-dot"
                style={{ color: c }}
              >
                <span style={{
                  display: 'inline-block', width: 6, height: 6, borderRadius: '50%',
                  background: c, boxShadow: `0 0 8px ${c}`,
                  animation: 'blink 1.6s ease-in-out infinite',
                  marginRight: 6,
                }} />
                ONLINE
              </span>
              <br />
              HOPFIELD · RECALL<br />
              {theme.pop} SPECIMENS
            </div>
          </div>

          {/* Clock */}
          <div className="pr-time-display">
            {chars.map((ch, i) => (
              <GlitchChar key={i} char={ch} isGlitching={!!glitchMap[i]} theme={theme} />
            ))}
          </div>

          {/* Location */}
          <div className="pr-location-row">
            <div className="pr-tz-label" style={{ color: c, textShadow: `0 0 8px ${d}` }}>
              {selectedTz?.label} · {selectedTz?.tag}
            </div>
            <div className="pr-date" style={{ color: d }}>
              {dateStr}
            </div>
          </div>

          <div className="pr-divider" style={{ background: f }} />

          {/* ── FAMILY SELECTOR ── */}
          <div className="pr-family-section">
            <div className="pr-section-label" style={{ color: d }}>
              ▸ PHOSPHOR FAMILY // SELECT CLASS
            </div>
            <div className="pr-family-grid">
              {FAMILIES.map(fam => {
                const isActive = fam.id === familyId;
                return (
                  <button
                    key={fam.id}
                    className={`pr-family-btn${isActive ? " active" : ""}`}
                    onClick={() => handleFamilyChange(fam.id)}
                    style={{
                      borderColor: isActive ? fam.color : `${fam.color}33`,
                      color: isActive ? fam.color : `${fam.color}77`,
                      background: isActive ? fam.bg : "transparent",
                      boxShadow: isActive ? `0 0 10px ${fam.faint}, inset 0 0 6px ${fam.bg}` : "none",
                    }}
                    title={fam.name}
                  >
                    <div
                      className="pr-family-swatch"
                      style={{
                        background: fam.color,
                        opacity: isActive ? 1 : 0.45,
                        boxShadow: isActive ? `0 0 8px ${fam.color}` : "none",
                      }}
                    />
                    {fam.short}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pr-divider" style={{ background: f }} />

          {/* ── TIMEZONE SELECTOR ── */}
          <div className="pr-tz-section">
            <div className="pr-section-label" style={{ color: d }}>
              ▸ SELECT TIMEZONE // WEB3 NODES
            </div>
            <div className="pr-tz-grid">
              {TIMEZONES.map(t => {
                const isActive = tz === t.value;
                return (
                  <button
                    key={t.value}
                    className={`pr-tz-btn${isActive ? " active" : ""}`}
                    onClick={() => handleTzChange(t.value)}
                    title={t.tag}
                    style={{
                      borderColor: isActive ? c : f,
                      color: isActive ? c : d,
                      background: isActive ? theme.bg : "transparent",
                      boxShadow: isActive ? `0 0 10px ${f}` : "none",
                    }}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="pr-footer" style={{ borderTopColor: f }}>
            <div className="pr-footer-text" style={{ color: d }}>
              {theme.name} · CELLS {theme.cells} · PASSES {theme.passes}
            </div>
            <div className="pr-noise-bar">
              {[4,10,14,8,12].map((h, i) => (
                <div
                  key={i}
                  className="pr-noise-dot"
                  style={{ height: h, background: d }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
