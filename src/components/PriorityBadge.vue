<script setup lang="ts">
import { computed } from "vue";
import type { Ticket } from "../types/ticket";

const props = defineProps({
  priority: {
    type: String as () => Ticket["priority"],
    required: true,
  },
});

const priorityStars = computed(() => {
  switch (props.priority) {
    case "high":
      return 3;
    case "medium":
      return 2;
    case "low":
      return 1;
    default:
      return 1;
  }
});
</script>

<template>
  <div class="priority-stars" :title="priority">
    <span v-for="star in priorityStars" :key="star" class="star">★</span>
  </div>
</template>

<style lang="scss" scoped>
.priority-stars {
  display: inline-flex;
  gap: $spacing-xs;
  cursor: pointer;
  transition: $transition;

  &:hover {
    opacity: 0.8;
  }
}

.star {
  font-size: 0.9rem;
  font-weight: 600;
}
</style>
