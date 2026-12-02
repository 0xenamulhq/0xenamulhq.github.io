// External file (not inline) so the Content Security Policy can forbid inline scripts.
// Turns on the terminal typing animation unless the visitor prefers reduced motion.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion');
}
