export type StatusType = "new" | "in_progress" | "closed";
export type FilterStatusType = StatusType | "all";

export const STATUS_OPTIONS: Array<{ value: StatusType; label: string }> = [
  { value: "new", label: "Nowe" },
  { value: "in_progress", label: "W trakcie" },
  { value: "closed", label: "Zamknięte" },
];

export const STATUS_LABELS: Record<StatusType, string> = {
  new: "Nowe",
  in_progress: "W trakcie",
  closed: "Zamknięte",
};

export const FILTER_STATUS_OPTIONS: Array<{
  value: FilterStatusType;
  label: string;
}> = [{ value: "all", label: "Wszystkie" }, ...STATUS_OPTIONS];
