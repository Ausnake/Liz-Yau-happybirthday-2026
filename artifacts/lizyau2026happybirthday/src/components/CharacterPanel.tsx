import { character } from "../data/gameData";

function StatBar({ label, eng, value, max, color }: { label: string; eng: string; value: number; max: number; color: string }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div style={{ marginBottom: "10px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
        <div style={{ width: "68px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "2px" }}>
          <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "12px", color: "var(--pixel-muted-foreground)" }}>
            {label}
          </span>
          <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "8px", color: color, opacity: 0.8 }}>
            {eng}
          </span>
        </div>
        <div className="stat-bar-container" style={{ flex: 1 }}>
          <div
            className="stat-bar-fill"
            style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${color}, ${color}dd)` }}
          />
        </div>
        <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "9px", color: color, width: "28px", textAlign: "right", flexShrink: 0 }}>
          {value}
        </span>
      </div>
    </div>
  );
}

export default function CharacterPanel() {
  const c = character;
  const hpPct = Math.min(100, (c.hp / c.maxHp) * 100);

  return (
    <section style={{ marginBottom: "32px" }}>
      {/* Section header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
        <span className="section-diamond" style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "15px", color: "var(--pixel-purple)", textShadow: "2px 2px 0 var(--pixel-lavender)", letterSpacing: "4px" }}>
          CHARACTER
        </span>
      </div>

      <div className="pixel-panel" style={{ padding: "0", overflow: "hidden" }}>
        <div className="pixel-title-bar" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span>◆ CHARACTER PROFILE</span>
          <span style={{ marginLeft: "auto", fontSize: "9px", color: "var(--pixel-gold)" }}>LV.{c.level}</span>
        </div>

        <div style={{ padding: "20px", display: "flex", gap: "20px", flexWrap: "wrap", alignItems: "flex-start" }}>
          {/* Left: Character sprite */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", flex: "0 0 auto" }}>
            <div style={{
              background: "linear-gradient(135deg, #a8c8e8, #8ab0d0)",
              border: "4px solid var(--pixel-lavender-dark)",
              boxShadow: "inset 0 0 0 2px rgba(255,255,255,0.3), 3px 3px 0 0 var(--pixel-purple)",
              padding: "12px",
              width: "140px",
              height: "160px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}>
              {/* Corner decorations */}
              <div style={{ position: "absolute", top: 4, left: 4, width: 8, height: 8, borderTop: "2px solid var(--pixel-gold)", borderLeft: "2px solid var(--pixel-gold)" }} />
              <div style={{ position: "absolute", top: 4, right: 4, width: 8, height: 8, borderTop: "2px solid var(--pixel-gold)", borderRight: "2px solid var(--pixel-gold)" }} />
              <div style={{ position: "absolute", bottom: 4, left: 4, width: 8, height: 8, borderBottom: "2px solid var(--pixel-gold)", borderLeft: "2px solid var(--pixel-gold)" }} />
              <div style={{ position: "absolute", bottom: 4, right: 4, width: 8, height: 8, borderBottom: "2px solid var(--pixel-gold)", borderRight: "2px solid var(--pixel-gold)" }} />
              <img
                src={c.image}
                alt={c.name}
                className="animate-character-idle"
                style={{ width: "110px", height: "130px", objectFit: "contain", imageRendering: "pixelated" }}
              />
            </div>

            {/* Level badge */}
            <div style={{
              background: "var(--pixel-purple)",
              border: "3px solid var(--pixel-gold)",
              boxShadow: "2px 2px 0 var(--pixel-dark)",
              padding: "4px 12px",
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "10px",
              color: "var(--pixel-gold)",
              textShadow: "1px 1px 0 var(--pixel-dark)",
            }}>
              LV. {c.level}
            </div>
          </div>

          {/* Right: Stats */}
          <div style={{ flex: 1, minWidth: "160px" }}>
            {/* Name */}
            <div style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "17px",
              color: "var(--pixel-purple)",
              textShadow: "2px 2px 0 var(--pixel-lavender)",
              marginBottom: "6px",
            }}>
              {c.name}
            </div>
            <div style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "12px",
              color: "var(--pixel-pink-dark)",
              marginBottom: "6px",
            }}>
              {c.class}
            </div>
            <div style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "11px",
              color: "var(--pixel-lavender-dark)",
              marginBottom: "14px",
              lineHeight: 1.8,
            }}>
              {c.title}
            </div>

            {/* HP Bar */}
            <div style={{ marginBottom: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "10px", color: "var(--pixel-green)" }}>HP</span>
                <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "10px", color: "var(--pixel-green)" }}>{c.hp}/{c.maxHp}</span>
              </div>
              <div className="hp-bar-container animate-hp-pulse">
                <div className="hp-bar-fill" style={{ width: `${hpPct}%` }} />
              </div>
            </div>

            {/* Stat divider */}
            <div style={{
              borderTop: "2px solid var(--pixel-lavender)",
              marginBottom: "10px",
              position: "relative",
            }}>
              <span style={{
                position: "absolute",
                top: "-9px",
                left: "50%",
                transform: "translateX(-50%)",
                background: "var(--pixel-cream)",
                padding: "0 6px",
                fontFamily: "'Press Start 2P', monospace",
                fontSize: "9px",
                color: "var(--pixel-lavender-dark)",
              }}>STATS</span>
            </div>

            {/* Stats */}
            <div>
              {c.stats.map((stat) => (
                <StatBar key={stat.label} label={stat.label} eng={stat.eng} value={stat.value} max={stat.max} color={stat.color} />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom flavor text */}
        <div style={{
          borderTop: "3px solid var(--pixel-lavender)",
          padding: "8px 16px",
          background: "rgba(196, 168, 232, 0.15)",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}>
          <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "9px", color: "var(--pixel-mid)", lineHeight: 2 }}>
            ♡ 生日快樂！今天是 Liz 的第 29 次升級！繼續冒險吧！♡
          </span>
        </div>
      </div>
    </section>
  );
}
