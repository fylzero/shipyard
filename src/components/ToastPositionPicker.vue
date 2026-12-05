<script setup lang="ts">
import { computed } from "vue";
import { TOAST_POSITIONS, type ToastPosition, sanitizeToastPosition } from "../toastPosition";

/*
 * Picks where toasts show: a small window split into a 3×3 grid, with a
 * toast-shaped bar in the chosen spot. Arrow keys move between spots. The
 * same component in Dispatch, Shipyard, Recon, Lockshot and Conduit.
 */
const props = defineProps<{ modelValue: string }>();
const emit = defineEmits<{ "update:modelValue": [ToastPosition] }>();

const current = computed(() => sanitizeToastPosition(props.modelValue));
const ALIGN = ["flex-start", "center", "flex-end"] as const;

function cellStyle(index: number) {
  return { justifyContent: ALIGN[index % 3], alignItems: ALIGN[Math.floor(index / 3)] };
}

function pick(position: ToastPosition, focus = false) {
  emit("update:modelValue", position);
  if (focus) {
    const index = TOAST_POSITIONS.findIndex((item) => item.id === position);
    document.querySelectorAll<HTMLElement>(".toast-position-cell")[index]?.focus();
  }
}

const STEPS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

function onKeydown(event: KeyboardEvent) {
  const step = STEPS[event.key];
  if (!step) return;
  event.preventDefault();
  const index = TOAST_POSITIONS.findIndex((item) => item.id === current.value);
  const col = Math.min(2, Math.max(0, (index % 3) + step[0]));
  const row = Math.min(2, Math.max(0, Math.floor(index / 3) + step[1]));
  pick(TOAST_POSITIONS[row * 3 + col].id, true);
}
</script>

<template>
  <div class="toast-position-picker" role="radiogroup" aria-label="Toast position" @keydown="onKeydown">
    <button
      v-for="(position, index) in TOAST_POSITIONS"
      :key="position.id"
      class="toast-position-cell"
      :class="{ selected: current === position.id }"
      :style="cellStyle(index)"
      type="button"
      role="radio"
      :aria-checked="current === position.id"
      :aria-label="position.label"
      :title="position.label"
      :tabindex="current === position.id ? 0 : -1"
      @click="pick(position.id)"
    >
      <span class="toast-position-bar" />
    </button>
  </div>
</template>

<style scoped>
.toast-position-picker {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
  gap: 2px;
  width: 7.5rem;
  height: 4.9rem;
  padding: 4px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--bg-input);
}

.toast-position-cell,
button.toast-position-cell:hover:not(:disabled),
button.toast-position-cell:active {
  display: flex;
  min-width: 0;
  min-height: 0;
  padding: 3px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  box-shadow: none;
  cursor: pointer;
}

button.toast-position-cell:hover:not(:disabled) {
  background: var(--bg-hover);
}

button.toast-position-cell:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -1px;
}

.toast-position-bar {
  width: 1.3rem;
  height: 0.38rem;
  border-radius: 999px;
  background: transparent;
  transition: background-color 0.12s ease;
}

.toast-position-cell:hover .toast-position-bar {
  background: color-mix(in srgb, var(--muted) 45%, transparent);
}

.toast-position-cell.selected .toast-position-bar {
  background: var(--accent);
}
</style>
