<script setup lang="ts">
import { computed } from "vue";
import type SelectOption from "./types";
const props = defineProps<{
  modelValue: string | number | null;
  options: SelectOption[];
  id?: string;
}>();

const emit = defineEmits<{
  (e: "update:modelValue", value: string | number | null): void;
}>();

function onInput(event: Event) {
  const target = event.target as HTMLSelectElement | null;
  const value = target ? (target.value as string) : null;
  emit("update:modelValue", value);
}

const generatedId = `select-${Math.random().toString(36).slice(2, 9)}`;

const selectId = computed(() => props.id ?? generatedId);
</script>

<template>
  <select
    :id="selectId"
    :value="modelValue"
    @input="onInput"
    class="base-select"
  >
    <option v-for="option in options" :key="option.value" :value="option.value">
      {{ option.label }}
    </option>
  </select>
</template>

<style lang="scss" scoped>
.base-select {
  padding: $spacing-sm $spacing-md;
  border: 1px solid $border;
  border-radius: $border-radius;
  background: $bg-card;
  color: $text-primary;
  font-size: 1rem;
  min-width: 140px;
  transition: $transition;

  &:focus {
    outline: none;
    border-color: $accent;
    box-shadow: 0 0 0 3px rgba($accent, 0.12);
  }
}
</style>
