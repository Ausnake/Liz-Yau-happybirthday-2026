import { useState } from "react";
import { companions } from "../data/gameData";
import Viewer from "./Viewer";

export default function CompanionsPanel() {
  const [viewing, setViewing] = useState<(typeof companions)[0] | null>(null);

  return (
    <section style={{ marginBottom: "32px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
        <span className="section-diamond" style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "15px", color: "var(--pixel-purple)", textShadow: "2px 2px 0 var(--pixel-lavender)", letterSpacing: "4px" }}>
          COMPANIONS
        </span>
      </div>

      <div className="pixel-panel" style={{ padding: 0, overflow: "hidden" }}>
        <div className="pixel-title-bar">
          <span>◆ COMPANION SPIRITS</span>
          <span style={{ marginLeft: "auto", fontSize: "8px", color: "var(--pixel-gold)" }}>{companions.length} BONDED</span>
        </div>

        <div style={{
          padding: "20px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "20px",
        }}>
          {companions.map((companion) => (
            <div
              key={companion.id}
              className="creature-card"
              onClick={() => setViewing(companion)}
              style={{ padding: "16px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}
            >
              {/* Type badge */}
              <div style={{
                background: "var(--pixel-pink-dark)",
                border: "2px solid var(--pixel-pink)",
                padding: "2px 8px",
                fontFamily: "'Press Start 2P', monospace",
                fontSize: "9px",
                color: "white",
                alignSelf: "flex-start",
                marginBottom: "4px",
              }}>
                {companion.type}
              </div>

              {/* Image */}
              <div style={{
                background: "linear-gradient(135deg, #e8f0f8, #d0e0f0)",
                border: "3px solid var(--pixel-blue)",
                width: "120px",
                height: "120px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
              }}>
                <img
                  src={companion.image}
                  alt={companion.name}
                  className={`creature-img ${companion.isGif ? "" : "animate-pixel-float animate-pixel-glow-blue"}`}
                  style={{
                    width: "100px",
                    height: "100px",
                    objectFit: "contain",
                    imageRendering: "pixelated",
                  }}
                />
              </div>

              {/* Name */}
              <div style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: "16px",
                color: "var(--pixel-purple)",
                textAlign: "center",
                textShadow: "1px 1px 0 var(--pixel-lavender)",
              }}>
                {companion.name}
              </div>

              {/* Desc */}
              <div style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: "10px",
                color: "var(--pixel-mid)",
                textAlign: "center",
                lineHeight: 2.2,
              }}>
                {companion.desc}
              </div>

              {/* Click hint */}
              <div style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: "8px",
                color: "var(--pixel-pink-dark)",
                opacity: 0.7,
              }}>
                ▶ 點擊查看
              </div>
            </div>
          ))}
        </div>
      </div>

      {viewing && (
        <Viewer
          image={viewing.image}
          name={viewing.name}
          isGif={viewing.isGif}
          desc={viewing.desc}
          onClose={() => setViewing(null)}
        />
      )}
    </section>
  );
}
