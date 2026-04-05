import {
  BarChart3,
  CheckCircle,
  Clock,
  Copy,
  Hash,
  Key,
  LogOut,
  Plus,
  Shield,
  Trash2,
  XCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AppHeader } from "../components/AppHeader";
import { Footer } from "../components/Footer";
import { DURATION_OPTIONS, LS_KEYS } from "../types/keys";
import type { AJCKey } from "../types/keys";
import {
  createKey,
  formatDate,
  getAllKeys,
  getKeyStatus,
  revokeKey,
  saveKeys,
} from "../utils/keyManager";

const ADMIN_PASSWORD = "CODEXARPIT";

export function AdminPage() {
  const [isAuthed, setIsAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [pwError, setPwError] = useState("");
  const [keys, setKeys] = useState<AJCKey[]>([]);
  const [selectedDuration, setSelectedDuration] = useState<
    "3days" | "7days" | "1month"
  >("3days");
  const [generatedKey, setGeneratedKey] = useState("");
  const [copiedKey, setCopiedKey] = useState("");
  const [activeTab, setActiveTab] = useState<"generate" | "keys" | "stats">(
    "generate",
  );

  useEffect(() => {
    const saved = localStorage.getItem(LS_KEYS.ADMIN_AUTH);
    if (saved === "true") setIsAuthed(true);
  }, []);

  useEffect(() => {
    if (isAuthed) setKeys(getAllKeys());
  }, [isAuthed]);

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthed(true);
      localStorage.setItem(LS_KEYS.ADMIN_AUTH, "true");
      setPwError("");
    } else {
      setPwError("Invalid password");
      toast.error("Wrong password");
    }
  };

  const handleLogout = () => {
    setIsAuthed(false);
    localStorage.removeItem(LS_KEYS.ADMIN_AUTH);
  };

  const handleGenerateKey = () => {
    const opt = DURATION_OPTIONS.find((d) => d.value === selectedDuration)!;
    const newKey = createKey(opt.value, opt.label, opt.ms);
    const current = getAllKeys();
    const updated = [newKey, ...current];
    saveKeys(updated);
    setKeys(updated);
    setGeneratedKey(newKey.key);
    toast.success(`🔑 Key generated: ${newKey.key}`);
  };

  const handleCopy = (keyStr: string) => {
    navigator.clipboard.writeText(keyStr).then(() => {
      setCopiedKey(keyStr);
      toast.success("Copied to clipboard!");
      setTimeout(() => setCopiedKey(""), 2000);
    });
  };

  const handleRevoke = (keyStr: string) => {
    revokeKey(keyStr);
    setKeys(getAllKeys());
    toast.success("Key revoked");
  };

  const activeCount = keys.filter(
    (k) => !k.isRevoked && Date.now() < k.expiresAt,
  ).length;

  const glassStyle = {
    background: "rgba(21, 26, 38, 0.85)",
    backdropFilter: "blur(20px)" as const,
    WebkitBackdropFilter: "blur(20px)" as const,
    border: "1px solid rgba(43, 49, 68, 0.8)",
    boxShadow: "0 16px 40px rgba(0,0,0,0.5)",
  };

  if (!isAuthed) {
    return (
      <div
        className="min-h-screen flex flex-col"
        style={{
          background:
            "linear-gradient(135deg, #0B0D14 0%, #0D1020 60%, #121626 100%)",
        }}
      >
        <AppHeader />
        <main className="flex-1 flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-sm"
          >
            <div className="rounded-2xl p-8" style={glassStyle}>
              <div className="flex justify-center mb-6">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{
                    background: "rgba(177, 76, 255, 0.1)",
                    border: "2px solid rgba(177, 76, 255, 0.3)",
                    boxShadow: "0 0 24px rgba(177, 76, 255, 0.2)",
                  }}
                >
                  <Shield
                    size={30}
                    style={{
                      color: "#B14CFF",
                      filter: "drop-shadow(0 0 8px rgba(177,76,255,0.6))",
                    }}
                  />
                </div>
              </div>

              <h1
                className="font-black text-center text-xl uppercase tracking-widest mb-2"
                style={{
                  color: "#F3F4F7",
                  fontFamily: "Montserrat, sans-serif",
                }}
              >
                ADMIN PANEL
              </h1>
              <p
                className="text-center text-xs mb-6"
                style={{ color: "#7B8194" }}
              >
                Enter admin password to continue
              </p>

              <div className="mb-4">
                <label htmlFor="admin-password" className="sr-only">
                  Admin Password
                </label>
                <div className="relative">
                  <Shield
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2"
                    style={{ color: "#B14CFF" }}
                  />
                  <input
                    id="admin-password"
                    type="password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setPwError("");
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleLogin();
                    }}
                    placeholder="Enter password"
                    data-ocid="admin.input"
                    className="w-full pl-10 pr-4 py-3.5 rounded-xl text-sm outline-none transition-all duration-300"
                    style={{
                      background: "rgba(177, 76, 255, 0.07)",
                      border: pwError
                        ? "1px solid rgba(255, 77, 94, 0.6)"
                        : "1px solid rgba(177, 76, 255, 0.4)",
                      color: "#F3F4F7",
                      letterSpacing: "0.1em",
                    }}
                  />
                </div>
                {pwError && (
                  <p
                    className="text-xs mt-2 ml-1"
                    data-ocid="admin.error_state"
                    style={{ color: "#FF4D5E" }}
                  >
                    ⚠ {pwError}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleLogin}
                data-ocid="admin.submit_button"
                className="w-full py-3.5 rounded-xl font-black uppercase tracking-widest text-sm transition-all duration-300 purple-btn"
                style={{
                  letterSpacing: "0.15em",
                  fontSize: "13px",
                  fontFamily: "Montserrat, sans-serif",
                }}
              >
                ENTER
              </button>
            </div>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background:
          "linear-gradient(135deg, #0B0D14 0%, #0D1020 60%, #121626 100%)",
      }}
    >
      <AppHeader />

      {/* Admin top bar */}
      <div
        className="sticky top-16 z-40"
        style={{
          background: "rgba(14, 18, 30, 0.95)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(42, 47, 64, 0.6)",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield size={16} style={{ color: "#B14CFF" }} />
            <span
              className="font-bold text-sm uppercase tracking-widest"
              style={{
                color: "#B14CFF",
                fontFamily: "Montserrat, sans-serif",
              }}
            >
              Admin Dashboard
            </span>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            data-ocid="admin.secondary_button"
            className="flex items-center gap-1.5 text-xs font-semibold uppercase px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
            style={{
              background: "rgba(255,77,94,0.1)",
              border: "1px solid rgba(255,77,94,0.3)",
              color: "#FF4D5E",
            }}
          >
            <LogOut size={12} />
            Logout
          </button>
        </div>
      </div>

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-8">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8"
        >
          <StatCard
            icon={<Hash size={20} />}
            label="Total Keys"
            value={keys.length}
            color="#F6D36B"
            bgColor="rgba(246, 211, 107, 0.1)"
            borderColor="rgba(246, 211, 107, 0.2)"
          />
          <StatCard
            icon={<CheckCircle size={20} />}
            label="Active Keys"
            value={activeCount}
            color="#3FE27A"
            bgColor="rgba(63, 226, 122, 0.1)"
            borderColor="rgba(63, 226, 122, 0.2)"
          />
          <StatCard
            icon={<XCircle size={20} />}
            label="Expired / Revoked"
            value={keys.length - activeCount}
            color="#FF4D5E"
            bgColor="rgba(255, 77, 94, 0.1)"
            borderColor="rgba(255, 77, 94, 0.2)"
          />
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {(["generate", "keys", "stats"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              data-ocid="admin.tab"
              className="px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300"
              style={{
                background:
                  activeTab === tab
                    ? "linear-gradient(135deg, #F6D36B, #D9B04C)"
                    : "rgba(43, 49, 68, 0.5)",
                color: activeTab === tab ? "#0B0D14" : "#7B8194",
                border:
                  activeTab === tab ? "none" : "1px solid rgba(43,49,68,0.8)",
              }}
            >
              {tab === "generate"
                ? "Generate Key"
                : tab === "keys"
                  ? "All Keys"
                  : "Statistics"}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "generate" && (
            <motion.div
              key="generate"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-lg"
            >
              <div className="rounded-2xl p-6" style={glassStyle}>
                <h2
                  className="font-bold text-sm uppercase tracking-widest mb-5 flex items-center gap-2"
                  style={{
                    color: "#F6D36B",
                    fontFamily: "Montserrat, sans-serif",
                  }}
                >
                  <Plus size={15} />
                  Generate New Key
                </h2>

                {/* Duration select */}
                <div className="mb-5">
                  <p
                    className="block text-xs uppercase tracking-wider mb-2"
                    style={{ color: "#7B8194" }}
                  >
                    Select Duration
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {DURATION_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setSelectedDuration(opt.value)}
                        data-ocid="admin.toggle"
                        className="py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300"
                        style={{
                          background:
                            selectedDuration === opt.value
                              ? "linear-gradient(135deg, #B14CFF, #7A2CFF)"
                              : "rgba(43, 49, 68, 0.5)",
                          color:
                            selectedDuration === opt.value ? "#fff" : "#7B8194",
                          border:
                            selectedDuration === opt.value
                              ? "1px solid rgba(177,76,255,0.5)"
                              : "1px solid rgba(43,49,68,0.8)",
                          boxShadow:
                            selectedDuration === opt.value
                              ? "0 0 12px rgba(177,76,255,0.3)"
                              : "none",
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleGenerateKey}
                  data-ocid="admin.primary_button"
                  className="w-full py-3.5 rounded-xl font-black uppercase tracking-widest text-sm gold-btn mb-5"
                  style={{
                    letterSpacing: "0.15em",
                    fontSize: "13px",
                    fontFamily: "Montserrat, sans-serif",
                  }}
                >
                  GENERATE KEY
                </button>

                {/* Generated key display */}
                {generatedKey && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    data-ocid="admin.success_state"
                    className="rounded-xl p-4"
                    style={{
                      background: "rgba(63, 226, 122, 0.08)",
                      border: "1px solid rgba(63, 226, 122, 0.3)",
                    }}
                  >
                    <p
                      className="text-xs uppercase tracking-wider mb-2"
                      style={{ color: "#3FE27A" }}
                    >
                      ✓ Key Generated Successfully
                    </p>
                    <div className="flex items-center gap-2">
                      <span
                        className="flex-1 font-mono text-sm font-bold tracking-widest truncate"
                        style={{ color: "#F3F4F7", letterSpacing: "0.1em" }}
                      >
                        {generatedKey}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(generatedKey)}
                        data-ocid="admin.save_button"
                        className="p-2 rounded-lg transition-all duration-300 hover:opacity-80"
                        style={{
                          background:
                            copiedKey === generatedKey
                              ? "rgba(63,226,122,0.2)"
                              : "rgba(246,211,107,0.1)",
                          border:
                            copiedKey === generatedKey
                              ? "1px solid rgba(63,226,122,0.4)"
                              : "1px solid rgba(246,211,107,0.3)",
                          color:
                            copiedKey === generatedKey ? "#3FE27A" : "#F6D36B",
                        }}
                      >
                        <Copy size={14} />
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === "keys" && (
            <motion.div
              key="keys"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {keys.length === 0 ? (
                <div
                  className="rounded-2xl p-12 text-center"
                  style={glassStyle}
                  data-ocid="admin.empty_state"
                >
                  <Key
                    size={40}
                    style={{ color: "#2A2F40", margin: "0 auto 16px" }}
                  />
                  <p style={{ color: "#4B5168" }}>No keys generated yet.</p>
                  <p className="text-xs mt-1" style={{ color: "#2A2F40" }}>
                    Go to Generate Key tab to create your first key.
                  </p>
                </div>
              ) : (
                <div className="rounded-2xl overflow-hidden" style={glassStyle}>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr
                          style={{
                            borderBottom: "1px solid rgba(42,47,64,0.8)",
                          }}
                        >
                          {[
                            "Key",
                            "Duration",
                            "Created",
                            "Expires",
                            "Status",
                            "Actions",
                          ].map((h) => (
                            <th
                              key={h}
                              className="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-widest"
                              style={{
                                color: "#4B5168",
                                letterSpacing: "0.12em",
                              }}
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {keys.map((key, i) => {
                          const status = getKeyStatus(key);
                          return (
                            <tr
                              key={key.key}
                              data-ocid={`admin.item.${i + 1}`}
                              style={{
                                borderBottom: "1px solid rgba(42,47,64,0.4)",
                                background:
                                  status === "active"
                                    ? "transparent"
                                    : "rgba(255,77,94,0.03)",
                              }}
                            >
                              <td className="px-4 py-3">
                                <span
                                  className="font-mono text-xs tracking-widest"
                                  style={{
                                    color: "#F3F4F7",
                                    letterSpacing: "0.08em",
                                  }}
                                >
                                  {key.key}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <span
                                  className="text-xs font-semibold px-2 py-1 rounded-full"
                                  style={{
                                    background: "rgba(177,76,255,0.1)",
                                    border: "1px solid rgba(177,76,255,0.25)",
                                    color: "#B14CFF",
                                  }}
                                >
                                  {key.durationLabel}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <span
                                  className="text-xs"
                                  style={{ color: "#7B8194" }}
                                >
                                  {formatDate(key.createdAt)}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <span
                                  className="text-xs"
                                  style={{ color: "#7B8194" }}
                                >
                                  {formatDate(key.expiresAt)}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <StatusBadge status={status} />
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => handleCopy(key.key)}
                                    data-ocid="admin.save_button"
                                    title="Copy key"
                                    className="p-1.5 rounded-lg transition-all duration-300 hover:opacity-80"
                                    style={{
                                      background:
                                        copiedKey === key.key
                                          ? "rgba(63,226,122,0.2)"
                                          : "rgba(246,211,107,0.1)",
                                      border: "1px solid rgba(246,211,107,0.2)",
                                      color:
                                        copiedKey === key.key
                                          ? "#3FE27A"
                                          : "#F6D36B",
                                    }}
                                  >
                                    <Copy size={12} />
                                  </button>
                                  {status === "active" && (
                                    <button
                                      type="button"
                                      onClick={() => handleRevoke(key.key)}
                                      data-ocid="admin.delete_button"
                                      title="Revoke key"
                                      className="p-1.5 rounded-lg transition-all duration-300 hover:opacity-80"
                                      style={{
                                        background: "rgba(255,77,94,0.1)",
                                        border: "1px solid rgba(255,77,94,0.2)",
                                        color: "#FF4D5E",
                                      }}
                                    >
                                      <Trash2 size={12} />
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === "stats" && (
            <motion.div
              key="stats"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl"
            >
              <div className="rounded-2xl p-6" style={glassStyle}>
                <div className="flex items-center gap-3 mb-4">
                  <BarChart3 size={18} style={{ color: "#F6D36B" }} />
                  <h3
                    className="font-bold text-sm uppercase tracking-wider"
                    style={{
                      color: "#F6D36B",
                      fontFamily: "Montserrat, sans-serif",
                    }}
                  >
                    Key Breakdown
                  </h3>
                </div>
                <div className="space-y-3">
                  {DURATION_OPTIONS.map((opt) => {
                    const count = keys.filter(
                      (k) => k.duration === opt.value,
                    ).length;
                    const pct =
                      keys.length > 0 ? (count / keys.length) * 100 : 0;
                    return (
                      <div key={opt.value}>
                        <div className="flex justify-between text-xs mb-1">
                          <span style={{ color: "#B7BDCC" }}>{opt.label}</span>
                          <span style={{ color: "#F6D36B" }}>{count}</span>
                        </div>
                        <div
                          className="h-2 rounded-full overflow-hidden"
                          style={{ background: "rgba(43,49,68,0.8)" }}
                        >
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${pct}%`,
                              background:
                                "linear-gradient(90deg, #F6D36B, #D9B04C)",
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl p-6" style={glassStyle}>
                <div className="flex items-center gap-3 mb-4">
                  <Clock size={18} style={{ color: "#B14CFF" }} />
                  <h3
                    className="font-bold text-sm uppercase tracking-wider"
                    style={{
                      color: "#B14CFF",
                      fontFamily: "Montserrat, sans-serif",
                    }}
                  >
                    Status Overview
                  </h3>
                </div>
                <div className="space-y-3">
                  <StatsRow label="Total" value={keys.length} color="#F3F4F7" />
                  <StatsRow
                    label="Active"
                    value={activeCount}
                    color="#3FE27A"
                  />
                  <StatsRow
                    label="Expired"
                    value={
                      keys.filter(
                        (k) => !k.isRevoked && Date.now() > k.expiresAt,
                      ).length
                    }
                    color="#F6D36B"
                  />
                  <StatsRow
                    label="Revoked"
                    value={keys.filter((k) => k.isRevoked).length}
                    color="#FF4D5E"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  color,
  bgColor,
  borderColor,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
  bgColor: string;
  borderColor: string;
}) {
  return (
    <div
      className="rounded-2xl p-5"
      style={{
        background: bgColor,
        border: `1px solid ${borderColor}`,
        backdropFilter: "blur(16px)",
      }}
    >
      <div className="flex items-center gap-3 mb-3">
        <div style={{ color }}>{icon}</div>
        <span
          className="text-xs uppercase tracking-wider"
          style={{ color: "#7B8194" }}
        >
          {label}
        </span>
      </div>
      <div
        className="font-black text-3xl"
        style={{ color, fontFamily: "Montserrat, sans-serif" }}
      >
        {value}
      </div>
    </div>
  );
}

function StatusBadge({
  status,
}: {
  status: "active" | "expired" | "revoked";
}) {
  const map = {
    active: {
      color: "#3FE27A",
      bg: "rgba(63,226,122,0.1)",
      border: "rgba(63,226,122,0.3)",
      label: "Active",
    },
    expired: {
      color: "#F6D36B",
      bg: "rgba(246,211,107,0.1)",
      border: "rgba(246,211,107,0.3)",
      label: "Expired",
    },
    revoked: {
      color: "#FF4D5E",
      bg: "rgba(255,77,94,0.1)",
      border: "rgba(255,77,94,0.3)",
      label: "Revoked",
    },
  };
  const s = map[status];
  return (
    <span
      className="text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wider"
      style={{
        background: s.bg,
        border: `1px solid ${s.border}`,
        color: s.color,
      }}
    >
      {s.label}
    </span>
  );
}

function StatsRow({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div
      className="flex items-center justify-between py-2"
      style={{ borderBottom: "1px solid rgba(43,49,68,0.4)" }}
    >
      <span className="text-xs" style={{ color: "#7B8194" }}>
        {label}
      </span>
      <span
        className="font-bold text-sm"
        style={{ color, fontFamily: "Montserrat, sans-serif" }}
      >
        {value}
      </span>
    </div>
  );
}
