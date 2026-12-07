"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";

type AnimatedCounterProps = {
  value: number;
  suffix?: string;
  className?: string;
};

export function AnimatedCounter({
  value,
  suffix = "",
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const count = useMotionValue(0);
  const display = useTransform(count, (latest) => {
    return `${Math.round(latest).toLocaleString()}${suffix}`;
  });

  useEffect(() => {
    if (!inView) return;

    if (reduceMotion) {
      count.jump(value);
      return;
    }

    const controls = animate(count, value, {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
    });

    return () => controls.stop();
  }, [count, inView, reduceMotion, value]);

  return (
    <motion.span ref={ref} className={className}>
      {display}
    </motion.span>
  );
}
