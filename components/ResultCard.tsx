"use client";

import { PredictResponse } from "@/lib/api";

interface ResultCardProps {
    result: PredictResponse;
    location: string;
    areaSqft: number;
}

/**
 * Animated result card that displays the predicted house price,
 * confidence interval, and price per square foot.
 */
export default function ResultCard({
    result,
    location,
    areaSqft,
}: ResultCardProps) {
    return (
        <div
            className="glass-card price-reveal pulse-glow"
            style={{ padding: "2rem", marginTop: "1.5rem" }}
        >
            {/* Header */}
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    marginBottom: "1.5rem",
                }}
            >
                <div
                    style={{
                        width: "42px",
                        height: "42px",
                        borderRadius: "12px",
                        background: "linear-gradient(135deg, #10b981, #059669)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "20px",
                        flexShrink: 0,
                    }}
                >
                    ✓
                </div>
                <div>
                    <p style={{ fontSize: "0.8125rem", color: "#6b7280", marginBottom: "2px" }}>
                        Estimated Market Value
                    </p>
                    <p style={{ fontSize: "0.9rem", color: "#9ca3af" }}>
                        {location} · {areaSqft.toLocaleString()} sq ft
                    </p>
                </div>
            </div>

            {/* Main price */}
            <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
                <p
                    className="gradient-text"
                    style={{
                        fontSize: "clamp(2rem, 6vw, 3.25rem)",
                        fontWeight: 800,
                        letterSpacing: "-0.03em",
                        lineHeight: 1.1,
                    }}
                >
                    {result.formatted_price}
                </p>
                <p
                    style={{
                        marginTop: "0.5rem",
                        fontSize: "0.875rem",
                        color: "#6b7280",
                    }}
                >
                    ±15% Confidence Range
                </p>
            </div>

            {/* Confidence range bar */}
            <div
                style={{
                    background: "rgba(255,255,255,0.04)",
                    borderRadius: "0.75rem",
                    padding: "1rem 1.25rem",
                    marginBottom: "1.25rem",
                    border: "1px solid rgba(255,255,255,0.06)",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "0.625rem",
                    }}
                >
                    <span style={{ fontSize: "0.8rem", color: "#6b7280" }}>Lower Bound</span>
                    <span style={{ fontSize: "0.8rem", color: "#6b7280" }}>Upper Bound</span>
                </div>
                <div
                    style={{
                        position: "relative",
                        height: "6px",
                        background: "rgba(255,255,255,0.08)",
                        borderRadius: "999px",
                        marginBottom: "0.625rem",
                    }}
                >
                    {/* Range fill — full width since it's min→max */}
                    <div
                        style={{
                            position: "absolute",
                            left: "0%",
                            right: "0%",
                            height: "100%",
                            borderRadius: "999px",
                            background: "linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899)",
                        }}
                    />
                    {/* Centre point (predicted) */}
                    <div
                        style={{
                            position: "absolute",
                            left: "50%",
                            top: "50%",
                            transform: "translate(-50%,-50%)",
                            width: "14px",
                            height: "14px",
                            background: "#fff",
                            borderRadius: "50%",
                            border: "3px solid #8b5cf6",
                            boxShadow: "0 0 8px rgba(139,92,246,0.7)",
                        }}
                    />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span
                        style={{ fontWeight: 600, fontSize: "0.9375rem", color: "#e2e8f0" }}
                    >
                        {result.formatted_low}
                    </span>
                    <span
                        style={{ fontWeight: 600, fontSize: "0.9375rem", color: "#e2e8f0" }}
                    >
                        {result.formatted_high}
                    </span>
                </div>
            </div>

            {/* Stats row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div
                    style={{
                        background: "rgba(99,102,241,0.08)",
                        border: "1px solid rgba(99,102,241,0.2)",
                        borderRadius: "0.75rem",
                        padding: "0.875rem",
                        textAlign: "center",
                    }}
                >
                    <p style={{ fontSize: "0.75rem", color: "#6b7280", marginBottom: "4px" }}>
                        Price / sq ft
                    </p>
                    <p style={{ fontWeight: 700, fontSize: "1.125rem", color: "#a5b4fc" }}>
                        ₹{result.price_per_sqft.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
                    </p>
                </div>
                <div
                    style={{
                        background: "rgba(16,185,129,0.08)",
                        border: "1px solid rgba(16,185,129,0.2)",
                        borderRadius: "0.75rem",
                        padding: "0.875rem",
                        textAlign: "center",
                    }}
                >
                    <p style={{ fontSize: "0.75rem", color: "#6b7280", marginBottom: "4px" }}>
                        Model Accuracy
                    </p>
                    <p style={{ fontWeight: 700, fontSize: "1.125rem", color: "#6ee7b7" }}>
                        87.1% R²
                    </p>
                </div>
            </div>

            {/* Disclaimer */}
            <p
                style={{
                    marginTop: "1.25rem",
                    fontSize: "0.75rem",
                    color: "#4b5563",
                    textAlign: "center",
                    lineHeight: 1.5,
                }}
            >
                Estimates are based on ML predictions from 2,450 Navi Mumbai properties.
                Actual prices may vary based on market conditions.
            </p>
        </div>
    );
}
