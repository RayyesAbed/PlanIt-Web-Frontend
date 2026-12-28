import mondayOfDate from "./mondayOfDate";

export type DateRange = { start: Date; end: Date };

/** Return Monday-to-Sunday week segments clipped to the given calendar month. */
const getMonthWeeks = (date: Date): DateRange[] => {
  if (!Number.isFinite(date.getTime())) return [];

  const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
  const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0);
  const weeks = [];

  for (
    let weekStart = mondayOfDate(monthStart);
    weekStart <= monthEnd;
    weekStart = new Date(
      weekStart.getFullYear(),
      weekStart.getMonth(),
      weekStart.getDate() + 7,
    )
  ) {
    const weekEnd = new Date(
      weekStart.getFullYear(),
      weekStart.getMonth(),
      weekStart.getDate() + 6,
    );
    weeks.push({
      start: weekStart < monthStart ? new Date(monthStart) : weekStart,
      end: weekEnd > monthEnd ? new Date(monthEnd) : weekEnd,
    });
  }

  return weeks;
};

export default getMonthWeeks;
