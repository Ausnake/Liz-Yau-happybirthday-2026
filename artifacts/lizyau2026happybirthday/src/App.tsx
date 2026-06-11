import CharacterPanel from "./components/CharacterPanel";
import MountPanel from "./components/MountPanel";
import CompanionsPanel from "./components/CompanionsPanel";
import ItemPanel from "./components/ItemPanel";

function PixelStars() {
  const stars = [
    { top: "8%", left: "5%", delay: "0s" },
    { top: "15%", left: "90%", delay: "0.8s" },
    { top: "30%", left: "3%", delay: "1.4s" },
    { top: "55%", left: "95%", delay: "0.3s" },
    { top: "70%", left: "7%", delay: "2.1s" },
    { top: "85%", left: "88%", delay: "1.1s" },
    { top: "45%", left: "92%", delay: "0.6s" },
    { top: "22%", left: "12%", delay: "1.8s" },
  ];

  return (
    <div className="pixel-stars" aria-hidden>
      {stars.map((s, i) => (
        <div
          key={i}
          className="pixel-star"
          style={{
            top: s.top,
            left: s.left,
            animation: `pixel-bg-star ${2.5 + i * 0.4}s ease-in-out ${s.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}

function Header() {
  return (
    <header style={{
      textAlign: "center",
      padding: "32px 16px 24px",
      position: "relative",
    }}>
      {/* Decorative top bar */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0,
        height: "6px",
        background: "linear-gradient(90deg, var(--pixel-pink), var(--pixel-lavender), var(--pixel-purple), var(--pixel-lavender), var(--pixel-pink))",
      }} />

      {/* Title */}
      <div style={{
        fontFamily: "'Press Start 2P', monospace",
        fontSize: "clamp(20px, 5vw, 30px)",
        color: "var(--pixel-purple)",
        textShadow: "3px 3px 0 var(--pixel-lavender), 6px 6px 0 rgba(107, 74, 140, 0.2)",
        marginBottom: "10px",
        letterSpacing: "4px",
      }}>
        ★ LIZ YAU ★
      </div>

      <div style={{
        fontFamily: "'Press Start 2P', monospace",
        fontSize: "11px",
        color: "var(--pixel-pink-dark)",
        letterSpacing: "3px",
        marginBottom: "16px",
      }}>
        RPG CHARACTER PROFILE
      </div>

      {/* Decorative divider */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        marginBottom: "4px",
      }}>
        <div style={{ height: "2px", width: "60px", background: "linear-gradient(90deg, transparent, var(--pixel-lavender))" }} />
        <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "10px", color: "var(--pixel-gold)" }}>♡</span>
        <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "10px", color: "var(--pixel-lavender-dark)" }}>HAPPY 29TH BIRTHDAY</span>
        <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "10px", color: "var(--pixel-gold)" }}>♡</span>
        <div style={{ height: "2px", width: "60px", background: "linear-gradient(90deg, var(--pixel-lavender), transparent)" }} />
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer style={{
      textAlign: "center",
      padding: "24px 16px 32px",
      position: "relative",
    }}>
      <div style={{
        fontFamily: "'Press Start 2P', monospace",
        fontSize: "9px",
        color: "var(--pixel-lavender-dark)",
        lineHeight: 2.5,
      }}>
        <div>♡ ♡ ♡ LIYAU BIRTHDAY SPECIAL ♡ ♡ ♡</div>
        <div style={{ fontSize: "8px", color: "var(--pixel-muted)", marginTop: "4px" }}>
          JULY 8, 1997 — LV.29 ANNIVERSARY EDITION
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        position: "absolute",
        bottom: 0, left: 0, right: 0,
        height: "6px",
        background: "linear-gradient(90deg, var(--pixel-pink), var(--pixel-lavender), var(--pixel-purple), var(--pixel-lavender), var(--pixel-pink))",
      }} />
    </footer>
  );
}

export default function App() {
  return (
    <div style={{ position: "relative", minHeight: "100vh", overflowX: "hidden" }}>
      <PixelStars />

      <div style={{
        position: "relative",
        zIndex: 1,
        maxWidth: "760px",
        margin: "0 auto",
        padding: "0 12px",
      }}>
        <Header />

        <main>
          <CharacterPanel />
          <MountPanel />
          <CompanionsPanel />
          <ItemPanel />
        </main>

        <Footer />
      </div>
    </div>
  );
}
