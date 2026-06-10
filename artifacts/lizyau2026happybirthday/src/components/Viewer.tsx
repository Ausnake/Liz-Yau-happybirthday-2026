import { useEffect, useCallback } from "react";

interface ViewerProps {
  image: string;
  name: string;
  isGif: boolean;
  desc?: string;
  onClose: () => void;
}

export default function Viewer({ image, name, isGif, desc, onClose }: ViewerProps) {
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
        style={{ padding: "0" }}
      >
        {/* Title bar */}
        <div className="pixel-title-bar flex items-center justify-between">
          <span style={{ fontSize: "10px" }}>◆ {name}</span>
          <button
            className="viewer-close-btn"
            onClick={onClose}
            style={{ fontSize: "9px", padding: "4px 10px" }}
          >
            ✕ CLOSE
          </button>
        </div>

        {/* Image area */}
        <div
          style={{
            background: "linear-gradient(135deg, #2a1540, #1a0c2e)",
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
          <div style={{ position: "absolute", top: 8, left: 8, width: 12, height: 12, borderTop: "3px solid var(--pixel-gold)", borderLeft: "3px solid var(--pixel-gold)" }} />
          <div style={{ position: "absolute", top: 8, right: 8, width: 12, height: 12, borderTop: "3px solid var(--pixel-gold)", borderRight: "3px solid var(--pixel-gold)" }} />
          <div style={{ position: "absolute", bottom: 8, left: 8, width: 12, height: 12, borderBottom: "3px solid var(--pixel-gold)", borderLeft: "3px solid var(--pixel-gold)" }} />
          <div style={{ position: "absolute", bottom: 8, right: 8, width: 12, height: 12, borderBottom: "3px solid var(--pixel-gold)", borderRight: "3px solid var(--pixel-gold)" }} />

          <img
            src={image}
            alt={name}
            className={isGif ? "" : "animate-pixel-idle animate-pixel-glow"}
            style={{
              maxWidth: "min(400px, 70vw)",
              maxHeight: "50vh",
              objectFit: "contain",
              imageRendering: "pixelated",
            }}
          />
        </div>

        {/* Name + desc */}
        <div style={{ padding: "16px 20px", background: "linear-gradient(135deg, #fdf4ff, #f0e1ff)" }}>
          <div
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "12px",
              color: "var(--pixel-purple)",
              marginBottom: "8px",
              textShadow: "1px 1px 0 var(--pixel-lavender)",
            }}
          >
            {name}
          </div>
          {desc && (
            <div
              style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: "8px",
                color: "var(--pixel-mid)",
                lineHeight: "1.8",
              }}
            >
              {desc}
            </div>
          )}
          <div
            style={{
              marginTop: "12px",
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "7px",
              color: "var(--pixel-lavender-dark)",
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
