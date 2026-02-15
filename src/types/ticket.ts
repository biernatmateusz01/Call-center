export interface Ticket {
  id: number;
  customerName: string;
  subject: string;
  description: string;
  priority: "low" | "medium" | "high";
  status: "new" | "in_progress" | "closed";
  createdAt: string;
}
