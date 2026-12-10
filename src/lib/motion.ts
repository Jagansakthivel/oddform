export const MOTION_DURATION = {
  fast: 0.15,
  micro: 0.2,
  standard: 0.32,
  spatial: 0.52,
  cinematic: 0.65,
} as const;

export const MOTION_EASE = {
  primary: [0.22, 1, 0.36, 1] as const,
  exit: [0.4, 0, 1, 1] as const,
};

export const MOTION_SPRING = {
  tactile: {
    type: "spring" as const,
    stiffness: 320,
    damping: 32,
    mass: 0.8,
  },
  gentle: {
    type: "spring" as const,
    stiffness: 240,
    damping: 28,
    mass: 0.85,
  },
  magnetic: {
    type: "spring" as const,
    stiffness: 260,
    damping: 22,
    mass: 0.6,
  },
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: "some" as const,
  margin: "120px 0px 120px 0px",
} as const;
