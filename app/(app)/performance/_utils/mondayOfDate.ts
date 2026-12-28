const mondayOfDate = (date: Date) => {
  if (!Number.isFinite(date.getTime())) return new Date(Number.NaN);

  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());

  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));

  return monday;
};

export default mondayOfDate;
