// Motion constants — single source (05 §7.1). CSS twins live in styles/tokens.css (--ease-*).
export const ease = {
  out: [0.23, 1, 0.32, 1],
  inOut: [0.77, 0, 0.175, 1],
  drawer: [0.32, 0.72, 0, 1],
} as const;

export const spring = {
  ui: { type: "spring", bounce: 0, duration: 0.35 },
  tilt: { stiffness: 170, damping: 26, mass: 1 },
} as const;

export const dur = {
  press: 0.14,
  hover: 0.24,
  exit: 0.15,
  enter: 0.56,
  lead: 0.72,
} as const;
