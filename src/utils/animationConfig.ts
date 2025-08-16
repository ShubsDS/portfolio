/**
 * Animation configuration utility
 * Provides options to reduce or disable animations for better performance
 */

// Check if user prefers reduced motion
export const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Animation duration settings
export const animationDurations = {
  fast: 0.2,
  normal: 0.4,
  slow: 0.6,
  disabled: 0.01,
};

// Get animation duration based on user preferences
export const getAnimationDuration = (defaultDuration: number = animationDurations.normal) => {
  return prefersReducedMotion() ? animationDurations.disabled : defaultDuration;
};

// Motion variants for common animations
export const motionVariants = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: getAnimationDuration(0.4), ease: "easeOut" },
  },
  slideUp: {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: getAnimationDuration(0.4), ease: "easeOut" },
  },
  slideUpLarge: {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: getAnimationDuration(0.4), ease: "easeOut" },
  },
  scale: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: getAnimationDuration(0.4), ease: "easeOut" },
  },
};

// Hover animation settings
export const hoverScale = {
  scale: prefersReducedMotion() ? 1 : 1.02,
};

export const hoverScaleLight = {
  scale: prefersReducedMotion() ? 1 : 1.01,
};

// Viewport settings for scroll-triggered animations
export const viewportSettings = {
  once: true,
  margin: "-100px",
};
