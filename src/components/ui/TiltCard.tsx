"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

/**
 * Physical weighted 3D tilt wrapper powered by gsap.quickTo()
 * (gsap-performance skill: zero tween churn, GPU transform only).
 */
export function TiltCard({ children, className = "", intensity = 6 }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const card = cardRef.current;
    const sheen = sheenRef.current;
    if (!card) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }

    const rX = gsap.quickTo(card, "rotationX", { duration: 0.45, ease: "power3.out" });
    const rY = gsap.quickTo(card, "rotationY", { duration: 0.45, ease: "power3.out" });
    const sX = sheen
      ? gsap.quickTo(sheen, "xPercent", { duration: 0.5, ease: "power3.out" })
      : null;
    const sY = sheen
      ? gsap.quickTo(sheen, "yPercent", { duration: 0.5, ease: "power3.out" })
      : null;

    const onMove = (e: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rY(nx * intensity);
      rX(-ny * intensity);
      if (sX && sY) {
        sX(nx * 60);
        sY(ny * 60);
      }
      if (sheen) sheen.style.opacity = "1";
    };

    const onLeave = () => {
      rX(0);
      rY(0);
      if (sheen) sheen.style.opacity = "0";
    };

    card.addEventListener("pointermove", onMove, { passive: true });
    card.addEventListener("pointerleave", onLeave);

    return () => {
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
    };
  }, [intensity]);

  return (
    <div style={{ perspective: "1200px" }} className={className}>
      <div
        ref={cardRef}
        className="relative h-full w-full overflow-hidden rounded-[inherit]"
        style={{ transformStyle: "preserve-3d", willChange: "transform" }}
      >
        {children}
        <div
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-[-20%] opacity-0 transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(99,217,239,0.12) 0%, transparent 55%)",
          }}
        />
      </div>
    </div>
  );
}
