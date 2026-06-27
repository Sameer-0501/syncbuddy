import type { DragEvent } from "react";
import { useState } from "react";
import type { Status, Task } from "@/lib/tasks";
import { TaskCard } from "./TaskCard";

interface Props {
  status: Status;
  label: string;
  tone: string;
  tasks: Task[];
  onDropTask: (id: string, status: Status) => void;
  onDeleteTask: (id: string) => void;
  onDragStartTask: (e: DragEvent<HTMLDivElement>, id: string) => void;
}

export function BoardColumn({
  status,
  label,
  tone,
  tasks,
  onDropTask,
  onDeleteTask,
  onDragStartTask,
}: Props) {
  const [over, setOver] = useState(false);

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        const id = e.dataTransfer.getData("text/plain");
        setOver(false);
        if (id) onDropTask(id, status);
      }}
      className={`flex h-full min-h-[200px] flex-col rounded-xl border bg-card/60 p-3 transition ${
        over ? "ring-2 ring-ring/60" : ""
      }`}
    >
      <div className="mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span
            aria-hidden
            className="inline-block size-2.5 rounded-full"
            style={{ background: tone }}
          />
          <h2 className="text-sm font-semibold tracking-tight">{label}</h2>
        </div>
        <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
          {tasks.length}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2">
        {tasks.length === 0 ? (
          <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed py-8 text-xs text-muted-foreground">
            Drop tasks here
          </div>
        ) : (
          tasks.map((t) => (
            <TaskCard
              key={t.id}
              task={t}
              onDelete={onDeleteTask}
              onDragStart={onDragStartTask}
            />
          ))
        )}
      </div>
    </div>
  );
}
