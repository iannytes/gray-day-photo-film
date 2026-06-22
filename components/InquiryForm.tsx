"use client";

import { motion } from "framer-motion";

export function InquiryForm() {
  return (
    <motion.form
      className="inquiry-form"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <label>
        Name
        <input name="name" autoComplete="name" placeholder="Your names" />
      </label>
      <label>
        Wedding Date
        <input name="date" placeholder="Season or exact date" />
      </label>
      <label>
        Venue / Location
        <input name="location" placeholder="Where the celebration unfolds" />
      </label>
      <label className="wide">
        Tell us what matters most
        <textarea name="story" rows={4} placeholder="A few details about your day, your people, and how you want it remembered." />
      </label>
      <button type="button">Request Detailed Collections</button>
    </motion.form>
  );
}
