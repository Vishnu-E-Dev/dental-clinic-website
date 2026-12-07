"use client";

import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  fadeUpVariants,
  hoverLift,
  tapPress,
} from "@/lib/motion";

export function MotionDemo() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <motion.div
        className="rounded-lg border border-border bg-card p-6 shadow-xs"
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={fadeUpVariants}
      >
        <p className="text-h6">Scroll reveal</p>
        <p className="text-small mt-2 text-muted-foreground">
          Fade + rise on enter (150–400ms).
        </p>
      </motion.div>

      <motion.div
        className="rounded-lg border border-border bg-card p-6 shadow-xs"
        whileHover={reduceMotion ? undefined : hoverLift}
      >
        <p className="text-h6">Card hover</p>
        <p className="text-small mt-2 text-muted-foreground">
          Subtle lift for interactive cards.
        </p>
      </motion.div>

      <div className="rounded-lg border border-border bg-card p-6 shadow-xs">
        <p className="text-h6">Button press</p>
        <motion.div className="mt-4" whileTap={reduceMotion ? undefined : tapPress}>
          <Button type="button">Interactive CTA</Button>
        </motion.div>
      </div>
    </div>
  );
}
