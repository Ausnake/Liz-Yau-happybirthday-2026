import { useEffect, useCallback } from "react";

interface RarityTheme {
  border: string;
  darkBg: string;
  lightBg: string;
  text: string;
  labelText: string;
  glow: string;
  shadow: string;
}

const PIXEL_OUTLINE = "-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000";

const rarityThemes: Record<string, RarityTheme> = {
  "罕見": {
    border: "#7ec87e",
    darkBg: "linear-gradient(135deg, #0f2a0f, #0a1a0a)",
    lightBg: "linear-gradient(135deg, #eaf7ea, #d4f0d4)",
    text: "#3a8a3a",
    labelText: "#0a2a0a",
    glow: "rgba(126, 200, 126, 0.45)",
    shadow: "rgba(40, 100, 40, 0.4)",
  },
  "稀有": {
    border: "#7eaee8",
    darkBg: "linear-gradient(135deg, #0f1a2e, #090f1e)",
    lightBg: "linear-gradient(135deg, #eaf0fc, #d4e4f8)",
    text: "#2a5fa8",
    labelText: "#0a1a3a",
    glow: "rgba(126, 174, 232, 0.45)",
    shadow: "rgba(30, 60, 120, 0.4)",
  },
  "史詩": {
    border: "#c47ee8",
    darkBg: "linear-gradient(135deg, #2a1540, #1a0c2e)",
    lightBg: "linear-gradient(135deg, #fdf4ff, #f0e1ff)",
    text: "#7a3aaa",
    labelText: "#2a0a4a",
    glow: "rgba(196, 126, 232, 0.45)",
    shadow: "rgba(107, 74, 140, 0.4)",
  },
  "傳說": {
    border: "#f5d76e",
    darkBg: "linear-gradient(135deg, #2a1f00, #1a1200)",
    lightBg: "linear-gradient(135deg, #fffbe8, #fdf0c0)",
    text: "#a07800",
    labelText: "#3a2600",
    glow: "rgba(245, 215, 110, 0.5)",
    shadow: "rgba(140, 100, 0, 0.45)",
  },
};

interface ViewerProps {
  image: string;
  name: string;
  isGif: boolean;
  desc?: string;
  rarity?: string;
  label?: string;
  onClose: () => void;
}

export default function Viewer({ image, name, isGif, desc, rarity = "史詩", label, onClose }: ViewerProps) {
  const theme = rarityThemes[rarity] ?? rarityThemes["史詩"];

  const handleKey = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") onClose();
  }, [onClose]);

  useEffect(() => {
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [handleKey]);

  return (
    <div
      className="viewer-overlay"
      onClick={onClose}
      onTouchEnd={onClose}
    >
      <div
        className="viewer-content"
        onClick={(e) => e.stopPropagation()}
        onTouchEnd={(e) => e.stopPropagation()}
        style={{
          padding: "0",
          border: `6px solid ${theme.border}`,
          boxShadow: `
            0 0 0 3px #fff8,
            0 0 0 9px ${theme.border}66,
            0 0 40px ${theme.glow},
            12px 12px 0 9px ${theme.shadow}
          `,
        }}
      >
        {/* Title bar */}
        <div
          className="pixel-title-bar"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: `linear-gradient(90deg, rgba(0,0,0,0.55), rgba(0,0,0,0.35)), linear-gradient(90deg, ${theme.border}cc, ${theme.border}88)`,
            borderBottom: `3px solid ${theme.border}`,
          }}
        >
          <span style={{
            fontSize: "10px",
            color: "#fff",
            textShadow: [
              "-1px -1px 0 #000",
              "1px -1px 0 #000",
              "-1px  1px 0 #000",
              " 1px  1px 0 #000",
              "0 2px 6px rgba(0,0,0,0.9)",
            ].join(", "),
          }}>
            ◆ {name}
          </span>
          <button
            className="viewer-close-btn"
            onClick={onClose}
            style={{
              fontSize: "9px",
              padding: "4px 10px",
              background: theme.border,
              borderColor: theme.shadow,
              color: "#111",
              fontWeight: "bold",
              textShadow: "none",
            }}
          >
            ✕ CLOSE
          </button>
        </div>

        {/* Image area */}
        <div
          style={{
            background: theme.darkBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            minHeight: "200px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Corner decorations */}
          {[
            { top: 8, left: 8, borderTop: `3px solid ${theme.border}`, borderLeft: `3px solid ${theme.border}` },
            { top: 8, right: 8, borderTop: `3px solid ${theme.border}`, borderRight: `3px solid ${theme.border}` },
            { bottom: 8, left: 8, borderBottom: `3px solid ${theme.border}`, borderLeft: `3px solid ${theme.border}` },
            { bottom: 8, right: 8, borderBottom: `3px solid ${theme.border}`, borderRight: `3px solid ${theme.border}` },
          ].map((s, i) => (
            <div key={i} style={{ position: "absolute", width: 14, height: 14, ...s }} />
          ))}

          {/* Rarity glow behind image */}
          <div style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(ellipse at center, ${theme.border}22 0%, transparent 70%)`,
            pointerEvents: "none",
          }} />

          <img
            src={image}
            alt={name}
            className={isGif ? "" : "animate-pixel-idle animate-pixel-glow"}
            style={{
              maxWidth: "min(400px, 70vw)",
              maxHeight: "50vh",
              objectFit: "contain",
              imageRendering: "pixelated",
              filter: `drop-shadow(0 0 12px ${theme.border}99)`,
            }}
          />
        </div>

        {/* Name + desc */}
        <div style={{ padding: "16px 20px", background: theme.lightBg }}>
          {/* Badge */}
          {(label || rarity) && (
            <div style={{
              display: "inline-block",
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "8px",
              color: label ? theme.text : theme.labelText,
              border: `2px solid ${theme.border}`,
              borderBottom: `3px solid ${theme.border}88`,
              padding: "3px 10px",
              marginBottom: "10px",
              background: `${theme.border}40`,
              letterSpacing: "1px",
              boxShadow: `inset 0 -2px 0 ${theme.labelText}22`,
            }}>
              {label
                ? label
                : rarity === "罕見" ? "R"
                : rarity === "稀有" ? "SR"
                : rarity === "史詩" ? "SSR"
                : rarity === "傳說" ? "UR"
                : rarity}
            </div>
          )}

          <div
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "14px",
              color: theme.text,
              marginBottom: "10px",
              textShadow: `1px 1px 0 ${theme.border}44`,
            }}
          >
            {name}
          </div>
          {desc && (
            <div
              style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: "9px",
                color: "#555",
                lineHeight: "2",
              }}
            >
              {desc}
            </div>
          )}
          {/* Bottom divider */}
          <div style={{
            marginTop: "14px",
            height: "2px",
            background: `linear-gradient(90deg, ${theme.border}99, transparent)`,
          }} />
          <div
            style={{
              marginTop: "8px",
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "7px",
              color: `${theme.text}99`,
              textAlign: "center",
            }}
          >
            [ ESC or click outside to close ]
          </div>
        </div>
      </div>
    </div>
  );
}
