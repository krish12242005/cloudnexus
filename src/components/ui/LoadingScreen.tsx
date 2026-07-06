"use client";

import { motion } from "framer-motion";
import { Cloud } from "lucide-react";

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 1.8, duration: 0.5 }}
      onAnimationComplete={() => {
        const el = document.getElementById("loading-screen");
        if (el) el.style.display = "none";
      }}
      id="loading-screen"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-dark"
    >
      <motion.div
        animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/20 shadow-glow"
      >
        <Cloud className="h-10 w-10 text-primary" />
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="font-display text-2xl font-bold gradient-text"
      >
        CloudNexus
      </motion.h1>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 200 }}
        transition={{ delay: 0.5, duration: 1.2 }}
        className="mt-6 h-1 rounded-full bg-gradient-to-r from-primary via-secondary to-purple-500"
      />
    </motion.div>
  );
}
