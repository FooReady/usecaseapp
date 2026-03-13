"use client";

import { useSessionStore } from "@/store/useSessionStore";
import { getTasksForRole } from "@/lib/taskData";
import { TaskCard } from "./TaskCard";

export function TaskLibrary() {
  const role = useSessionStore((s) => s.role);
  const tasks = getTasksForRole(role);

  return (
    <div className="flex flex-col h-full bg-background border-l">
      <div className="px-4 py-3 border-b">
        <h2 className="text-sm font-semibold">Tasks</h2>
        <p className="text-xs text-muted-foreground mt-0.5 capitalize">
          {role}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}
