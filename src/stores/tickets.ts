import { defineStore } from "pinia";
import { ref, computed, type Ref } from "vue";
import type { Ticket } from "../types/ticket";

export const useTicketsStore = defineStore("tickets", () => {
  const tickets: Ref<Ticket[]> = ref([]);
  const filterStatus = ref<"all" | Ticket["status"]>("all");
  const loading = ref(false);

  const mockTickets: Ticket[] = [
    {
      id: 1,
      customerName: "Jan Kowalski",
      subject: "Problem z logowaniem",
      description: "Nie mogę się zalogować...",
      priority: "high",
      status: "new",
      createdAt: "2025-01-06T10:30:00Z",
    },
    {
      id: 2,
      customerName: "Anna Nowak",
      subject: "Błąd płatności",
      description: "Płatność się nie zaksięgowała",
      priority: "high",
      status: "in_progress",
      createdAt: "2025-01-07T14:15:00Z",
    },
    {
      id: 3,
      customerName: "Piotr Zieliński",
      subject: "Zwrot pieniędzy",
      description: "Chcę zwrócić produkt...",
      priority: "medium",
      status: "new",
      createdAt: "2025-02-01T09:20:00Z",
    },
    {
      id: 4,
      customerName: "Katarzyna Wiśniewska",
      subject: "Reklamacja towaru",
      description: "Produkt uszkodzony...",
      priority: "high",
      status: "closed",
      createdAt: "2025-01-20T11:45:00Z",
    },
    {
      id: 5,
      customerName: "Michał Lewandowski",
      subject: "Brak faktury VAT",
      description: "Nie dostałem faktury...",
      priority: "low",
      status: "in_progress",
      createdAt: "2025-02-10T08:10:00Z",
    },
    {
      id: 6,
      customerName: "Ola Malinowska",
      subject: "Zmiana danych osobowych",
      description: "Proszę o zmianę nazwiska",
      priority: "low",
      status: "new",
      createdAt: "2025-02-12T16:30:00Z",
    },
    {
      id: 7,
      customerName: "Tomasz Jaworski",
      subject: "Aplikacja się zawiesza",
      description: "Crash po kliknięciu...",
      priority: "high",
      status: "in_progress",
      createdAt: "2025-02-13T13:00:00Z",
    },
    {
      id: 8,
      customerName: "Zuzanna Kaczmarek",
      subject: "Brak produktu w paczce",
      description: "W paczce brakuje...",
      priority: "medium",
      status: "closed",
      createdAt: "2025-01-15T10:55:00Z",
    },
    {
      id: 9,
      customerName: "Bartosz Wójcik",
      subject: "Pytanie o dostępność",
      description: "Kiedy będzie produkt X?",
      priority: "low",
      status: "new",
      createdAt: "2025-02-14T07:40:00Z",
    },
    {
      id: 10,
      customerName: "Magda Sokołowska",
      subject: "Błąd 500 na stronie",
      description: "Strona wyrzuca 500...",
      priority: "high",
      status: "in_progress",
      createdAt: "2025-02-14T09:25:00Z",
    },
  ];

  const fetchTickets = async () => {
    loading.value = true;
    await new Promise((resolve) => setTimeout(resolve, 800));
    tickets.value = [...mockTickets];
    loading.value = false;
  };

  const updateStatus = async (id: number, newStatus: Ticket["status"]) => {
    const ticket = tickets.value.find((ticket) => ticket.id === id);
    if (ticket) {
      ticket.status = newStatus;
      await new Promise((resolve) => setTimeout(resolve, 400));
    }
  };

  const filteredTickets = computed(() => {
    if (filterStatus.value === "all") return tickets.value;
    return tickets.value.filter(
      (filter) => filter.status === filterStatus.value,
    );
  });

  return {
    tickets,
    filterStatus,
    loading,
    filteredTickets,
    fetchTickets,
    updateStatus,
  };
});
