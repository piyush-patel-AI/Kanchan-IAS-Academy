/**
 * SiteLoaderSlot
 *
 * Reserved mount point for a future first-visit / route loader.
 * Rendered at the page root, above the content stack (z-[60]), so a custom
 * preloader can be dropped in later without touching the Hero or the GSAP
 * ScrollTrigger timelines in the top half.
 */
export default function SiteLoaderSlot() {
  // <div id="site-loader" className="fixed inset-0 z-[60] bg-canvas" aria-hidden />
  return null;
}
