/**
 * Typed API client for the Navi Mumbai House Price Prediction backend.
 *
 * All functions read the base URL from the `NEXT_PUBLIC_API_URL` environment
 * variable, which is set to the FastAPI service deployed on Render.
 */

const BASE_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// ---------------------------------------------------------------------------
// Request / Response types (mirrors backend Pydantic schemas)
// ---------------------------------------------------------------------------

export interface PredictRequest {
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

export interface PredictResponse {
    predicted_price: number;
    formatted_price: string;
    price_low: number;
    price_high: number;
    formatted_low: string;
    formatted_high: string;
    price_per_sqft: number;
}

export interface FeatureImportance {
    name: string;
    importance: number;
}

export interface ModelMetrics {
    r2_score: number;
    mse: number;
    rmse: number;
    mae: number;
}

export interface ModelInfoResponse {
    model_name: string;
    task_type: string;
    metrics: ModelMetrics;
    feature_importance: FeatureImportance[];
    dataset_rows: number;
    features: string[];
}

export interface HealthResponse {
    status: string;
    model_loaded: boolean;
    version: string;
}

// ---------------------------------------------------------------------------
// API functions
// ---------------------------------------------------------------------------

/**
 * Sends property features to the backend and returns the predicted price.
 *
 * @param data - Property feature values from the prediction form.
 * @returns Predicted price response with formatted strings.
 */
export async function predict(data: PredictRequest): Promise<PredictResponse> {
    const res = await fetch(`${BASE_URL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        const error = await res.json().catch(() => ({ detail: "Unknown error" }));
        throw new Error(error.detail || `HTTP ${res.status}`);
    }

    return res.json();
}

/**
 * Fetches model metadata including evaluation metrics and feature importances.
 *
 * @returns Model info response with algorithm name, metrics, and importances.
 */
export async function getModelInfo(): Promise<ModelInfoResponse> {
    const res = await fetch(`${BASE_URL}/model-info`, {
        next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!res.ok) {
        throw new Error(`Failed to fetch model info: HTTP ${res.status}`);
    }

    return res.json();
}

/**
 * Checks the health of the backend service.
 *
 * @returns Health status response.
 */
export async function checkHealth(): Promise<HealthResponse> {
    const res = await fetch(`${BASE_URL}/health`);
    if (!res.ok) throw new Error("Backend unavailable");
    return res.json();
}

/** Display-friendly labels for each feature name. */
export const FEATURE_LABELS: Record<string, string> = {
    area_sqft: "Area (sq ft)",
    age_of_property: "Age of Property",
    bhk: "BHK",
    floor: "Floor",
    total_floors: "Total Floors",
    location: "Location",
    bathrooms: "Bathrooms",
    lift: "Lift",
    parking: "Parking",
};
