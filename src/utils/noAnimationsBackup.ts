/**
 * BACKUP SOLUTION: Complete Animation Removal
 * 
 * If the white flash issue persists, use this file to replace
 * all framer-motion components with regular divs and spans.
 * 
 * Instructions:
 * 1. Replace all `motion.div`, `motion.h1`, etc. with regular HTML elements
 * 2. Remove all `initial`, `animate`, `whileInView`, `transition` props
 * 3. Remove all `whileHover`, `whileTap` props
 * 4. Keep only the className and other non-animation props
 * 
 * Example transformations:
 * 
 * FROM:
 * <motion.div
 *   initial={{ opacity: 0, y: 10 }}
 *   whileInView={{ opacity: 1, y: 0 }}
 *   transition={{ duration: 0.4 }}
 *   className="my-class"
 * >
 *   Content
 * </motion.div>
 * 
 * TO:
 * <div className="my-class">
 *   Content
 * </div>
 * 
 * Use this approach if you need to completely eliminate all animations.
 */

// CSS to disable all animations globally (add to globals.css if needed)
export const NO_ANIMATIONS_CSS = `
/* Complete animation disable */
*, *::before, *::after {
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important;
  scroll-behavior: auto !important;
}
`;

export const noAnimationsGlobalCSS = () => {
  if (typeof document !== 'undefined') {
    const style = document.createElement('style');
    style.textContent = NO_ANIMATIONS_CSS;
    document.head.appendChild(style);
  }
};
