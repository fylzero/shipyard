/**
 * Where toasts show in the window: one of nine spots, picked in Settings ›
 * Appearance. The same file in Dispatch, Shipyard, Recon, Lockshot and Conduit.
 */
export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "middle-left"
  | "middle-center"
  | "middle-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export const DEFAULT_TOAST_POSITION: ToastPosition = "bottom-left";

/** In reading order, so they lay out as a 3×3 grid. */
export const TOAST_POSITIONS: { id: ToastPosition; label: string }[] = [
  { id: "top-left", label: "Top left" },
  { id: "top-center", label: "Top center" },
  { id: "top-right", label: "Top right" },
  { id: "middle-left", label: "Middle left" },
  { id: "middle-center", label: "Center" },
  { id: "middle-right", label: "Middle right" },
  { id: "bottom-left", label: "Bottom left" },
  { id: "bottom-center", label: "Bottom center" },
  { id: "bottom-right", label: "Bottom right" },
];

export function sanitizeToastPosition(value: unknown): ToastPosition {
  return TOAST_POSITIONS.some((position) => position.id === value) ? (value as ToastPosition) : DEFAULT_TOAST_POSITION;
}

/** The toast layer's classes for a position: its edge (or the middle) and its side. */
export function toastLayerClass(position: unknown) {
  const [y, x] = sanitizeToastPosition(position).split("-");
  return [`toast-y-${y}`, `toast-x-${x}`];
}
