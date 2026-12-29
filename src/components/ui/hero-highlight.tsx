"use client";
import { cn } from "@/lib/utils";
import { useMotionValue, motion, useMotionTemplate } from "motion/react";
import React from "react";

// Genera un patrón de puntos SVG con el color indicado
const dotPattern = (color: string) =>
  `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='16' height='16' fill='none'%3E%3Ccircle fill='${encodeURIComponent(color)}' cx='10' cy='10' r='2.5'%3E%3C/circle%3E%3C/svg%3E")`;

// base: color de los puntos en reposo. hover: color de los puntos cerca del mouse
const palettes = {
  dark: { base: "#1F2937", hover: "#D97706" },  // gray-800 sobre tu fondo gray-900
  light: { base: "#DBDEE3", hover: "#059669" }, // gray-200 sobre tu fondo gray-100
};

export const HeroHighlight = ({
  children,
  className,
  containerClassName,
  theme,
}: {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  theme: number; // 0 = oscuro, 1 = claro
}) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const { base, hover } = theme == 0 ? palettes.dark : palettes.light;

  const mask = useMotionTemplate`radial-gradient(200px circle at ${mouseX}px ${mouseY}px, black 0%, transparent 100%)`;

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: React.MouseEvent<HTMLDivElement>) {
    if (!currentTarget) return;
    const { left, top } = currentTarget.getBoundingClientRect();

    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      className={cn(
        "group relative flex h-[40rem] w-full items-center justify-center",
        containerClassName,
      )}
      onMouseMove={handleMouseMove}
    >
      {/* Puntos fijos */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: dotPattern(base) }}
      />

      {/* Puntos resaltados por el mouse */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-70"
        style={{
          backgroundImage: dotPattern(hover),
          WebkitMaskImage: mask,
          maskImage: mask,
        }}
      />

      <div className={cn("relative z-20", className)}>{children}</div>
    </div>
  );
};

export const Highlight = ({
  children,
  className,
  theme,
}: {
  children: React.ReactNode;
  className?: string;
  theme: number;
}) => {
  return (
    <motion.span
      initial={{ backgroundSize: "0% 100%" }}
      animate={{ backgroundSize: "100% 100%" }}
      transition={{ duration: 2, ease: "linear", delay: 0.5 }}
      style={{
        backgroundRepeat: "no-repeat",
        backgroundPosition: "left center",
        display: "inline",
      }}
      className={cn(
        "relative inline-block rounded-lg bg-gradient-to-r px-1 pb-1",
        theme == 0 ? "from-[#38BDF8] to-[#2563EB]" : "from-[#A8CDB1] to-[#78A98D]",
        className,
      )}
    >
      {children}
    </motion.span>
  );
};