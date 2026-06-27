import type { Task } from "@/lib/tasks";

export function ProgressTracker({ tasks }: { tasks: Task[] }) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.status === "done").length;
  const inProgress = tasks.filter((t) => t.status === "progress").length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div className="rounded-xl border bg-card p-4 shadow-[var(--shadow-card)]">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            Progress
          </p>
          <p className="mt-1 text-2xl font-semibold tracking-tight">
            {done}<span className="text-muted-foreground">/{total}</span>
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              completed
            </span>
          </p>
        </div>
        <div className="flex gap-2 text-xs text-muted-foreground">
          <span className="rounded-full bg-muted px-2.5 py-1">
            {inProgress} in progress
          </span>
          <span className="rounded-full bg-muted px-2.5 py-1">
            {percent}%
          </span>
        </div>
      </div>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
