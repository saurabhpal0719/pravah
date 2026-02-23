"use client";

import { FeatureImportance, FEATURE_LABELS } from "@/lib/api";

interface Props {
    features: FeatureImportance[];
}

const BAR_COLORS = [
    { from: "#6366f1", to: "#8b5cf6" },
    { from: "#8b5cf6", to: "#ec4899" },
    { from: "#06b6d4", to: "#6366f1" },
    { from: "#10b981", to: "#06b6d4" },
    { from: "#f59e0b", to: "#ef4444" },
    { from: "#ec4899", to: "#f97316" },
    { from: "#84cc16", to: "#10b981" },
    { from: "#6366f1", to: "#06b6d4" },
    { from: "#f97316", to: "#f59e0b" },
];

/**
 * Animated horizontal bar chart for feature importances.
 */
export default function FeatureImportanceChart({ features }: Props) {
    const max = Math.max(...features.map((f) => f.importance));

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
            {features.map((feature, idx) => {
                const pct = (feature.importance / max) * 100;
                const pctLabel = (feature.importance * 100).toFixed(1);
                const colors = BAR_COLORS[idx % BAR_COLORS.length];

                return (
                    <div key={feature.name}>
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginBottom: "6px",
                            }}
                        >
                            <span
                                style={{
                                    fontSize: "0.875rem",
                                    fontWeight: 500,
                                    color: "#e2e8f0",
                                }}
                            >
                                {FEATURE_LABELS[feature.name] ?? feature.name}
                            </span>
                            <span
                                style={{
                                    fontSize: "0.8125rem",
                                    fontWeight: 700,
                                    color: colors.from,
                                    fontVariantNumeric: "tabular-nums",
                                }}
                            >
                                {pctLabel}%
                            </span>
                        </div>
                        <div
                            style={{
                                height: "10px",
                                background: "rgba(255,255,255,0.06)",
                                borderRadius: "999px",
                                overflow: "hidden",
                            }}
                        >
                            <div
                                style={{
                                    height: "100%",
                                    width: `${pct}%`,
                                    background: `linear-gradient(90deg, ${colors.from}, ${colors.to})`,
                                    borderRadius: "999px",
                                    transition: `width 1.4s cubic-bezier(0.4,0,0.2,1) ${idx * 80}ms`,
                                    boxShadow: `0 0 8px ${colors.from}60`,
                                }}
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
