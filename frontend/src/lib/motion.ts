import type { Transition, Variants } from "motion/react";
import { designTokens } from "@/config/design-tokens";

const { durationFast, durationBase, durationSlow, easeOut } =
  designTokens.motion;

export const motionDurations = {
  fast: durationFast / 1000,
  base: durationBase / 1000,
  slow: durationSlow / 1000,
} as const;

export const easeOutCubic = easeOut;

export const defaultTransition: Transition = {
  duration: motionDurations.base,
  ease: easeOutCubic,
};

export const fastTransition: Transition = {
  duration: motionDurations.fast,
  ease: easeOutCubic,
};

export const slowTransition: Transition = {
  duration: motionDurations.slow,
  ease: easeOutCubic,
};

/** Fade + rise from below for scroll reveals (respects reduced motion via Motion). */
export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: easeOutCubic,
    },
  },
};

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: defaultTransition,
  },
};

export const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: defaultTransition,
  },
};

export const hoverLift = {
  y: -2,
  transition: fastTransition,
};

export const tapPress = {
  scale: 0.98,
  transition: fastTransition,
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: easeOutCubic,
    },
  },
};

export const imageRevealVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 1.02 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.75,
      ease: easeOutCubic,
    },
  },
};

export const heroTextVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easeOutCubic,
    },
  },
};

/** Full dropdown panel slides down from the top as one unit. */
export const dropdownPanelVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: motionDurations.base,
      ease: easeOutCubic,
    },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: {
      duration: motionDurations.fast,
      ease: easeOutCubic,
    },
  },
};
