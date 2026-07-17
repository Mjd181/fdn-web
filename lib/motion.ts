export const ease = [0.16, 1, 0.3, 1] as const;

/** Motion starts visible — only position/scale shift. Avoids blank sections before scroll. */
export const fadeUp = {
  hidden: { opacity: 1, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export const fadeIn = {
  hidden: { opacity: 0.92 },
  visible: { opacity: 1 },
};

export const scaleIn = {
  hidden: { opacity: 1, scale: 0.97 },
  visible: { opacity: 1, scale: 1 },
};

export const slideLeft = {
  hidden: { opacity: 1, x: 24 },
  visible: { opacity: 1, x: 0 },
};

export const slideRight = {
  hidden: { opacity: 1, x: -24 },
  visible: { opacity: 1, x: 0 },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

export const staggerContainerFast = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.02,
    },
  },
};

export const defaultTransition = {
  duration: 0.7,
  ease,
};

export const springTransition = {
  type: "spring" as const,
  stiffness: 100,
  damping: 20,
};

export const viewportOnce = {
  once: true,
  amount: 0.08,
  margin: "0px 0px -60px 0px",
} as const;
