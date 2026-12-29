"use client";

import {
  animate,
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const STANDARD_EASE = [0.22, 1, 0.36, 1] as const;

export const SOFT_SPRING = {
  type: "spring" as const,
  stiffness: 320,
  damping: 24,
  mass: 0.7,
};

interface FadeInUpProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  x?: number;
  className?: string;
}

export function FadeInUp({
  children,
  delay = 0,
  duration = 0.7,
  y = 28,
  x = 0,
  className,
}: FadeInUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: STANDARD_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface RevealTextProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  immediate?: boolean;
  className?: string;
}

export function RevealText({
  children,
  delay = 0,
  duration = 0.75,
  immediate = false,
  className = "",
}: RevealTextProps) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "100%", opacity: 0 }}
        animate={immediate ? { y: "0%", opacity: 1 } : undefined}
        whileInView={immediate ? undefined : { y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration, delay, ease: STANDARD_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  delayChildren?: number;
  staggerChildren?: number;
}

export function StaggerContainer({
  children,
  className,
  delayChildren = 0.05,
  staggerChildren = 0.08,
}: StaggerContainerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren,
            staggerChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 22, scale: 0.97 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.6, ease: STANDARD_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SmoothCardProps {
  children: ReactNode;
  className?: string;
  lift?: number;
}

export function SmoothCard({
  children,
  className,
  lift = -5,
}: SmoothCardProps) {
  return (
    <motion.div
      whileHover={{ y: lift }}
      transition={SOFT_SPRING}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxPhoneProps {
  children: ReactNode;
  className?: string;
  offsetY?: [number, number];
  delay?: number;
  immediate?: boolean;
  initialX?: number;
  float?: boolean;
  floatDuration?: number;
  floatDistance?: number;
  floatDelay?: number;
}

export function ParallaxPhone({
  children,
  className,
  offsetY = [16, -16],
  delay = 0.1,
  immediate = false,
  initialX = 0,
  float = true,
  floatDuration = 6,
  floatDistance = 7,
  floatDelay = 0,
}: ParallaxPhoneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], offsetY);
  const smoothY = useSpring(rawY, {
    stiffness: 110,
    damping: 24,
    mass: 0.5,
  });

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, x: initialX, y: 36, scale: 0.95 }}
        animate={
          immediate ? { opacity: 1, x: 0, y: 0, scale: 1 } : undefined
        }
        whileInView={
          immediate ? undefined : { opacity: 1, x: 0, y: 0, scale: 1 }
        }
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.85, delay, ease: STANDARD_EASE }}
      >
        <motion.div style={{ y: smoothY }}>
          <motion.div
            animate={
              float
                ? {
                    y: [0, -floatDistance, 0],
                  }
                : undefined
            }
            transition={
              float
                ? {
                    duration: floatDuration,
                    delay: floatDelay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
                : undefined
            }
            whileHover={{ scale: 1.02 }}
          >
            {children}
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

interface CountUpNumberProps {
  value: number;
  decimals?: number;
  duration?: number;
  className?: string;
}

export function CountUpNumber({
  value,
  decimals = 0,
  duration = 1.35,
  className,
}: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(
    decimals > 0 ? (0).toFixed(decimals) : "0"
  );

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration,
      ease: STANDARD_EASE,
      onUpdate: (latest) => {
        setDisplay(
          decimals > 0
            ? latest.toFixed(decimals)
            : Math.round(latest).toString()
        );
      },
    });
    return () => controls.stop();
  }, [isInView, value, decimals, duration]);

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={isInView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.55, ease: STANDARD_EASE }}
      className={className}
    >
      {display}
    </motion.span>
  );
}
