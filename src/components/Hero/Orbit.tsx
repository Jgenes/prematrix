"use client";

import { useAnimate } from "framer-motion";
import Link from "next/link";
import { useEffect } from "react";

const SERVICES: [string, string, string][] = [
  ["01", "Smart Agriculture IoT", "/agriculture"],
  ["02", "Mining Technology & Security", "/mining"],
  ["03", "Infrastructure & Networking", "/engineering"],
  ["04", "Cybersecurity & Forensics", "/cyber"],
  ["05", "PDPA & Compliance", "/data"],
  ["06", "Software & Digital Banking", "/software"],
  ["07", "Fintech Systems", "/fintech"],
  ["08", "Platform & Managed Services", "/platform"],
];

/* Independent float cycles so the eight cards never drift in lockstep. */
const FLOAT_CYCLES = [
  { duration: 6.4, delay: 0.0, rise: 16, sway: 3 },
  { duration: 7.8, delay: 1.2, rise: 12, sway: 2 },
  { duration: 6.9, delay: 2.1, rise: 15, sway: 3 },
  { duration: 7.4, delay: 0.6, rise: 13, sway: 2 },
  { duration: 6.6, delay: 2.8, rise: 16, sway: 3 },
  { duration: 8.1, delay: 1.7, rise: 11, sway: 2 },
  { duration: 7.1, delay: 3.3, rise: 15, sway: 3 },
  { duration: 6.8, delay: 0.9, rise: 13, sway: 2 },
];

const LOOP = { ease: "easeInOut", repeat: Infinity } as const;

/**
 * The hero orbit floats its service cards, rings and core badge with
 * JavaScript-driven motion (framer-motion). JS keyframes are used instead of
 * CSS animations because the site's global reduced-motion rule shortens every
 * CSS animation to 0.01ms, which would freeze the float on devices that ask
 * for reduced motion.
 */
export default function Orbit() {
  const [scope, animate] = useAnimate();

  useEffect(() => {
    if (!scope.current) return;
    const controls = [
      animate(
        ".hero-orbit-core",
        { y: [0, -10, 0], scale: [1, 1.03, 1] },
        { duration: 7.5, ...LOOP }
      ),
      animate(
        ".ring-one",
        { opacity: [0.55, 1, 0.55], scale: [1, 1.015, 1] },
        { duration: 8, delay: 0, ...LOOP }
      ),
      animate(
        ".ring-two",
        { opacity: [0.6, 1, 0.6], scale: [1, 1.02, 1] },
        { duration: 9.5, delay: 1.6, ...LOOP }
      ),
      animate(
        ".ring-three",
        { opacity: [0.65, 1, 0.65], scale: [1, 1.025, 1] },
        { duration: 11, delay: 3.1, ...LOOP }
      ),
      animate(
        ".dot-one",
        { opacity: [0.55, 1, 0.55], scale: [0.85, 1.2, 0.85] },
        { duration: 4.5, ...LOOP }
      ),
      animate(
        ".dot-two",
        { opacity: [0.55, 1, 0.55], scale: [0.85, 1.2, 0.85] },
        { duration: 5.4, delay: 2.1, ...LOOP }
      ),
    ];

    SERVICES.forEach(([, , href], index) => {
      const { duration, delay, rise, sway } = FLOAT_CYCLES[index];
      const drift = index % 2 === 0 ? sway : -sway;
      controls.push(
        animate(
          `[data-orbit="${href}"]`,
          {
            y: [0, -rise, -rise * 0.4, 0],
            x: [0, drift, 0, 0],
            rotate: [0, drift * 0.12, 0, 0],
          },
          { duration, delay, ...LOOP }
        )
      );
    });

    return () => controls.forEach((control) => control.stop());
  }, [animate, scope]);

  return (
    <div className="hero-orbit" ref={scope} role="navigation" aria-label="Explore our services">
      <div className="hero-orbit-ring ring-one" aria-hidden="true" />
      <div className="hero-orbit-ring ring-two" aria-hidden="true" />
      <div className="hero-orbit-ring ring-three" aria-hidden="true" />
      <div className="hero-orbit-core" aria-hidden="true">
        <span>PM</span>
        <small>Connected<br />by design</small>
      </div>
      {SERVICES.map(([number, title, href], index) => (
        <Link
          key={href}
          href={href}
          data-orbit={href}
          className={`orbit-label orbit-service orbit-service-${index + 1}`}
        >
          <span>{number} / SERVICE</span>
          <strong>{title}</strong>
        </Link>
      ))}
      <i className="orbit-dot dot-one" aria-hidden="true" />
      <i className="orbit-dot dot-two" aria-hidden="true" />
    </div>
  );
}
