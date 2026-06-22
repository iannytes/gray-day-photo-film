"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Wedding } from "@/lib/content";

export function PortfolioExperience({ weddings }: { weddings: Wedding[] }) {
  const [active, setActive] = useState<Wedding | null>(null);

  return (
    <>
      <div className="wedding-track" aria-label="Featured wedding case studies">
        {weddings.map((wedding) => (
          <button
            type="button"
            className="wedding-card"
            key={wedding.couple}
            onClick={() => setActive(wedding)}
          >
            <Image src={wedding.image} alt={wedding.alt} width={1500} height={1000} sizes="(max-width: 768px) 86vw, 48vw" />
            <span>{wedding.couple}</span>
            <strong>{wedding.venue}</strong>
            <em>{wedding.location}</em>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="portfolio-modal"
            role="dialog"
            aria-modal="true"
            aria-label={active.couple + " wedding case study"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button className="modal-close" type="button" onClick={() => setActive(null)}>
              Close
            </button>
            <motion.div
              className="modal-image"
              initial={{ scale: 1.04, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.02, opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image src={active.image} alt={active.alt} fill sizes="100vw" />
            </motion.div>
            <motion.div
              className="modal-copy"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.18, duration: 0.7 }}
            >
              <span>Featured Wedding</span>
              <h3>{active.couple}</h3>
              <p>{active.story}</p>
              <small>
                {active.venue} / {active.location}
              </small>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
