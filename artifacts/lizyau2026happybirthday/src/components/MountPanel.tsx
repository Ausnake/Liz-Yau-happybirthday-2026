import { useState } from "react";
import { mounts } from "../data/gameData";
import Viewer from "./Viewer";

export default function MountPanel() {
  const [viewing, setViewing] = useState<(typeof mounts)[0] | null>(null);

  return (
    <section style={{ marginBottom: "32px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
        <span className="section-diamond" style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "15px", color: "var(--pixel-purple)", textShadow: "2px 2px 0 var(--pixel-lavender)", letterSpacing: "4px" }}>
          MOUNT
        </span>
      </div>

      <div className="pixel-panel" style={{ padding: 0, overflow: "hidden" }}>
        <div className="pixel-title-bar">
          <span>◆ MOUNT COLLECTION</span>
          <span style={{ marginLeft: "auto", fontSize: "8px", color: "var(--pixel-gold)" }}>{mounts.length} / {mounts.length}</span>
        </div>

        <div style={{
          padding: "20px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "20px",
        }}>
          {mounts.map((mount) => (
            <div
              key={mount.id}
              className="creature-card"
              onClick={() => setViewing(mount)}
              style={{ padding: "16px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}
            >
              {/* Type badge */}
              <div style={{
                background: "var(--pixel-lavender-dark)",
                border: "2px solid var(--pixel-purple)",
                padding: "2px 8px",
                fontFamily: "'Press Start 2P', monospace",
                fontSize: "9px",
                color: "white",
                alignSelf: "flex-start",
                marginBottom: "4px",
              }}>
                {mount.type}
              </div>

              {/* Image */}
              <div style={{
                background: "linear-gradient(135deg, #e8d8f8, #d0b8f0)",
                border: "3px solid var(--pixel-lavender)",
                width: "120px",
                height: "120px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
              }}>
                <img
                  src={mount.image}
                  alt={mount.name}
                  className={`creature-img ${mount.isGif ? "" : "animate-pixel-idle animate-pixel-glow"}`}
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
                {mount.name}
              </div>

              {/* Desc */}
              <div style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: "10px",
                color: "var(--pixel-mid)",
                textAlign: "center",
                lineHeight: 2.2,
              }}>
                {mount.desc}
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
