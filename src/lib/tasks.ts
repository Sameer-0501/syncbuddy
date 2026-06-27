export type Priority = "high" | "medium" | "low";
export type Category = "general" | "work" | "personal";
export type Status = "todo" | "progress" | "done";

export interface Task {
  id: string;
  text: string;
  priority: Priority;
  category: Category;
  status: Status;
  createdAt: number;
}

export const STATUSES: { id: Status; label: string; tone: string }[] = [
  { id: "todo", label: "To Do", tone: "var(--color-column-todo)" },
  { id: "progress", label: "In Progress", tone: "var(--color-column-progress)" },
  { id: "done", label: "Done", tone: "var(--color-column-done)" },
];

export const PRIORITY_LABEL: Record<Priority, string> = {
  high: "High",
  medium: "Medium",
  low: "Low",
};

export const CATEGORY_LABEL: Record<Category, string> = {
  general: "General",
  work: "Work",
  personal: "Personal",
};

const KEY = "syncbuddy.tasks.v1";

export function loadTasks(): Task[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as Task[];
  } catch {
    return [];
  }
}

export function saveTasks(tasks: Task[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(tasks));
}

export function uid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}
