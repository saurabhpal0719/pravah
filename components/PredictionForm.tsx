"use client";

import { useState } from "react";
import { predict, PredictRequest, PredictResponse } from "@/lib/api";
import ResultCard from "./ResultCard";

const LOCATIONS = [
    "Airoli", "Belapur", "CBD Belapur", "Dronagiri", "Ghansoli",
    "Juinagar", "Kalamboli", "Kamothe", "Khanda Colony", "Kharghar",
    "Kopar Khairane", "New Panvel", "Nerul", "Panvel", "Roadpali",
    "Sanpada", "Seawoods", "Taloja", "Turbhe", "Ulwe", "Vashi",
];

interface FormState {
    location: string;
    area_sqft: number;
    bhk: number;
    bathrooms: number;
    floor: number;
    total_floors: number;
    age_of_property: number;
    parking: 0 | 1;
    lift: 0 | 1;
}

const DEFAULT_FORM: FormState = {
    location: "Kharghar",
    area_sqft: 1000,
    bhk: 2,
    bathrooms: 2,
    floor: 5,
    total_floors: 15,
    age_of_property: 5,
    parking: 1,
    lift: 1,
};

/** Label for each slider / input */
const SLIDER_CONFIG = [
    { key: "area_sqft", label: "Area", unit: "sq ft", min: 200, max: 5000, step: 50 },
    { key: "bhk", label: "BHK", unit: "bedrooms", min: 1, max: 6, step: 1 },
    { key: "bathrooms", label: "Bathrooms", unit: "", min: 1, max: 6, step: 1 },
    { key: "floor", label: "Floor No.", unit: "", min: 0, max: 60, step: 1 },
    { key: "total_floors", label: "Total Floors", unit: "", min: 1, max: 60, step: 1 },
    { key: "age_of_property", label: "Property Age", unit: "years", min: 0, max: 50, step: 1 },
] as const;

/**
 * Full prediction form with sliders, toggles, and result display.
 */
export default function PredictionForm() {
    const [form, setForm] = useState<FormState>(DEFAULT_FORM);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<PredictResponse | null>(null);
    const [error, setError] = useState<string | null>(null);

    function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
        setForm((prev) => {
            const next = { ...prev, [key]: value };
            // Keep floor <= total_floors automatically
            if (key === "total_floors" && next.floor > Number(value)) {
                next.floor = Number(value) as FormState["floor"];
            }
            return next;
        });
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const payload: PredictRequest = { ...form };
            const response = await predict(payload);
            setResult(response);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "Prediction failed. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                {/* Location dropdown */}
                <div style={{ marginBottom: "1.5rem" }}>
                    <label style={labelStyle}>
                        <span style={labelIconStyle}>📍</span>
                        Location
                    </label>
                    <select
                        className="form-input"
                        value={form.location}
                        onChange={(e) => updateField("location", e.target.value)}
                        required
                    >
                        {LOCATIONS.map((loc) => (
                            <option key={loc} value={loc}>{loc}</option>
                        ))}
                    </select>
                </div>

                {/* Sliders */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                        gap: "1.25rem",
                        marginBottom: "1.5rem",
                    }}
                >
                    {SLIDER_CONFIG.map(({ key, label, unit, min, max, step }) => (
                        <div key={key}>
                            <label style={labelStyle}>
                                {LABEL_ICONS[key]}&nbsp;{label}
                                <span
                                    style={{
                                        marginLeft: "auto",
                                        fontWeight: 700,
                                        color: "#a5b4fc",
                                        fontVariantNumeric: "tabular-nums",
                                    }}
                                >
                                    {form[key as keyof FormState].toLocaleString()}
                                    {unit ? ` ${unit}` : ""}
                                </span>
                            </label>
                            <input
                                type="range"
                                className="form-range"
                                min={min}
                                max={max}
                                step={step}
                                value={form[key as keyof FormState] as number}
                                onChange={(e) =>
                                    updateField(key as keyof FormState, Number(e.target.value) as never)
                                }
                            />
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    fontSize: "0.7rem",
                                    color: "#4b5563",
                                    marginTop: "4px",
                                }}
                            >
                                <span>{min}</span>
                                <span>{max}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Toggle switches */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "1rem",
                        marginBottom: "2rem",
                    }}
                >
                    {([
                        { key: "parking", label: "Parking", icon: "🚗" },
                        { key: "lift", label: "Lift / Elevator", icon: "🛗" },
                    ] as const).map(({ key, label, icon }) => (
                        <div
                            key={key}
                            onClick={() => updateField(key, form[key] === 1 ? 0 : 1)}
                            style={{
                                background: form[key]
                                    ? "rgba(99,102,241,0.1)"
                                    : "rgba(255,255,255,0.03)",
                                border: `1px solid ${form[key] ? "rgba(99,102,241,0.3)" : "rgba(255,255,255,0.08)"}`,
                                borderRadius: "0.75rem",
                                padding: "1rem",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                transition: "all 0.25s",
                                userSelect: "none",
                            }}
                        >
                            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                <span>{icon}</span>
                                <span
                                    style={{
                                        fontSize: "0.875rem",
                                        fontWeight: 500,
                                        color: form[key] ? "#c7d2fe" : "#9ca3af",
                                    }}
                                >
                                    {label}
                                </span>
                            </div>
                            <div className={`toggle-track ${form[key] ? "active" : ""}`}>
                                <div className="toggle-thumb" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Error message */}
                {error && (
                    <div
                        style={{
                            background: "rgba(239,68,68,0.1)",
                            border: "1px solid rgba(239,68,68,0.25)",
                            borderRadius: "0.75rem",
                            padding: "0.875rem 1rem",
                            marginBottom: "1.25rem",
                            color: "#fca5a5",
                            fontSize: "0.875rem",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                        }}
                    >
                        <span>⚠️</span>
                        <span>{error}</span>
                    </div>
                )}

                {/* Submit button */}
                <button
                    type="submit"
                    disabled={loading}
                    className="btn-gradient"
                    style={{ width: "100%", fontSize: "1.0625rem", padding: "1rem" }}
                >
                    {loading ? (
                        <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.625rem" }}>
                            <svg
                                width="18" height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                style={{ animation: "spin 0.75s linear infinite" }}
                            >
                                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                                <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="3" />
                                <path d="M12 2a10 10 0 0 1 10 10" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
                            </svg>
                            Predicting…
                        </span>
                    ) : (
                        "✦ Predict House Price"
                    )}
                </button>
            </form>

            {/* Result */}
            {result && (
                <ResultCard
                    result={result}
                    location={form.location}
                    areaSqft={form.area_sqft}
                />
            )}
        </div>
    );
}

// ──────────────────────────────────────────────
// Styles
// ──────────────────────────────────────────────

const labelStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "0.375rem",
    fontSize: "0.8125rem",
    fontWeight: 600,
    color: "#9ca3af",
    marginBottom: "0.5rem",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
};

const labelIconStyle: React.CSSProperties = {
    fontSize: "1rem",
};

const LABEL_ICONS: Record<string, string> = {
    area_sqft: "📐",
    bhk: "🛏",
    bathrooms: "🚿",
    floor: "🏢",
    total_floors: "📊",
    age_of_property: "🗓️",
};
