import type { DragEvent } from "react";
import type { Task } from "@/lib/tasks";
import { CATEGORY_LABEL, PRIORITY_LABEL } from "@/lib/tasks";

interface Props {
  task: Task;
  onDelete: (id: string) => void;
  onDragStart: (e: DragEvent<HTMLDivElement>, id: string) => void;
}

const priorityColor: Record<Task["priority"], string> = {
  high: "var(--color-priority-high)",
  medium: "var(--color-priority-medium)",
  low: "var(--color-priority-low)",
};

export function TaskCard({ task, onDelete, onDragStart }: Props) {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      className="group cursor-grab rounded-lg border bg-card p-3 shadow-[var(--shadow-card)] transition hover:shadow-[var(--shadow-lift)] active:cursor-grabbing"
    >
      <div className="flex items-start gap-2">
        <span
          aria-hidden
          className="mt-1.5 inline-block size-2 shrink-0 rounded-full"
          style={{ background: priorityColor[task.priority] }}
        />
        <p className="flex-1 text-sm leading-snug text-card-foreground">
          {task.text}
        </p>
        <button
          type="button"
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
          className="rounded-md p-1 text-muted-foreground opacity-0 transition hover:bg-destructive/10 hover:text-destructive group-hover:opacity-100"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
          </svg>
        </button>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-1.5 pl-4">
        <span
          className="rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide"
          style={{
            background: `color-mix(in oklch, ${priorityColor[task.priority]} 18%, transparent)`,
            color: priorityColor[task.priority],
          }}
        >
          {PRIORITY_LABEL[task.priority]}
        </span>
        <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
          {CATEGORY_LABEL[task.category]}
        </span>
      </div>
    </div>
  );
}
