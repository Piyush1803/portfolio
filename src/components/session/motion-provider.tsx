"use client";

import { LazyMotion, MotionConfig } from "motion/react";

const features = () => import("@/lib/motion-features").then((module) => module.default);

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={features} strict>
      <MotionConfig
        reducedMotion="user"
        transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
      >
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
