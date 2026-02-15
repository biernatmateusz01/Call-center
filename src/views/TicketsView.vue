<script setup lang="ts">
import { onMounted } from "vue";
import { useTicketsStore } from "../stores/tickets";
import { useRouter } from "vue-router";
import { FILTER_STATUS_OPTIONS } from "../constants/statuses";
import BaseSelect from "../components/BaseSelect/index.vue";
import StatusBadge from "../components/StatusBadge.vue";
import PriorityBadge from "../components/PriorityBadge.vue";
const store = useTicketsStore();
const router = useRouter();

onMounted(() => {
  if (store.tickets.length === 0) {
    store.fetchTickets();
  }
});

const statusOptions = FILTER_STATUS_OPTIONS;
</script>

<template>
  <div class="container">
    <h1>Zgłoszenia</h1>

    <BaseSelect v-model="store.filterStatus" :options="statusOptions" />

    <div v-if="store.loading" class="loading">Ładowanie...</div>

    <div v-else-if="store.filteredTickets.length === 0" class="empty">
      Brak zgłoszeń spełniających kryteria
    </div>

    <ul class="ticket-list">
      <li
        v-for="ticket in store.filteredTickets"
        :key="ticket.id"
        class="ticket-card"
        @click="router.push({ name: 'ticket', params: { id: ticket.id } })"
      >
        <span class="ticket-id">#{{ ticket.id }}</span>
        <span class="ticket-customer">{{ ticket.customerName }}</span>
        <p class="ticket-subject">{{ ticket.subject }}</p>
        <StatusBadge :status="ticket.status" />
        <PriorityBadge :status="ticket.status" :priority="ticket.priority" />
      </li>
    </ul>
  </div>
</template>

<style lang="scss" scoped>
.ticket-list {
  display: grid;
  gap: $spacing-md;
  margin-top: $spacing-lg;
}

.ticket-card {
  background: $bg-card;
  border: 1px solid $border;
  border-radius: $border-radius;
  padding: $spacing-lg;
  box-shadow: $shadow-sm;
  cursor: pointer;
  transition: transform 0.12s;

  &:hover {
    transform: translateY(-2px);
  }
  display: grid;
  gap: $spacing-sm;
  grid-template-columns: 60px 1fr 2fr 100px 80px;
  align-items: center;

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
    gap: $spacing-sm;
  }
}

.ticket-id .ticket-customer .ticket-subject {
  font-weight: bold;
  color: $text-secondary;
}
</style>
