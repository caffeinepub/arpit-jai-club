import { useNavigate } from "@tanstack/react-router";
import { Clock, RotateCcw, TrendingDown, TrendingUp, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { AppHeader } from "../components/AppHeader";
import { Footer } from "../components/Footer";
import { LS_KEYS } from "../types/keys";
import type { PredictionRecord } from "../types/keys";
import { getActiveKey } from "../utils/keyManager";

const COOLDOWN_MS = 60000;

function getHistory(): PredictionRecord[] {
  try {
    const raw = localStorage.getItem(LS_KEYS.PREDICTION_HISTORY);
    return raw ? (JSON.parse(raw) as PredictionRecord[]) : [];
  } catch {
    return [];
  }
}

function saveHistory(records: PredictionRecord[]) {
  localStorage.setItem(
    LS_KEYS.PREDICTION_HISTORY,
    JSON.stringify(records.slice(0, 5)),
  );
}

function getCooldownRemaining(): number {
  const lastTs = localStorage.getItem(LS_KEYS.LAST_PREDICTION_TIME);
  if (!lastTs) return 0;
  const diff = COOLDOWN_MS - (Date.now() - Number.parseInt(lastTs, 10));
  return Math.max(0, diff);
}

function getLastResult(): "BIG" | "SMALL" | null {
  const r = localStorage.getItem(LS_KEYS.LAST_PREDICTION_RESULT);
  return r === "BIG" || r === "SMALL" ? r : null;
}

export function PredictPage() {
  const navigate = useNavigate();
  const [currentResult, setCurrentResult] = useState<"BIG" | "SMALL" | null>(
    getLastResult,
  );
  const [cooldownMs, setCooldownMs] = useState<number>(getCooldownRemaining);
  const [history, setHistory] = useState<PredictionRecord[]>(getHistory);
  const [isAnimating, setIsAnimating] = useState(false);
  const [svgProgress, setSvgProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Auth guard
  useEffect(() => {
    const active = getActiveKey();
    if (!active) {
      navigate({ to: "/" });
    }
  }, [navigate]);

  const startCountdown = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      const remaining = getCooldownRemaining();
      setCooldownMs(remaining);
      setSvgProgress(remaining / COOLDOWN_MS);
      if (remaining <= 0) {
        if (intervalRef.current) clearInterval(intervalRef.current);
      }
    }, 100);
  }, []);

  useEffect(() => {
    const remaining = getCooldownRemaining();
    if (remaining > 0) {
      setCooldownMs(remaining);
      setSvgProgress(remaining / COOLDOWN_MS);
      startCountdown();
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [startCountdown]);

  const handleGetPrediction = () => {
    if (cooldownMs > 0 || isAnimating) return;

    setIsAnimating(true);
    const result: "BIG" | "SMALL" = Math.random() < 0.5 ? "BIG" : "SMALL";

    setTimeout(() => {
      setCurrentResult(result);
      const now = Date.now();
      localStorage.setItem(LS_KEYS.LAST_PREDICTION_TIME, String(now));
      localStorage.setItem(LS_KEYS.LAST_PREDICTION_RESULT, result);

      const newRecord: PredictionRecord = { result, timestamp: now };
      const newHistory = [newRecord, ...history].slice(0, 5);
      setHistory(newHistory);
      saveHistory(newHistory);

      setCooldownMs(COOLDOWN_MS);
      setSvgProgress(1);
      startCountdown();
      setIsAnimating(false);

      toast.success(`🎯 Prediction: ${result}!`, { duration: 3000 });
    }, 800);
  };

  const cooldownSec = Math.ceil(cooldownMs / 1000);
  const canPredict = cooldownMs <= 0 && !isAnimating;

  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const strokeDash = circumference * (1 - svgProgress);

  const activeKey = getActiveKey();

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background:
          "linear-gradient(135deg, #0B0D14 0%, #0D1020 60%, #121626 100%)",
      }}
    >
      <AppHeader showAdminLink showLogout />

      <main className="flex-1 flex flex-col items-center px-4 py-8 gap-8">
        {/* Active key info */}
        {activeKey && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-2 text-xs px-4 py-2 rounded-full"
            style={{
              background: "rgba(43, 49, 68, 0.6)",
              border: "1px solid rgba(63, 226, 122, 0.2)",
              color: "#3FE27A",
            }}
          >
            <span style={{ color: "#7B8194" }}>KEY:</span>
            <span className="font-mono tracking-wider">{activeKey.key}</span>
            <span style={{ color: "#7B8194" }}>·</span>
            <span>{activeKey.durationLabel}</span>
          </motion.div>
        )}

        {/* Hero prediction ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="relative w-56 h-56 flex items-center justify-center">
            {/* Background ring */}
            <svg
              aria-hidden="true"
              className="absolute inset-0 spin-slow"
              viewBox="0 0 220 220"
              style={{ opacity: 0.15 }}
            >
              <circle
                cx="110"
                cy="110"
                r="100"
                fill="none"
                stroke="#F6D36B"
                strokeWidth="2"
                strokeDasharray="8 6"
              />
            </svg>

            {/* Progress ring */}
            <svg
              aria-hidden="true"
              className="absolute inset-0 -rotate-90"
              viewBox="0 0 220 220"
            >
              <circle
                cx="110"
                cy="110"
                r={radius}
                fill="none"
                stroke="rgba(43,49,68,0.6)"
                strokeWidth="8"
              />
              <circle
                cx="110"
                cy="110"
                r={radius}
                fill="none"
                stroke={cooldownMs > 0 ? "#B14CFF" : "#F6D36B"}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDash}
                style={{
                  transition: "stroke-dashoffset 0.1s linear, stroke 0.5s ease",
                  filter:
                    cooldownMs > 0
                      ? "drop-shadow(0 0 8px rgba(177,76,255,0.6))"
                      : "drop-shadow(0 0 8px rgba(246,211,107,0.6))",
                }}
              />
            </svg>

            {/* Center content */}
            <div className="relative z-10 flex flex-col items-center justify-center">
              {cooldownMs > 0 ? (
                <>
                  <Clock
                    size={20}
                    style={{ color: "#B14CFF" }}
                    className="mb-1"
                  />
                  <span
                    className="font-black text-3xl countdown-pulse"
                    style={{
                      color: "#B14CFF",
                      fontFamily: "Montserrat, sans-serif",
                    }}
                  >
                    {cooldownSec}s
                  </span>
                  <span
                    className="text-xs uppercase tracking-wider"
                    style={{ color: "#7B8194" }}
                  >
                    wait
                  </span>
                </>
              ) : isAnimating ? (
                <div
                  className="w-10 h-10 rounded-full animate-spin"
                  style={{
                    border: "3px solid #F6D36B",
                    borderTopColor: "transparent",
                  }}
                />
              ) : (
                <>
                  <Zap
                    size={22}
                    style={{
                      color: "#F6D36B",
                      filter: "drop-shadow(0 0 6px rgba(246,211,107,0.7))",
                    }}
                    className="mb-1"
                  />
                  <span
                    className="font-black text-sm uppercase tracking-widest"
                    style={{
                      color: "#F6D36B",
                      fontFamily: "Montserrat, sans-serif",
                    }}
                  >
                    READY
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Big/Small result */}
          <AnimatePresence mode="wait">
            {currentResult ? (
              <motion.div
                key={currentResult}
                initial={{ opacity: 0, scale: 0.6, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.2, y: -10 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="text-center"
              >
                <div
                  className="font-black uppercase leading-none result-glow"
                  style={{
                    fontSize: "clamp(64px, 15vw, 96px)",
                    background:
                      currentResult === "BIG"
                        ? "linear-gradient(135deg, #F6D36B 0%, #D9B04C 50%, #A77B22 100%)"
                        : "linear-gradient(135deg, #C87FFF 0%, #B14CFF 50%, #7A2CFF 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    fontFamily: "Montserrat, sans-serif",
                  }}
                >
                  {currentResult}
                </div>
                <div
                  className="flex items-center justify-center gap-2 mt-2 text-sm font-semibold uppercase tracking-wider"
                  style={{
                    color: currentResult === "BIG" ? "#3FE27A" : "#FF4D5E",
                  }}
                >
                  {currentResult === "BIG" ? (
                    <TrendingUp size={16} />
                  ) : (
                    <TrendingDown size={16} />
                  )}
                  {currentResult === "BIG" ? "Trending Up" : "Trending Down"}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center"
              >
                <div
                  className="font-black uppercase leading-none"
                  style={{
                    fontSize: "clamp(40px, 10vw, 72px)",
                    color: "rgba(43, 49, 68, 0.8)",
                    fontFamily: "Montserrat, sans-serif",
                  }}
                >
                  ???
                </div>
                <p className="text-sm mt-2" style={{ color: "#4B5168" }}>
                  Press GET PREDICTION to reveal
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Get prediction button */}
          <button
            type="button"
            onClick={handleGetPrediction}
            disabled={!canPredict}
            data-ocid="predict.primary_button"
            className="px-8 py-4 rounded-xl font-black uppercase tracking-widest text-sm transition-all duration-300 flex items-center gap-3"
            style={{
              background: canPredict
                ? "linear-gradient(135deg, #F6D36B, #D9B04C, #A77B22)"
                : "rgba(43, 49, 68, 0.6)",
              color: canPredict ? "#0B0D14" : "#4B5168",
              boxShadow: canPredict
                ? "0 0 24px rgba(246, 211, 107, 0.4), 0 8px 24px rgba(0,0,0,0.4)"
                : "none",
              cursor: canPredict ? "pointer" : "not-allowed",
              letterSpacing: "0.12em",
              border: canPredict ? "none" : "1px solid rgba(43,49,68,0.8)",
              fontFamily: "Montserrat, sans-serif",
            }}
          >
            {cooldownMs > 0 ? (
              <>
                <Clock size={16} />
                WAIT {cooldownSec}s
              </>
            ) : isAnimating ? (
              <>
                <div className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                PREDICTING...
              </>
            ) : (
              <>
                <Zap size={16} />
                GET PREDICTION
              </>
            )}
          </button>
        </motion.div>

        {/* History */}
        {history.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="w-full max-w-md"
          >
            <div
              className="rounded-2xl p-5"
              style={{
                background: "rgba(21, 26, 38, 0.82)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                border: "1px solid rgba(43, 49, 68, 0.8)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <RotateCcw size={14} style={{ color: "#7B8194" }} />
                <h3
                  className="font-bold text-xs uppercase tracking-widest"
                  style={{
                    color: "#7B8194",
                    letterSpacing: "0.15em",
                    fontFamily: "Montserrat, sans-serif",
                  }}
                >
                  Recent Predictions
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {history.map((rec, i) => (
                  <div
                    key={rec.timestamp}
                    data-ocid={`predict.item.${i + 1}`}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider"
                    style={{
                      fontFamily: "Montserrat, sans-serif",
                      background:
                        rec.result === "BIG"
                          ? "rgba(246, 211, 107, 0.12)"
                          : "rgba(177, 76, 255, 0.12)",
                      border:
                        rec.result === "BIG"
                          ? "1px solid rgba(246, 211, 107, 0.3)"
                          : "1px solid rgba(177, 76, 255, 0.3)",
                      color: rec.result === "BIG" ? "#F6D36B" : "#B14CFF",
                    }}
                  >
                    {rec.result === "BIG" ? (
                      <TrendingUp size={11} />
                    ) : (
                      <TrendingDown size={11} />
                    )}
                    {rec.result}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Info card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="w-full max-w-md"
        >
          <div
            className="rounded-2xl p-5"
            style={{
              background: "rgba(21, 26, 38, 0.6)",
              border: "1px solid rgba(43, 49, 68, 0.5)",
            }}
          >
            <div className="flex items-start gap-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{
                  background: "rgba(246, 211, 107, 0.1)",
                  border: "1px solid rgba(246, 211, 107, 0.2)",
                }}
              >
                <Zap size={14} style={{ color: "#F6D36B" }} />
              </div>
              <div>
                <p
                  className="text-xs font-bold uppercase tracking-wider mb-1"
                  style={{ color: "#F6D36B" }}
                >
                  How It Works
                </p>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "#7B8194" }}
                >
                  Get one prediction every 60 seconds. The signal will show BIG
                  or SMALL. Wait for the countdown to complete before requesting
                  a new prediction.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
