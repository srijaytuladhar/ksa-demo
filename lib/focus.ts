/**
 * Drawers and overlays are opened from state rather than a Radix trigger, so Radix does
 * not know where to send focus on close. This remembers the control that opened them.
 */
let opener: HTMLElement | null = null;

export function rememberOpener() {
  opener = document.activeElement as HTMLElement | null;
}

export function returnFocus(event: Event) {
  if (!opener?.isConnected) return;
  event.preventDefault();
  opener.focus({ preventScroll: true });
}
