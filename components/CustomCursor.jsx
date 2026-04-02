"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// ---- Particle System ----
let particleId = 0;

export default function CustomCursor({ children }) {
  const [isMounted, setIsMounted] = useState(false);
  const [particles, setParticles] = useState([]);
  const [isClickable, setIsClickable] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const lastParticleTime = useRef(0);

  // Primary cursor — snappy
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Lagging ring — slower spring (lags behind)
  const ringX = useSpring(cursorX, { stiffness: 80, damping: 20, mass: 0.8 });
  const ringY = useSpring(cursorY, { stiffness: 80, damping: 20, mass: 0.8 });

  const spawnParticle = useCallback((x, y) => {
    const now = Date.now();
    if (now - lastParticleTime.current < 40) return; // Throttle to ~25 particles/sec
    lastParticleTime.current = now;

    const id = particleId++;
    const angle = Math.random() * Math.PI * 2;
    const distance = 4 + Math.random() * 8;
    const size = 3 + Math.random() * 4;
    const colors = ["#C4724E", "#C9A96E", "#3C2A21", "#e8c9a0"];
    const color = colors[Math.floor(Math.random() * colors.length)];

    setParticles((prev) => [
      ...prev.slice(-24), // Keep max 25 particles active
      { id, x, y, angle, distance, size, color, born: now },
    ]);

    // Auto-remove after animation
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== id));
    }, 700);
  }, []);

  useEffect(() => {
    setIsMounted(true);

    const onMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      spawnParticle(e.clientX, e.clientY);

      const el = e.target;
      const clickable = el.tagName === "A" || el.tagName === "BUTTON" ||
        el.closest("a") || el.closest("button") ||
        el.style.cursor === "pointer" || el.classList.contains("group");
      setIsClickable(!!clickable);
    };

    const onMousedown = () => setIsClicking(true);
    const onMouseup = () => setIsClicking(false);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onMousedown);
    window.addEventListener("mouseup", onMouseup);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onMousedown);
      window.removeEventListener("mouseup", onMouseup);
    };
  }, [cursorX, cursorY, spawnParticle]);

  if (!isMounted) return <>{children}</>;

  return (
    <>
      {/* Particle trail */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0.85, scale: 1, x: p.x - p.size / 2, y: p.y - p.size / 2 }}
          animate={{
            opacity: 0,
            scale: 0.2,
            x: p.x - p.size / 2 + Math.cos(p.angle) * p.distance * 3,
            y: p.y - p.size / 2 + Math.sin(p.angle) * p.distance * 3 - 12,
          }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          style={{
            position: "fixed",
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            backgroundColor: p.color,
            pointerEvents: "none",
            zIndex: 9996,
            top: 0,
            left: 0,
          }}
        />
      ))}

      {/* Lagging outer ring */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          pointerEvents: "none",
          zIndex: 9997,
        }}
      >
        <motion.div
          animate={{
            width: isClickable ? 44 : isClicking ? 20 : 32,
            height: isClickable ? 44 : isClicking ? 20 : 32,
            borderColor: isClickable ? "#C9A96E" : "#C4724E",
            opacity: isClickable ? 0.8 : 0.5,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className="rounded-full border-2"
          style={{ borderStyle: "solid" }}
        />
      </motion.div>

      {/* Primary cursor dot */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
          pointerEvents: "none",
          zIndex: 9999,
        }}
      >
        <motion.div
          animate={{
            width: isClicking ? 6 : isClickable ? 10 : 8,
            height: isClicking ? 6 : isClickable ? 10 : 8,
            backgroundColor: isClickable ? "#C9A96E" : "#C4724E",
            scale: isClicking ? 0.6 : 1,
          }}
          transition={{ type: "spring", stiffness: 600, damping: 24 }}
          className="rounded-full"
        />
      </motion.div>

      {/* Hover label — shows "☕" when over clickable */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: cursorX,
          y: cursorY,
          translateX: "12px",
          translateY: "-28px",
          pointerEvents: "none",
          zIndex: 9998,
        }}
        animate={{ opacity: isClickable ? 1 : 0, scale: isClickable ? 1 : 0.5 }}
        transition={{ duration: 0.2 }}
        className="text-base select-none"
      >
        ☕
      </motion.div>

      {/* Film grain overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-[9995] opacity-[0.04] mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {children}
    </>
  );
}
