export const STATUSES = [
  { id: "todo", label: "To Do", tone: "var(--color-column-todo)" },
  { id: "progress", label: "In Progress", tone: "var(--color-column-progress)" },
  { id: "done", label: "Done", tone: "var(--color-column-done)" },
];

export const PRIORITY_LABEL = {
  high: "High",
  medium: "Medium",
  low: "Low",
};

export const CATEGORY_LABEL = {
  general: "General",
  work: "Work",
  personal: "Personal",
};

const KEY = "syncbuddy.tasks.v1";

export function loadTasks() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export function saveTasks(tasks) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(tasks));
}

export function uid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}
