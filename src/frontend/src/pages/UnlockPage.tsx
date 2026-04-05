import { useNavigate } from "@tanstack/react-router";
import { Crown, ExternalLink, Key, MessageCircle, Unlock } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Footer } from "../components/Footer";
import { ParticleBackground } from "../components/ParticleBackground";
import { getActiveKey, setActiveKey, validateKey } from "../utils/keyManager";

export function UnlockPage() {
  const navigate = useNavigate();
  const [keyInput, setKeyInput] = useState("");
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const active = getActiveKey();
    if (active) {
      navigate({ to: "/predict" });
    }
  }, [navigate]);

  const handleUnlock = async () => {
    if (!keyInput.trim()) {
      setError("Please enter your access key");
      return;
    }
    setIsUnlocking(true);
    setError("");

    await new Promise((r) => setTimeout(r, 600));

    const result = validateKey(keyInput.trim().toUpperCase());
    if (result.valid && result.key) {
      setActiveKey(result.key.key);
      toast.success("🎉 Access granted! Welcome to ARPIT JAI CLUB");
      navigate({ to: "/predict" });
    } else {
      setError(result.reason || "Invalid key");
      toast.error(`❌ ${result.reason || "Invalid key"}`);
    }
    setIsUnlocking(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleUnlock();
  };

  const telegramUrl =
    "https://t.me/arpitsingh9950?text=I%20AM%20ALREADY%20REGISTERED%20AND%20DEPOSIT%20GIVE%20ME%20MY%20KEY%20FAST%20%F0%9F%98%8B";

  const registerUrl =
    "https://www.jaiclub03.com/#/register?invitationCode=34115571835";

  return (
    <div
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0B0D14 0%, #0D1020 60%, #121626 100%)",
      }}
    >
      {/* Hero background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            "url('/assets/generated/ajc-hero-bg.dim_1920x1080.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.25,
        }}
      />

      {/* Particle layer */}
      <div className="absolute inset-0 z-0">
        <ParticleBackground />
      </div>

      {/* Radial vignette */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(11,13,20,0.7) 100%)",
        }}
      />

      {/* Top bar */}
      <header
        className="relative z-20 w-full px-6 py-4 flex items-center justify-between"
        style={{
          background: "rgba(14, 18, 30, 0.75)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(42,47,64,0.6)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold"
            style={{
              background: "linear-gradient(135deg, #F6D36B, #D9B04C, #A77B22)",
              boxShadow: "0 0 16px rgba(246, 211, 107, 0.5)",
              color: "#0B0D14",
              fontFamily: "Montserrat, sans-serif",
            }}
          >
            AJC
          </div>
          <span
            className="font-bold text-sm uppercase tracking-widest hidden sm:block"
            style={{
              color: "#F6D36B",
              letterSpacing: "0.15em",
              fontFamily: "Montserrat, sans-serif",
            }}
          >
            ARPIT JAI CLUB
          </span>
        </div>
        <a
          href="/admin"
          className="text-xs px-3 py-1.5 rounded-lg transition-all duration-300 font-semibold uppercase tracking-wider"
          style={{
            background: "rgba(177,76,255,0.1)",
            border: "1px solid rgba(177,76,255,0.3)",
            color: "#B14CFF",
          }}
        >
          Admin
        </a>
      </header>

      {/* Main content */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full max-w-md"
        >
          {/* Glass card */}
          <div
            className="rounded-2xl p-8"
            style={{
              background: "rgba(21, 26, 38, 0.88)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              border: "1px solid rgba(43, 49, 68, 0.8)",
              boxShadow:
                "0 24px 60px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.04)",
            }}
          >
            {/* Crown icon */}
            <div className="flex justify-center mb-6">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                  background: "rgba(246, 211, 107, 0.1)",
                  border: "2px solid rgba(246, 211, 107, 0.3)",
                  boxShadow: "0 0 24px rgba(246, 211, 107, 0.2)",
                }}
              >
                <Crown
                  size={30}
                  style={{
                    color: "#F6D36B",
                    filter: "drop-shadow(0 0 8px rgba(246,211,107,0.6))",
                  }}
                />
              </div>
            </div>

            {/* Heading */}
            <h1
              className="font-black text-center text-2xl sm:text-3xl uppercase tracking-tight mb-2 shimmer-text"
              style={{
                lineHeight: 1.15,
                fontFamily: "Montserrat, sans-serif",
              }}
            >
              UNLOCK EXCLUSIVE
              <br />
              PREDICTIONS
            </h1>

            <p
              className="text-center text-sm mb-8"
              style={{ color: "#7B8194", letterSpacing: "0.03em" }}
            >
              Enter your secret key to access real-time
              <br />
              Big / Small prediction signals
            </p>

            {/* Key input */}
            <div className="mb-4">
              <div className="relative">
                <Key
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2"
                  style={{ color: "#B14CFF" }}
                />
                <input
                  type="text"
                  value={keyInput}
                  onChange={(e) => {
                    setKeyInput(e.target.value.toUpperCase());
                    setError("");
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="ENTER YOUR KEY (e.g. AJC-XXXXXXXXXXXXXXXX)"
                  data-ocid="unlock.input"
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl text-sm font-mono outline-none transition-all duration-300"
                  style={{
                    background: "rgba(177, 76, 255, 0.07)",
                    border: error
                      ? "1px solid rgba(255, 77, 94, 0.6)"
                      : "1px solid rgba(177, 76, 255, 0.4)",
                    color: "#F3F4F7",
                    boxShadow: error
                      ? "0 0 12px rgba(255,77,94,0.15)"
                      : "0 0 12px rgba(177,76,255,0.15)",
                    letterSpacing: "0.08em",
                  }}
                />
              </div>
              {error && (
                <p
                  className="text-xs mt-2 ml-1"
                  data-ocid="unlock.error_state"
                  style={{ color: "#FF4D5E" }}
                >
                  ⚠ {error}
                </p>
              )}
            </div>

            {/* Unlock button */}
            <button
              type="button"
              onClick={handleUnlock}
              disabled={isUnlocking}
              data-ocid="unlock.submit_button"
              className="w-full py-3.5 rounded-xl font-black uppercase tracking-widest text-sm mb-5 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed gold-btn"
              style={{
                fontSize: "13px",
                letterSpacing: "0.15em",
                fontFamily: "Montserrat, sans-serif",
              }}
            >
              {isUnlocking ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                  VERIFYING...
                </>
              ) : (
                <>
                  <Unlock size={15} />
                  UNLOCK ACCESS
                </>
              )}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex-1 neon-divider" />
              <span className="text-xs" style={{ color: "#4B5168" }}>
                GET YOUR KEY
              </span>
              <div className="flex-1 neon-divider" />
            </div>

            {/* Register button */}
            <a
              href={registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="unlock.primary_button"
              className="w-full py-4 rounded-xl font-black uppercase text-center block transition-all duration-300 gold-btn mb-3 flex items-center justify-center gap-2"
              style={{
                fontSize: "11px",
                letterSpacing: "0.1em",
                lineHeight: 1.4,
                textDecoration: "none",
                textAlign: "center",
                fontFamily: "Montserrat, sans-serif",
              }}
            >
              <ExternalLink size={14} />
              REGISTER AND DEPOSIT 200rs TO GET KEY
            </a>

            {/* Telegram button */}
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="unlock.secondary_button"
              className="w-full py-3 rounded-xl text-center block transition-all duration-300 purple-btn flex items-center justify-center gap-2"
              style={{
                fontSize: "10px",
                letterSpacing: "0.07em",
                textDecoration: "none",
                fontWeight: 700,
                textAlign: "center",
              }}
            >
              <MessageCircle size={14} />
              ID CREATE OR DEPOSIT DONE GIVE ME MY KEY
            </a>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
