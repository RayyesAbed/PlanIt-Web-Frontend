import type { Task } from "@/app/_types/App";

const startOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

const dayStamp = (date: Date) => startOfDay(date).getTime();
const shiftDay = (stamp: number, days: number) => {
  const date = new Date(stamp);
  date.setDate(date.getDate() + days);
  return dayStamp(date);
};

const getCompletionStreak = (tasks: readonly Task[], today: Date) => {
  const completedDays = new Set<number>();
  for (const task of tasks) {
    if (!task.isCompleted) continue;
    const dueDate = new Date(task.dueDate);
    if (Number.isFinite(dueDate.getTime()))
      completedDays.add(dayStamp(dueDate));
  }

  const todayStamp = dayStamp(today);
  const currentAnchor = completedDays.has(todayStamp)
    ? todayStamp
    : shiftDay(todayStamp, -1);
  let current = 0;
  while (completedDays.has(shiftDay(currentAnchor, -current))) current++;

  const sortedDays = [...completedDays].sort((a, b) => a - b);
  let best = 0;
  let run = 0;
  let previous: number | undefined;
  for (const day of sortedDays) {
    run = previous !== undefined && shiftDay(previous, 1) === day ? run + 1 : 1;
    best = Math.max(best, run);
    previous = day;
  }

  const weekStart = startOfDay(today);
  weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7));
  const week = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(weekStart);
    day.setDate(day.getDate() + index);
    return completedDays.has(dayStamp(day));
  });

  return { current, best, week };
};

export default getCompletionStreak;
