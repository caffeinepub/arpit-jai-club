import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
  type: "gold" | "purple" | "white";
}

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const COLORS = {
      gold: ["#F6D36B", "#D9B04C", "#FFE484", "#A77B22"],
      purple: ["#B14CFF", "#C87FFF", "#7A2CFF", "#9B59FF"],
      white: ["rgba(255,255,255,0.9)", "rgba(255,255,255,0.6)"],
    };

    const spawnBurst = () => {
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      for (let i = 0; i < 4; i++) {
        const type =
          Math.random() < 0.55
            ? "gold"
            : Math.random() < 0.7
              ? "purple"
              : "white";
        const palette = COLORS[type];
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.5 + Math.random() * 2.5;
        const spread = Math.random() * 150;
        particlesRef.current.push({
          x: cx + Math.cos(angle) * spread * Math.random(),
          y: cy + Math.sin(angle) * spread * Math.random(),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.5,
          size: 1.5 + Math.random() * 3,
          color: palette[Math.floor(Math.random() * palette.length)],
          life: 0,
          maxLife: 80 + Math.random() * 120,
          type,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      spawnBurst();

      particlesRef.current = particlesRef.current.filter(
        (p) => p.life < p.maxLife,
      );

      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.015;
        p.vx *= 0.995;
        p.life++;

        const alpha = 1 - p.life / p.maxLife;
        ctx.save();
        ctx.globalAlpha = alpha * 0.8;

        if (p.type === "gold" || p.type === "purple") {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
        }

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.65 }}
    />
  );
}
