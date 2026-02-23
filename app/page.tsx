import PredictionForm from "@/components/PredictionForm";

const STATS = [
  { label: "R² Accuracy", value: "87.1%", icon: "🎯" },
  { label: "Properties Trained", value: "2,450", icon: "🏠" },
  { label: "Model", value: "GBR", icon: "🤖" },
  { label: "City", value: "Navi Mumbai", icon: "🌆" },
];

const LOCALITIES = [
  "Kharghar", "Vashi", "Nerul", "Panvel", "Airoli",
  "Seawoods", "Belapur", "Kopar Khairane", "Ulwe", "Kamothe",
];

/**
 * Home page — Hero section + Prediction form.
 */
export default function HomePage() {
  return (
    <div className="bg-animated-gradient" style={{ minHeight: "calc(100vh - 64px)" }}>
      {/* ─── Hero Section ───────────────────────────────────── */}
      <section
        style={{
          maxWidth: "760px",
          margin: "0 auto",
          padding: "5rem 1.5rem 2.5rem",
          textAlign: "center",
        }}
      >
        {/* Badge */}
        <div
          className="animate-fade-up"
          style={{ display: "flex", justifyContent: "center", marginBottom: "1.75rem" }}
        >
          <span className="stat-badge">
            <span style={{ fontSize: "0.7rem" }}>●</span>
            AI-Powered · Gradient Boosting · 87% R²
          </span>
        </div>

        {/* Headline */}
        <h1
          className="animate-fade-up-delay-1"
          style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            marginBottom: "1.25rem",
          }}
        >
          Predict{" "}
          <span className="gradient-text">House Prices</span>
          <br />
          in Navi Mumbai
        </h1>

        {/* Subtitle */}
        <p
          className="animate-fade-up-delay-2"
          style={{
            fontSize: "1.0625rem",
            color: "#6b7280",
            lineHeight: 1.7,
            marginBottom: "2.5rem",
            maxWidth: "540px",
            margin: "0 auto 2.5rem",
          }}
        >
          Get instant AI-driven valuations for residential properties across{" "}
          <strong style={{ color: "#9ca3af" }}>Navi Mumbai</strong>.
          Trained on real market data with an accuracy of{" "}
          <span style={{ color: "#a5b4fc", fontWeight: 600 }}>87.1% R²</span>.
        </p>

        {/* Stats strip */}
        <div
          className="animate-fade-up-delay-3"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "0.75rem",
            marginBottom: "3.5rem",
          }}
        >
          {STATS.map((s) => (
            <div
              key={s.label}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "0.75rem",
                padding: "0.875rem 1.25rem",
                minWidth: "120px",
                textAlign: "center",
                transition: "border-color 0.2s",
              }}
            >
              <div style={{ fontSize: "1.25rem", marginBottom: "4px" }}>{s.icon}</div>
              <div style={{ fontWeight: 700, fontSize: "1.0625rem", color: "#e2e8f0" }}>
                {s.value}
              </div>
              <div style={{ fontSize: "0.725rem", color: "#6b7280", marginTop: "2px" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Prediction Form Card ───────────────────────────── */}
      <section
        style={{
          maxWidth: "760px",
          margin: "0 auto 4rem",
          padding: "0 1.5rem",
        }}
      >
        <div className="glass-card" style={{ padding: "2rem 2rem 2.5rem" }}>
          {/* Card header */}
          <div style={{ marginBottom: "2rem" }}>
            <h2
              style={{
                fontSize: "1.25rem",
                fontWeight: 700,
                color: "#f1f5f9",
                marginBottom: "0.375rem",
              }}
            >
              Property Details
            </h2>
            <p style={{ fontSize: "0.875rem", color: "#6b7280" }}>
              Adjust the sliders and options to match your property.
            </p>
          </div>
          <div className="divider" style={{ marginTop: 0 }} />
          <PredictionForm />
        </div>
      </section>

      {/* ─── Localities Strip ───────────────────────────────── */}
      <section
        style={{
          padding: "2rem 1.5rem 4rem",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: "0.75rem",
            color: "#374151",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            marginBottom: "1rem",
          }}
        >
          Supported Localities
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "0.5rem",
          }}
        >
          {LOCALITIES.map((loc) => (
            <span
              key={loc}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "999px",
                padding: "0.3rem 0.75rem",
                fontSize: "0.8125rem",
                color: "#4b5563",
              }}
            >
              {loc}
            </span>
          ))}
          <span
            style={{
              color: "#374151",
              fontSize: "0.8125rem",
              padding: "0.3rem 0.5rem",
            }}
          >
            +11 more
          </span>
        </div>
      </section>
    </div>
  );
}
