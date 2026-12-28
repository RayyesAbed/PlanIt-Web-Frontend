import type { Task } from "@/app/_types/App";

export type TaskSummary = {
  completed: number;
  due: number;
  total: number;
};

const emptySummary = (): TaskSummary => ({ completed: 0, due: 0, total: 0 });

const startOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();

/** Count tasks whose due date falls within the inclusive calendar date range. */
const getTaskSummary = (
  tasks: readonly Task[] | null | undefined,
  start: Date,
  end: Date = start,
): TaskSummary => {
  const summary = emptySummary();
  const startTime = startOfDay(start);
  const endTime = startOfDay(end);

  if (
    !Number.isFinite(startTime) ||
    !Number.isFinite(endTime) ||
    endTime < startTime
  ) {
    return summary;
  }

  for (const task of tasks ?? []) {
    const dueDate = new Date(task.dueDate);
    if (!Number.isFinite(dueDate.getTime())) continue;

    const dueTime = startOfDay(dueDate);
    if (dueTime < startTime || dueTime > endTime) continue;

    summary.total++;
    if (task.isCompleted) summary.completed++;
    else if (task.isDue) summary.due++;
  }

  return summary;
};

export default getTaskSummary;
