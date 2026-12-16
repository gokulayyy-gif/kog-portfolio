/** Replays the "toggle squash" animation (defined in globals.css) on an element. */
export function squash(el: HTMLElement | null) {
  if (!el) return;
  el.classList.remove("squash");
  void el.offsetWidth; // restart the animation
  el.classList.add("squash");
}
