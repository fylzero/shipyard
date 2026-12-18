<script setup lang="ts">
import { computed } from "vue";
import { TOAST_POSITIONS, type ToastPosition, sanitizeToastPosition } from "../toastPosition";

/*
 * Picks where toasts show: a compact 3×3 grid of cells matching Airwave's
 * toast-position input. Arrow keys move between spots. The same component
 * in Dispatch, Shipyard, Recon, Lockshot and Conduit.
 */
const props = defineProps<{ modelValue: string }>();
const emit = defineEmits<{ "update:modelValue": [ToastPosition] }>();

const current = computed(() => sanitizeToastPosition(props.modelValue));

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
      v-for="position in TOAST_POSITIONS"
      :key="position.id"
      class="toast-position-cell"
      :class="{ selected: current === position.id }"
      type="button"
      role="radio"
      :aria-checked="current === position.id"
      :aria-label="position.label"
      :title="position.label"
      :tabindex="current === position.id ? 0 : -1"
      @click="pick(position.id)"
    />
  </div>
</template>

<style scoped>
.toast-position-picker {
  display: grid;
  grid-template-columns: repeat(3, 18px);
  gap: 4px;
  width: fit-content;
  padding: 4px;
  border: 1px solid var(--border);
  border-radius: 7px;
  background: var(--bg-input);
}

.toast-position-cell {
  width: 18px;
  height: 14px;
  min-width: 0;
  min-height: 0;
  padding: 0;
  border: 1px solid var(--border);
  border-radius: 3px;
  background: var(--bg-raised);
  box-shadow: none;
  cursor: pointer;
}

button.toast-position-cell:hover:not(:disabled) {
  background: color-mix(in srgb, currentColor 12%, var(--bg-raised));
  border-color: color-mix(in srgb, currentColor 35%, var(--border));
}

button.toast-position-cell:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}

.toast-position-cell.selected,
button.toast-position-cell.selected:hover:not(:disabled) {
  background: var(--accent);
  border-color: var(--accent);
}
</style>
