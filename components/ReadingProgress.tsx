"use client";

import { LazyMotion, domAnimation, useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";

/** Hairline reading-progress bar pinned to the top of article pages. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 });
  return (
    <LazyMotion features={domAnimation} strict>
      <m.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-accent"
        style={{ scaleX }}
      />
    </LazyMotion>
  );
}
