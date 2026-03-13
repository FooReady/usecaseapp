"use client";

import { Card, CardContent } from "@/components/ui/card";
import type { TaskItem } from "@/lib/taskData";

export function TaskCard({ task }: { task: TaskItem }) {
  return (
    <Card className="cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow">
      <CardContent className="p-3">
        <p className="text-sm font-medium">{task.label}</p>
        <p className="text-xs text-muted-foreground mt-1">
          {task.description}
        </p>
      </CardContent>
    </Card>
  );
}
