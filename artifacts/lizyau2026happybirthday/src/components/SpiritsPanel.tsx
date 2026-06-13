import { useState } from "react";
import { mounts, companions } from "../data/gameData";
import Viewer from "./Viewer";

const allSpirits = [...mounts, ...companions];

export default function SpiritsPanel() {
  const [viewing, setViewing] = useState<(typeof allSpirits)[0] | null>(null);

  return (
    <section style={{ marginBottom: "32px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
        <span className="section-diamond" style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "15px", color: "var(--pixel-purple)", textShadow: "2px 2px 0 var(--pixel-lavender)", letterSpacing: "4px" }}>
          精靈夥伴
        </span>
      </div>

      <div className="pixel-panel" style={{ padding: 0, overflow: "hidden" }}>
        <div className="pixel-title-bar">
          <span>◆ SPIRIT COMPANIONS</span>
          <span style={{ marginLeft: "auto", fontSize: "8px", color: "var(--pixel-gold)" }}>{allSpirits.length} BONDED</span>
        </div>

        <div style={{
          padding: "20px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "20px",
        }}>
          {allSpirits.map((spirit) => {
            const isMount = spirit.type === "坐騎";
            return (
              <div
                key={spirit.id}
                className="creature-card"
                onClick={() => setViewing(spirit)}
                style={{ padding: "16px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}
              >
                {/* Type badge */}
                <div style={{
                  background: isMount ? "var(--pixel-lavender-dark)" : "var(--pixel-pink-dark)",
                  border: isMount ? "2px solid var(--pixel-purple)" : "2px solid var(--pixel-pink)",
                  padding: "2px 8px",
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: "9px",
                  color: "white",
                  alignSelf: "flex-start",
                  marginBottom: "4px",
                }}>
                  {spirit.type}
                </div>

                {/* Image */}
                <div style={{
                  background: isMount
                    ? "linear-gradient(135deg, #e8d8f8, #d0b8f0)"
                    : "linear-gradient(135deg, #e8f0f8, #d0e0f0)",
                  border: isMount ? "3px solid var(--pixel-lavender)" : "3px solid var(--pixel-blue)",
                  width: "120px",
                  height: "120px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}>
                  <img
                    src={spirit.image}
                    alt={spirit.name}
                    className={`creature-img ${spirit.isGif ? "" : isMount ? "animate-pixel-idle animate-pixel-glow" : "animate-pixel-float animate-pixel-glow-blue"}`}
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
                  {spirit.name}
                </div>

                {/* Desc */}
                <div style={{
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: "10px",
                  color: "var(--pixel-mid)",
                  textAlign: "center",
                  lineHeight: 2.2,
                }}>
                  {spirit.desc}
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
            );
          })}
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
