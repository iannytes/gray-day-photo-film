"use client";

import { motion } from "framer-motion";

export function CinematicLoader() {
  return (
    <motion.div
      className="loader"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0, pointerEvents: "none" }}
      transition={{ delay: 1.1, duration: 0.85, ease: "easeOut" }}
      aria-hidden="true"
    >
      <motion.div
        className="loader-line"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.span
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        Gray Day Photo & Film
      </motion.span>
    </motion.div>
  );
}
