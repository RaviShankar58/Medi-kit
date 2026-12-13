/**
 * Draws a connector line in once its panel is revealed. The panel's <Reveal> must carry the
 * `group` class. The hidden state only applies while `.js-reveal` is on <html> and the panel has
 * not been revealed yet, so lines are always visible without JS or with reduced motion.
 */
export const drawOnReveal =
  '[.js-reveal_.group:not([data-revealed])_&]:scale-x-0 transition-transform delay-300 duration-700 ease-[var(--ease-out-soft)]'
