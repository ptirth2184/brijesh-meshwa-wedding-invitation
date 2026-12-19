"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const PETALS = [
  { left: "6%", size: 12, delay: 0, duration: 15, drift: 48, rotate: 240, color: "#d97a8e" },
  { left: "16%", size: 9, delay: 3.2, duration: 18, drift: -36, rotate: -190, color: "#e5a3b0" },
  { left: "27%", size: 11, delay: 1.5, duration: 16, drift: 55, rotate: 280, color: "#c96278" },
  { left: "39%", size: 8, delay: 5.8, duration: 20, drift: -42, rotate: -220, color: "#e8b4bd" },
  { left: "52%", size: 13, delay: 2.1, duration: 17, drift: 38, rotate: 210, color: "#d47388" },
  { left: "64%", size: 10, delay: 6.4, duration: 19, drift: -50, rotate: -260, color: "#e29aa9" },
  { left: "76%", size: 11, delay: 0.9, duration: 15.5, drift: 44, rotate: 230, color: "#c96278" },
  { left: "87%", size: 9, delay: 4.5, duration: 18.5, drift: -38, rotate: -180, color: "#e5a3b0" },
  { left: "94%", size: 12, delay: 7.2, duration: 16.5, drift: -45, rotate: 200, color: "#d97a8e" },
];

export function ScrollProgressGoldThread() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 z-40 h-[2.5px] bg-gradient-to-r from-[#b89246] via-[#ecd49d] to-[#b5544d] pointer-events-none"
      aria-hidden="true"
    />
  );
}

export function FloatingPetals() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      aria-hidden="true"
    >
      {PETALS.map((petal, idx) => (
        <motion.svg
          key={idx}
          width={petal.size}
          height={petal.size * 1.25}
          viewBox="0 0 16 20"
          fill={petal.color}
          initial={{ y: "-8vh", x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: "108vh",
            x: [0, petal.drift, -petal.drift * 0.55, petal.drift * 0.3],
            rotate: [0, petal.rotate * 0.5, petal.rotate],
            opacity: [0, 0.58, 0.52, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ position: "absolute", left: petal.left, top: 0 }}
        >
          <path d="M8 0C12.8 4.2 15.8 10.6 13.6 15.8C11.9 19.2 8 20 8 20C8 20 4.1 19.2 2.4 15.8C0.2 10.6 3.2 4.2 8 0Z" />
        </motion.svg>
      ))}
    </div>
  );
}
