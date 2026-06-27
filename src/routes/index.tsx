import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type DragEvent } from "react";
import { TaskForm } from "@/components/TaskForm";
import { BoardColumn } from "@/components/BoardColumn";
import { ProgressTracker } from "@/components/ProgressTracker";
import {
  loadTasks,
  saveTasks,
  STATUSES,
  type Status,
  type Task,
} from "@/lib/tasks";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SyncBuddy — Collaborative Task Board" },
      {
        name: "description",
        content:
          "A friendly Kanban-style task manager with priorities, categories, and progress tracking.",
      },
      { property: "og:title", content: "SyncBuddy — Collaborative Task Board" },
      {
        property: "og:description",
        content:
          "Organize your tasks across To Do, In Progress, and Done with drag-and-drop simplicity.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setTasks(loadTasks());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveTasks(tasks);
  }, [tasks, hydrated]);

  const addTask = (task: Task) => setTasks((prev) => [task, ...prev]);

  const deleteTask = (id: string) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  const moveTask = (id: string, status: Status) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status } : t)),
    );

  const clearCompleted = () =>
    setTasks((prev) => prev.filter((t) => t.status !== "done"));

  const handleDragStart = (e: DragEvent<HTMLDivElement>, id: string) => {
    e.dataTransfer.setData("text/plain", id);
    e.dataTransfer.effectAllowed = "move";
  };

  const hasDone = tasks.some((t) => t.status === "done");

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 md:py-12">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="6" height="16" rx="1.5" />
                  <rect x="11" y="4" width="6" height="10" rx="1.5" />
                  <rect x="19" y="4" width="2" height="6" rx="1" />
                </svg>
              </div>
              <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
                SyncBuddy
              </h1>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Your friendly task board — capture, prioritize, and ship work across columns.
            </p>
          </div>
          {hasDone && (
            <button
              type="button"
              onClick={clearCompleted}
              className="rounded-lg border bg-card px-3 py-2 text-xs font-medium text-muted-foreground transition hover:text-foreground"
            >
              Clear completed
            </button>
          )}
        </header>

        <div className="grid gap-4 md:grid-cols-[1fr_320px]">
          <TaskForm onAdd={addTask} />
          <ProgressTracker tasks={tasks} />
        </div>

        <section className="mt-6 grid gap-4 md:grid-cols-3">
          {STATUSES.map((col) => (
            <BoardColumn
              key={col.id}
              status={col.id}
              label={col.label}
              tone={col.tone}
              tasks={tasks.filter((t) => t.status === col.id)}
              onDropTask={moveTask}
              onDeleteTask={deleteTask}
              onDragStartTask={handleDragStart}
            />
          ))}
        </section>

        {tasks.length === 0 && (
          <p className="mt-10 text-center text-sm text-muted-foreground">
            No tasks yet — add your first one above to get started.
          </p>
        )}
      </div>
    </main>
  );
}
