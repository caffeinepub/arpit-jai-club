import { Link, useNavigate } from "@tanstack/react-router";
import { LogOut, Shield } from "lucide-react";
import { LS_KEYS } from "../types/keys";
import {
  clearActiveKey,
  formatExpiry,
  getActiveKey,
} from "../utils/keyManager";

interface AppHeaderProps {
  showAdminLink?: boolean;
  showLogout?: boolean;
}

export function AppHeader({
  showAdminLink = false,
  showLogout = false,
}: AppHeaderProps) {
  const navigate = useNavigate();
  const activeKey = getActiveKey();

  const handleLogout = () => {
    clearActiveKey();
    navigate({ to: "/" });
  };

  // suppress unused warning
  void LS_KEYS;

  return (
    <header
      style={{
        background: "rgba(20, 24, 36, 0.92)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(42, 47, 64, 0.8)",
      }}
      className="sticky top-0 z-50 w-full"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 group"
          data-ocid="nav.link"
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #F6D36B, #D9B04C, #A77B22)",
              boxShadow: "0 0 16px rgba(246, 211, 107, 0.45)",
              fontWeight: 900,
              fontSize: "12px",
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
              letterSpacing: "0.18em",
              fontFamily: "Montserrat, sans-serif",
            }}
          >
            ARPIT JAI CLUB
          </span>
        </Link>

        {/* Right nav */}
        <div className="flex items-center gap-3">
          {activeKey && (
            <span
              className="hidden sm:block text-xs px-3 py-1 rounded-full"
              style={{
                background: "rgba(63, 226, 122, 0.12)",
                border: "1px solid rgba(63, 226, 122, 0.3)",
                color: "#3FE27A",
              }}
            >
              🔑 {formatExpiry(activeKey.expiresAt)}
            </span>
          )}

          {showAdminLink && (
            <Link
              to="/admin"
              data-ocid="nav.link"
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-lg transition-all duration-300"
              style={{
                background: "rgba(177, 76, 255, 0.12)",
                border: "1px solid rgba(177, 76, 255, 0.3)",
                color: "#B14CFF",
              }}
            >
              <Shield size={13} />
              Admin
            </Link>
          )}

          {showLogout && (
            <button
              type="button"
              onClick={handleLogout}
              data-ocid="nav.link"
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-lg transition-all duration-300 hover:opacity-80"
              style={{
                background: "rgba(255, 77, 94, 0.12)",
                border: "1px solid rgba(255, 77, 94, 0.3)",
                color: "#FF4D5E",
              }}
            >
              <LogOut size={13} />
              Exit
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
