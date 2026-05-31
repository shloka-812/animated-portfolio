"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";

type AnnotationSide = "top" | "bottom" | "left" | "right";

type HotspotProps = {
  position: {
    top: string;
    left: string;
    width: string;
    height: string;
  };
  label: string;
  subtitle?: string;
  annotationSide?: AnnotationSide;
  href?: string;
  onClick?: () => void;
  idleFloat?: boolean;
};

const annotationClasses: Record<AnnotationSide, string> = {
  top: "bottom-full left-1/2 mb-12 -translate-x-1/2 text-center",
  bottom: "left-1/2 top-full mt-12 -translate-x-1/2 text-center",
  left: "right-full top-1/2 mr-12 -translate-y-1/2 text-right",
  right: "left-full top-1/2 ml-12 -translate-y-1/2 text-left",
};

const arrowClasses: Record<AnnotationSide, string> = {
  top: "left-1/2 top-full h-16 w-24 -translate-x-1/2",
  bottom: "bottom-full left-1/2 h-16 w-24 -translate-x-1/2 rotate-180",
  left: "left-full top-1/2 h-16 w-24 -translate-y-1/2 -rotate-90",
  right: "right-full top-1/2 h-16 w-24 -translate-y-1/2 rotate-90",
};

export default function Hotspot({
  position,
  label,
  subtitle,
  annotationSide = "top",
  href,
  onClick,
  idleFloat = false,
}: HotspotProps) {
  const [isHovered, setIsHovered] = useState(false);
  const markerId = useId().replace(/:/g, "");
  const isInteractive = Boolean(href || onClick);

  const content = (
    <>
      <AnimatePresence>
        {isHovered && isInteractive ? (
          <motion.span
            className="pointer-events-none absolute inset-0 rounded-2xl bg-[#1d4ed8]/10 ring-2 ring-[#1d4ed8]/35"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.16 }}
          />
        ) : null}
      </AnimatePresence>
      <AnimatePresence>
        {isHovered ? (
          <motion.span
            className={`pointer-events-none absolute z-20 min-w-32 whitespace-nowrap rounded-full bg-[#f5efe6]/90 px-3 py-1 font-caveat backdrop-blur-sm ${annotationClasses[annotationSide]}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18 }}
          >
            <span className="block text-[22px] leading-5 text-[#1d4ed8]">
              {label}
            </span>
            {subtitle ? (
              <span className="block text-[13px] leading-4 text-[#3b82f6]">
                {subtitle}
              </span>
            ) : null}
            <svg
              className={`absolute overflow-visible ${arrowClasses[annotationSide]}`}
              viewBox="0 0 64 48"
              aria-hidden="true"
            >
              <defs>
                <marker
                  id={markerId}
                  markerWidth="7"
                  markerHeight="7"
                  refX="6"
                  refY="3.5"
                  orient="auto"
                >
                  <path d="M0,0 L7,3.5 L0,7 Z" fill="#1d4ed8" />
                </marker>
              </defs>
              <path
                d="M10 8 Q35 42 56 24"
                fill="none"
                stroke="#f5efe6"
                strokeLinecap="round"
                strokeWidth="5"
              />
              <path
                d="M10 8 Q35 42 56 24"
                fill="none"
                stroke="#1d4ed8"
                strokeLinecap="round"
                strokeWidth="1.8"
                markerEnd={`url(#${markerId})`}
              />
            </svg>
          </motion.span>
        ) : null}
      </AnimatePresence>
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={subtitle ? `${label}: ${subtitle}` : label}
        className="absolute z-10 block cursor-pointer rounded-2xl outline-none transition focus-visible:ring-2 focus-visible:ring-[#1d4ed8]/60"
        style={position}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        whileHover={{
          rotate: [-2, 3, -2],
          scale: 1.05,
          transition: { type: "spring", stiffness: 300, damping: 12 },
        }}
        animate={idleFloat ? { y: [0, -3, 0] } : { y: 0 }}
        transition={
          idleFloat
            ? { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
            : undefined
        }
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      aria-label={subtitle ? `${label}: ${subtitle}` : label}
      className={`absolute z-10 rounded-2xl outline-none transition focus-visible:ring-2 focus-visible:ring-[#1d4ed8]/60 ${
        onClick ? "cursor-pointer" : "cursor-default"
      }`}
      style={position}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      onClick={onClick}
      whileHover={{
        rotate: [-2, 3, -2],
        scale: 1.05,
        transition: { type: "spring", stiffness: 300, damping: 12 },
      }}
      animate={idleFloat ? { y: [0, -3, 0] } : { y: 0 }}
      transition={
        idleFloat
          ? { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
          : undefined
      }
    >
      {content}
    </motion.button>
  );
}
