<script setup lang="ts">
import { computed, ref, watch, onMounted } from "vue";
import { useRoute } from "vue-router";
import { useTicketsStore } from "../stores/tickets";
import type { Ticket } from "../types/ticket";
import BaseSelect from "..//components/BaseSelect/index.vue";

const route = useRoute();
const store = useTicketsStore();

const id = Number(route.params.id);

const ticket = computed(() => store.tickets.find((el: Ticket) => el.id === id));

const statusOptions = [
  { value: "new", label: "Nowe" },
  { value: "in_progress", label: "W trakcie" },
  { value: "closed", label: "Zamknięte" },
];

const selectedStatus = ref<Ticket["status"]>("new");

watch(
  ticket,
  (newTicket) => {
    if (newTicket) {
      selectedStatus.value = newTicket.status;
    }
  },
  { immediate: true },
);

onMounted(() => {
  if (store.tickets.length === 0 && !store.loading) {
    store.fetchTickets();
  }
});

const saveStatus = async () => {
  if (ticket.value) {
    await store.updateStatus(ticket.value.id, selectedStatus.value);
    alert("Status zapisany!");
  }
};
</script>

<template>
  <div class="container">
    <router-link to="/" class="back-btn"> ← Powrót do listy </router-link>

    <div v-if="store.loading" class="loading">Ładowanie...</div>

    <div v-else-if="!ticket" class="not-found">
      Nie znaleźliśmy zgłoszenia o ID #{{ id }}
    </div>

    <article v-else class="ticket-detail">
      <h1>Zgłoszenie #{{ ticket.id }}</h1>

      <section class="detail-grid">
        <dl>
          <dt>Klient:</dt>
          <dd>{{ ticket.customerName }}</dd>

          <dt>Temat:</dt>
          <dd>{{ ticket.subject }}</dd>

          <dt>Priorytet:</dt>
          <dd :class="`priority--${ticket.priority}`">
            {{ ticket.priority }}
          </dd>

          <dt>Status:</dt>
          <dd class="status-row">
            <BaseSelect
              v-model="selectedStatus"
              :options="statusOptions"
              id="ticket-status"
            />
            <button @click="saveStatus" class="save-btn">Zapisz</button>
          </dd>

          <dt>Data utworzenia:</dt>
          <dd>
            {{ new Date(ticket.createdAt).toLocaleString("pl-PL") }}
          </dd>

          <dt class="full">Opis:</dt>
          <dd class="description full">
            {{ ticket.description }}
          </dd>
        </dl>
      </section>
    </article>
  </div>
</template>

<style lang="scss" scoped>
.back-btn {
  display: inline-block;
  margin-bottom: $spacing-lg;
  padding: $spacing-sm $spacing-md;
  background-color: $border;
  border-radius: $border-radius;
  color: $text-primary;
  text-decoration: none;
  transition: $transition;

  &:hover {
    opacity: 0.85;
  }
}

.ticket-detail {
  background-color: $bg-card;
  padding: $spacing-xl;
  border-radius: $border-radius;
  box-shadow: $shadow-sm;
}

.ticket-detail h1 {
  color: $text-primary;
  margin-bottom: $spacing-lg;
}

.detail-grid {
  margin-top: $spacing-lg;
}

dl {
  display: grid;
  gap: $spacing-md $spacing-lg;
}

dt {
  font-weight: 600;
  color: $text-secondary;
}

dd {
  margin: 0;
  color: $text-primary;
}

.status-row {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
}

.full {
  grid-column: 1 / -1;
}

.description {
  white-space: pre-wrap;
  background-color: $bg-card;
  padding: $spacing-md;
  border-radius: $border-radius;
  border: 1px solid $border;
}

.save-btn {
  padding: $spacing-xs $spacing-md;
  background-color: $color-new;
  color: $bg-card;
  border: none;
  border-radius: $border-radius;
  cursor: pointer;
  transition: $transition;

  &:hover {
    opacity: 0.9;
  }
}

@media (min-width: 768px) {
  dl {
    grid-template-columns: 140px 1fr;
  }
}
</style>
