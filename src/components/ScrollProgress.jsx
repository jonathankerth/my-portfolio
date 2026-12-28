// Driven entirely by CSS (see .scroll-progress in globals.css), so it tracks
// the scroll position without running any JavaScript.
const ScrollProgress = () => (
  <div
    className="scroll-progress fixed top-0 left-0 right-0 h-1 bg-black/30 dark:bg-white/30 z-50 origin-left"
    aria-hidden="true"
  />
)

export default ScrollProgress
