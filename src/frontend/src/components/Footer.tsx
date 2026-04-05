export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer
      className="mt-auto py-6 px-4"
      style={{ borderTop: "1px solid rgba(42, 47, 64, 0.5)" }}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <p
          className="text-xs tracking-widest uppercase"
          style={{ color: "#4B5168", letterSpacing: "0.12em" }}
        >
          Developed by{" "}
          <span style={{ color: "#F6D36B", fontWeight: 700 }}>Adarsh</span>
        </p>
        <p className="text-xs" style={{ color: "#4B5168" }}>
          © {year}. Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition-opacity"
            style={{ color: "#7B8194" }}
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}
