/** Thin document progress indicator. Scroll-driven CSS, so it never touches the main thread. */
export function ScrollProgress() {
  return <div aria-hidden="true" className="scroll-progress" />;
}
