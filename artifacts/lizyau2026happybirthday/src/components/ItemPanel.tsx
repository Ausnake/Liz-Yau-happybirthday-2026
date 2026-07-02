import { useState } from "react";
import { items } from "../data/gameData";
import Viewer from "./Viewer";

const rarityColors: Record<string, { bg: string; border: string; text: string; darkText: string }> = {
  "罕見": { bg: "#1a3a1a", border: "#7ec87e", text: "#7ec87e", darkText: "#0a2a0a" },
  "稀有": { bg: "#1a1a3a", border: "#7eaee8", text: "#7eaee8", darkText: "#0a1a3a" },
  "史詩": { bg: "#2a1a3a", border: "#c47ee8", text: "#c47ee8", darkText: "#2a0a4a" },
  "傳說": { bg: "#3a2a00", border: "#f5d76e", text: "#f5d76e", darkText: "#3a2600" },
};

const rarityLabel: Record<string, string> = {
  "罕見": "R",
  "稀有": "SR",
  "史詩": "SSR",
  "傳說": "UR",
};

export default function ItemPanel() {
  const [viewing, setViewing] = useState<(typeof items)[0] | null>(null);

  return (
    <section style={{ marginBottom: "32px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
        <span className="section-diamond" style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "15px", color: "var(--pixel-purple)", textShadow: "2px 2px 0 var(--pixel-lavender)", letterSpacing: "4px" }}>
          ITEM
        </span>
      </div>

      <div className="pixel-panel" style={{ padding: 0, overflow: "hidden" }}>
        <div className="pixel-title-bar" style={{ display: "flex", alignItems: "center" }}>
          <span>◆ INVENTORY BAG</span>
          <span style={{ marginLeft: "auto", fontSize: "8px", color: "var(--pixel-gold)" }}>{items.length}/13 SLOTS</span>
        </div>

        {/* Inventory grid */}
        <div style={{
          padding: "20px",
          background: "linear-gradient(135deg, #1a0c2e, #2a1540)",
        }}>
          {/* Grid border decoration */}
          <div style={{
            border: "3px solid var(--pixel-mid)",
            padding: "12px",
            background: "rgba(255,255,255,0.03)",
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05)",
          }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))",
              gap: "8px",
              maxWidth: "600px",
              margin: "0 auto",
            }}>
              {/* Filled slots */}
              {items.map((item) => {
                const rarity = rarityColors[item.rarity] || rarityColors["罕見"];
                return (
                  <div
                    key={item.id}
                    className="inv-slot"
                    onClick={() => setViewing(item)}
                    title={item.name}
                    style={{ borderColor: rarity.border }}
                  >
                    {/* Rarity glow bg */}
                    <div style={{
                      position: "absolute",
                      inset: 0,
                      background: rarity.bg,
                      opacity: 0.5,
                    }} />

                    {/* Image */}
                    <div style={{
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      paddingTop: "8px",
                      paddingLeft: "6px",
                      paddingRight: "6px",
                    }}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className={`inv-img ${item.isGif ? "" : ""}`}
                        style={{
                          width: "64px",
                          height: "64px",
                          objectFit: "contain",
                          imageRendering: "pixelated",
                          filter: `drop-shadow(0 0 3px ${rarity.border}66)`,
                        }}
                      />
                    </div>

                    {/* Name */}
                    <div style={{
                      position: "relative",
                      padding: "4px 4px 8px",
                      fontFamily: "'Press Start 2P', monospace",
                      fontSize: "9px",
                      color: rarity.text,
                      textAlign: "center",
                      lineHeight: 1.8,
                      wordBreak: "break-all",
                    }}>
                      {item.name}
                    </div>

                    {/* Rarity indicator bottom */}
                    <div style={{
                      position: "absolute",
                      bottom: 0, left: 0, right: 0,
                      height: "3px",
                      background: rarity.border,
                      opacity: 0.7,
                    }} />
                  </div>
                );
              })}

              {/* Empty slots */}
              {Array.from({ length: 13 - items.length }).map((_, i) => (
                <div
                  key={`empty-${i}`}
                  className="inv-slot"
                  style={{ cursor: "default", opacity: 0.4 }}
                >
                  <div style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'Press Start 2P', monospace",
                    fontSize: "16px",
                    color: "rgba(255,255,255,0.1)",
                  }}>
                    ·
                  </div>
                </div>
              ))}
            </div>

            {/* Hint text */}
            <div style={{
              marginTop: "12px",
              textAlign: "center",
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "9px",
              color: "rgba(196, 168, 232, 0.5)",
            }}>
              ▶ 點擊道具查看詳情
            </div>
          </div>
        </div>

        {/* Item list below grid */}
        <div style={{ padding: "12px 20px 20px", background: "rgba(196, 168, 232, 0.1)" }}>
          <div style={{
            borderTop: "2px solid var(--pixel-lavender)",
            paddingTop: "10px",
            fontFamily: "'Press Start 2P', monospace",
            fontSize: "11px",
            color: "var(--pixel-mid)",
            lineHeight: 2.6,
          }}>
            {items.map((item) => {
              const rarity = rarityColors[item.rarity] || rarityColors["罕見"];
              return (
                <div key={item.id} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ color: rarity.border, fontSize: "12px" }}>◆</span>
                  <span style={{
                    color: rarity.darkText,
                    background: `${rarity.border}40`,
                    border: `2px solid ${rarity.border}`,
                    padding: "1px 6px",
                    fontSize: "9px",
                    letterSpacing: "1px",
                  }}>
                    {rarityLabel[item.rarity] ?? item.rarity}
                  </span>
                  <span>{item.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {viewing && (
        <Viewer
          image={viewing.image}
          name={viewing.name}
          isGif={viewing.isGif}
          desc={viewing.desc}
          rarity={viewing.rarity}
          onClose={() => setViewing(null)}
        />
      )}
    </section>
  );
}
