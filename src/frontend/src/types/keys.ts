export interface AJCKey {
  key: string;
  duration: "3days" | "7days" | "1month";
  durationLabel: string;
  durationMs: number;
  createdAt: number;
  expiresAt: number;
  isRevoked: boolean;
}

export interface PredictionRecord {
  result: "BIG" | "SMALL";
  timestamp: number;
}

export const DURATION_OPTIONS = [
  { value: "3days" as const, label: "3 Days", ms: 259200000 },
  { value: "7days" as const, label: "7 Days", ms: 604800000 },
  { value: "1month" as const, label: "1 Month", ms: 2592000000 },
];

export const LS_KEYS = {
  AJC_KEYS: "ajc_keys",
  ACTIVE_KEY: "ajc_active_key",
  LAST_PREDICTION_TIME: "ajc_last_prediction_time",
  LAST_PREDICTION_RESULT: "ajc_last_prediction_result",
  PREDICTION_HISTORY: "ajc_prediction_history",
  ADMIN_AUTH: "ajc_admin_auth",
} as const;
