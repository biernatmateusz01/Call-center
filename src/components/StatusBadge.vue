<script setup lang="ts">
import { computed } from "vue";
import type { Ticket } from "../types/ticket";

const props = defineProps({
  status: {
    type: String as () => Ticket["status"],
    required: true,
  },
});

const label = computed(() => {
  switch (props.status) {
    case "new":
      return "Nowe";
    case "in_progress":
      return "W trakcie";
    case "closed":
      return "Zamknięte";
    default:
      return props.status;
  }
});
</script>

<template>
  <div class="ticket-status" :class="`status--${status}`">{{ label }}</div>
</template>

<style lang="scss" scoped>
.ticket-status {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
  font-weight: 600;
  font-size: 0.9rem;
}

.status--new {
  @include status-badge($color-new);
}

.status--in_progress {
  @include status-badge($color-in-progress);
}

.status--closed {
  @include status-badge($color-closed);
}
</style>
