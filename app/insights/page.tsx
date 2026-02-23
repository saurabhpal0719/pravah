import { getModelInfo } from "@/lib/api";
import FeatureImportanceChart from "@/components/FeatureImportanceChart";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Model Insights | Navi Mumbai House Price Predictor",
    description:
        "Explore how the Gradient Boosting ML model predicts Navi Mumbai house prices — feature importances, evaluation metrics, and dataset statistics.",
};

const MODEL_COMPARISON = [
    { name: "Gradient Boosting", r2: "87.1%", mae: "₹23.1L", rmse: "₹31.1L", active: true },
    { name: "Neural Network (MLP)", r2: "83.9%", mae: "₹26.0L", rmse: "₹34.7L", active: false },
    { name: "Random Forest", r2: "50.2%", mae: "₹44.1L", rmse: "₹61.0L", active: false },
];

/**
 * Model Insights page — server component that fetches model info at request time.
 */
export default async function InsightsPage() {
    let modelInfo;
    try {
        modelInfo = await getModelInfo();
    } catch {
        modelInfo = null;
    }

    const features = modelInfo?.feature_importance ?? [
        { name: "area_sqft", importance: 0.6179 },
        { name: "age_of_property", importance: 0.1088 },
        { name: "bhk", importance: 0.0988 },
        { name: "floor", importance: 0.0581 },
        { name: "total_floors", importance: 0.0508 },
        { name: "location", importance: 0.0391 },
        { name: "bathrooms", importance: 0.0161 },
        { name: "lift", importance: 0.0071 },
        { name: "parking", importance: 0.0034 },
    ];

    return (
        <div
            className="bg-animated-gradient"
            style={{ minHeight: "calc(100vh - 64px)", padding: "3rem 1.5rem 5rem" }}
        >
            <div style={{ maxWidth: "900px", margin: "0 auto" }}>
                {/* Page header */}
                <div
                    className="animate-fade-up"
                    style={{ textAlign: "center", marginBottom: "3rem" }}
                >
                    <span className="stat-badge" style={{ marginBottom: "1rem", display: "inline-flex" }}>
                        <span style={{ fontSize: "0.7rem" }}>🔬</span>
                        Model Transparency
                    </span>
                    <h1
                        style={{
                            fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
                            fontWeight: 800,
                            letterSpacing: "-0.03em",
                            marginBottom: "0.875rem",
                        }}
                    >
                        <span className="gradient-text">Model Insights</span>
                    </h1>
                    <p style={{ fontSize: "1rem", color: "#6b7280", maxWidth: "480px", margin: "0 auto" }}>
                        Understand how the AI model makes predictions and which property
                        features drive house prices in Navi Mumbai.
                    </p>
                </div>

                {/* Metrics row */}
                <div
                    className="animate-fade-up-delay-1"
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                        gap: "1rem",
                        marginBottom: "2rem",
                    }}
                >
                    {[
                        { label: "R² Score", value: "0.871", sub: "Coefficient of Determination", color: "#6366f1" },
                        { label: "MAE", value: "₹23.1L", sub: "Mean Absolute Error", color: "#8b5cf6" },
                        { label: "RMSE", value: "₹31.1L", sub: "Root Mean Squared Error", color: "#ec4899" },
                        { label: "Training Data", value: "2,450", sub: "Navi Mumbai properties", color: "#10b981" },
                    ].map((m) => (
                        <div
                            key={m.label}
                            className="glass-card"
                            style={{ padding: "1.25rem", textAlign: "center" }}
                        >
                            <div
                                style={{
                                    fontSize: "1.625rem",
                                    fontWeight: 800,
                                    color: m.color,
                                    letterSpacing: "-0.02em",
                                    marginBottom: "4px",
                                }}
                            >
                                {m.value}
                            </div>
                            <div style={{ fontWeight: 600, fontSize: "0.875rem", color: "#e2e8f0" }}>
                                {m.label}
                            </div>
                            <div style={{ fontSize: "0.75rem", color: "#6b7280", marginTop: "2px" }}>
                                {m.sub}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Two-column layout */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
                        gap: "1.5rem",
                        marginBottom: "1.5rem",
                    }}
                >
                    {/* Feature importance */}
                    <div className="glass-card animate-fade-up-delay-2" style={{ padding: "1.75rem" }}>
                        <h2
                            style={{
                                fontSize: "1.0625rem",
                                fontWeight: 700,
                                color: "#f1f5f9",
                                marginBottom: "0.25rem",
                            }}
                        >
                            Feature Importance
                        </h2>
                        <p style={{ fontSize: "0.8125rem", color: "#6b7280", marginBottom: "1.5rem" }}>
                            Relative contribution of each feature to the model's predictions.
                        </p>
                        <FeatureImportanceChart features={features} />
                    </div>

                    {/* Model comparison */}
                    <div className="glass-card animate-fade-up-delay-3" style={{ padding: "1.75rem" }}>
                        <h2
                            style={{
                                fontSize: "1.0625rem",
                                fontWeight: 700,
                                color: "#f1f5f9",
                                marginBottom: "0.25rem",
                            }}
                        >
                            Model Comparison
                        </h2>
                        <p style={{ fontSize: "0.8125rem", color: "#6b7280", marginBottom: "1.5rem" }}>
                            Three algorithms were trained. Gradient Boosting won.
                        </p>

                        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                            {MODEL_COMPARISON.map((m) => (
                                <div
                                    key={m.name}
                                    style={{
                                        background: m.active
                                            ? "rgba(99,102,241,0.1)"
                                            : "rgba(255,255,255,0.03)",
                                        border: m.active
                                            ? "1px solid rgba(99,102,241,0.3)"
                                            : "1px solid rgba(255,255,255,0.06)",
                                        borderRadius: "0.75rem",
                                        padding: "0.875rem 1rem",
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                    }}
                                >
                                    <div>
                                        <div
                                            style={{
                                                fontWeight: 600,
                                                fontSize: "0.875rem",
                                                color: m.active ? "#c7d2fe" : "#9ca3af",
                                                display: "flex",
                                                alignItems: "center",
                                                gap: "0.5rem",
                                            }}
                                        >
                                            {m.active && (
                                                <span
                                                    style={{
                                                        background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
                                                        color: "#fff",
                                                        fontSize: "0.625rem",
                                                        fontWeight: 700,
                                                        padding: "2px 6px",
                                                        borderRadius: "999px",
                                                    }}
                                                >
                                                    BEST
                                                </span>
                                            )}
                                            {m.name}
                                        </div>
                                        <div
                                            style={{ fontSize: "0.75rem", color: "#6b7280", marginTop: "2px" }}
                                        >
                                            MAE {m.mae} · RMSE {m.rmse}
                                        </div>
                                    </div>
                                    <div
                                        style={{
                                            fontWeight: 800,
                                            fontSize: "1.0625rem",
                                            color: m.active ? "#a5b4fc" : "#4b5563",
                                        }}
                                    >
                                        {m.r2}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Dataset & architecture cards */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                        gap: "1rem",
                    }}
                >
                    <div className="glass-card" style={{ padding: "1.5rem" }}>
                        <h3
                            style={{
                                fontSize: "0.9375rem",
                                fontWeight: 700,
                                color: "#f1f5f9",
                                marginBottom: "1rem",
                            }}
                        >
                            📊 Dataset Info
                        </h3>
                        {[
                            ["Source", "Navi Mumbai Real Estate"],
                            ["Rows", "2,450 properties"],
                            ["Features", "9 input features"],
                            ["Target", "Actual Sale Price (INR)"],
                            ["Train / Test", "80% / 20%"],
                        ].map(([k, v]) => (
                            <div
                                key={k}
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    padding: "0.5rem 0",
                                    borderBottom: "1px solid rgba(255,255,255,0.05)",
                                }}
                            >
                                <span style={{ fontSize: "0.8125rem", color: "#6b7280" }}>{k}</span>
                                <span style={{ fontSize: "0.8125rem", color: "#e2e8f0", fontWeight: 500 }}>
                                    {v}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="glass-card" style={{ padding: "1.5rem" }}>
                        <h3
                            style={{
                                fontSize: "0.9375rem",
                                fontWeight: 700,
                                color: "#f1f5f9",
                                marginBottom: "1rem",
                            }}
                        >
                            ⚙️ Model Architecture
                        </h3>
                        {[
                            ["Algorithm", "Gradient Boosting"],
                            ["Estimators", "100 trees"],
                            ["Learning Rate", "0.01"],
                            ["Encoding", "Label + Standard Scaler"],
                            ["Training Time", "~12.6 seconds"],
                        ].map(([k, v]) => (
                            <div
                                key={k}
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    padding: "0.5rem 0",
                                    borderBottom: "1px solid rgba(255,255,255,0.05)",
                                }}
                            >
                                <span style={{ fontSize: "0.8125rem", color: "#6b7280" }}>{k}</span>
                                <span style={{ fontSize: "0.8125rem", color: "#e2e8f0", fontWeight: 500 }}>
                                    {v}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
