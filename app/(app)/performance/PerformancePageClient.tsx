"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { useQuery } from "@apollo/client/react";
import Menu from "../_components/menu/Menu";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/app/_components/shared/ui/chart";
import { GET_USER_TASKS } from "@/app/_graphql/typeDefs";
import type { FetchedTasks } from "@/app/_types/App";
import mondayOfDate from "./_utils/mondayOfDate";
import getMonthWeeks from "./_utils/getMonthWeeks";
import getTaskSummary from "./_utils/getTaskSummary";
import getCompletionStreak from "./_utils/getCompletionStreak";
import type { TaskSummary } from "./_utils/getTaskSummary";

type Period = "week" | "month";
type ChartItem = TaskSummary & { day: string; dayKey?: string };

const DAY_KEYS = [
  "dayMon",
  "dayTue",
  "dayWed",
  "dayThu",
  "dayFri",
  "daySat",
  "daySun",
];

const PerformancePageClient = () => {
  const { t, i18n } = useTranslation("Performance");
  const [period, setPeriod] = useState<Period>("week");

  const { data, loading, error } = useQuery<FetchedTasks>(GET_USER_TASKS);
  const tasks = data?.getUserTasks ?? [];

  const now = new Date();
  const locale = i18n.resolvedLanguage ?? i18n.language;

  const weekStart = mondayOfDate(now);
  const weekEnd = new Date(
    weekStart.getFullYear(),
    weekStart.getMonth(),
    weekStart.getDate() + 6,
  );

  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const formatRange = (start: Date, end: Date) =>
    new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).formatRange(start, end);

  const weeklyData: ChartItem[] = DAY_KEYS.map((dayKey, index) => {
    const date = new Date(
      weekStart.getFullYear(),
      weekStart.getMonth(),
      weekStart.getDate() + index,
    );
    return { dayKey, day: t(dayKey), ...getTaskSummary(tasks, date) };
  });

  const monthWeeks = getMonthWeeks(now);
  const monthlyData: ChartItem[] = monthWeeks.map(({ start, end }) => ({
    day: new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "short",
    }).formatRange(start, end),
    ...getTaskSummary(tasks, start, end),
  }));

  const weeklySummary = getTaskSummary(tasks, weekStart, weekEnd);
  const monthlySummary = getTaskSummary(tasks, monthStart, monthEnd);

  const currentDay = weeklyData[(now.getDay() + 6) % 7];
  const chartData = period === "week" ? weeklyData : monthlyData;
  const summary = period === "week" ? weeklySummary : monthlySummary;
  const strongestDay = chartData.reduce(
    (best, item) => (item.completed > best.completed ? item : best),
    chartData[0],
  );
  const streak = getCompletionStreak(tasks, now);

  const chartConfig = {
    completed: { label: t("completed"), color: "#725df5" },
    due: { label: t("due"), color: "#c9bfff" },
    total: { label: t("totalTasks"), color: "#ffffff" },
  } satisfies ChartConfig;

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      dir={i18n.language === "ar" ? "rtl" : "ltr"}
      className="flex h-dvh flex-col-reverse bg-[#f8f7f4] text-[#29243f] lg:flex-row dark:bg-[#242231] dark:text-white"
    >
      <Menu />
      <section className="relative min-h-0 min-w-0 flex-1 overflow-y-auto px-5 py-7 sm:px-8 lg:px-11 lg:py-10">
        <div className="mx-auto max-w-[1120px]">
          <header className="mb-4 flex flex-wrap items-end justify-between gap-4 pr-0 sm:pr-28">
            <div className="flex-4/5">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#817d98]">
                {t("eyebrow")}
              </p>
              <h1 className="mt-1 text-3xl font-bold leading-tight sm:text-[34px]">
                {t("title")}
              </h1>
              <p className="mt-1 text-sm">
                {period === "week"
                  ? formatRange(weekStart, weekEnd)
                  : formatRange(monthStart, monthEnd)}
                <span className="px-1 text-[#817d98]">·</span>
                <span className="text-[#817d98]">
                  {loading
                    ? t("loading")
                    : error
                      ? t("loadError")
                      : t("liveData")}
                </span>
              </p>
            </div>
            <div
              aria-label={t("periodSelector")}
              className="flex rounded-full bg-[#e9e4ff] p-1 dark:bg-[#39334f] absolute right-12"
            >
              {(["week", "month"] as const).map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={period === value}
                  onClick={() => setPeriod(value)}
                  className={`rounded-full px-5 py-2 text-[13px] font-medium capitalize transition-colors ${period === value ? "bg-[#725df5] text-white" : "text-[#29243f] hover:bg-white/60 dark:text-white"}`}
                >
                  {t(value)}
                </button>
              ))}
            </div>
          </header>

          <div className="mb-3 grid gap-3 sm:grid-cols-3">
            <SummaryCard
              title={t("completed")}
              value={summary.completed}
              detail={
                period === "week" ? t("doneThisWeek") : t("doneThisMonth")
              }
              tone="lime"
            />
            <SummaryCard
              title={t("due")}
              value={summary.due}
              detail={period === "week" ? t("dueThisWeek") : t("dueThisMonth")}
              tone="white"
            />
            <SummaryCard
              title={t("totalTasks")}
              value={summary.total}
              detail={t(period === "week" ? "acrossSevenDays" : "acrossMonth")}
              tone="lavender"
            />
          </div>

          <section
            className="mb-3 rounded-[24px] bg-white px-5 py-4 sm:px-6 dark:bg-[#343144]"
            aria-labelledby="activity-heading"
          >
            <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
              <h2 id="activity-heading" className="text-[17px] font-bold">
                {period === "week" ? t("dailyActivity") : t("weeklyActivity")}
              </h2>
              <div className="flex items-center gap-3 text-[11px]">
                <Legend color="#725df5" label={t("completed")} />
                <Legend color="#c9bfff" label={t("due")} />
                <Legend color="#ffffff" label={t("totalTasks")} outlined />
              </div>
            </div>
            <ChartContainer
              config={chartConfig}
              className="h-[175px] w-full aspect-auto sm:h-[190px]"
            >
              <BarChart
                data={chartData}
                margin={{ top: 8, right: 4, left: -12, bottom: 0 }}
                barCategoryGap={period === "week" ? "34%" : "38%"}
              >
                <CartesianGrid vertical={false} stroke="#e9e5ed" />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#29243f", fontSize: 11 }}
                  interval={0}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#817d98", fontSize: 10 }}
                  allowDecimals={false}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent />}
                />
                <Bar
                  dataKey="completed"
                  fill="var(--color-completed)"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={14}
                />
                <Bar
                  dataKey="due"
                  fill="var(--color-due)"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={14}
                />
                <Bar
                  dataKey="total"
                  fill="var(--color-total)"
                  stroke="#817d98"
                  strokeWidth={1.3}
                  radius={[4, 4, 0, 0]}
                  maxBarSize={14}
                />
              </BarChart>
            </ChartContainer>
            <div className="mt-1 flex flex-wrap justify-between gap-2 text-[11px]">
              <p>
                {period === "week"
                  ? new Intl.DateTimeFormat(locale, {
                      weekday: "short",
                      day: "numeric",
                      month: "short",
                    }).format(now)
                  : formatRange(monthStart, monthEnd)}
                <span className="px-1">·</span>
                {period === "week"
                  ? t("weekTotals", currentDay)
                  : t("monthTotals", monthlySummary)}
              </p>
              <p className="text-[#817d98]">{t("chartNote")}</p>
            </div>
          </section>

          <section
            className="mb-3 flex flex-col justify-between gap-5 rounded-[24px] bg-[#e9e4ff] px-5 py-5 sm:flex-row sm:items-center sm:px-6 dark:bg-[#39334f]"
            aria-label={t("streakTitle", { days: streak.current })}
          >
            <div>
              <h2 className="text-[25px] font-bold leading-tight">
                {t("streakTitle", { days: streak.current })}
              </h2>
              <p className="mt-1 text-xs text-[#625d73] dark:text-[#d4cfee]">
                {t("streakSubtitle")}
              </p>
              <p className="mt-1 text-[11px]">
                {t("bestStreak", { days: streak.best })}{" "}
                <span className="px-1">·</span> {t("nextMilestone")}
              </p>
            </div>
            <div className="w-full max-w-[330px]">
              <div className="grid grid-cols-7 gap-2">
                {DAY_KEYS.map((dayKey, index) => (
                  <div
                    key={dayKey}
                    className="flex flex-col items-center gap-1 text-[10px]"
                  >
                    <span>{t(dayKey)}</span>
                    <span
                      className={`flex size-8 items-center justify-center rounded-full ${streak.week[index] ? "bg-[#c9bfff] text-[#29243f]" : "bg-white/70 text-[#817d98] dark:bg-white/10 dark:text-[#d4cfee]"}`}
                      aria-label={t(
                        streak.week[index] ? "dayCompleted" : "dayNotCompleted",
                        { day: t(dayKey) },
                      )}
                    >
                      {streak.week[index] ? <CheckMark /> : "·"}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-center text-[10px] text-[#625d73] dark:text-[#d4cfee]">
                {t("streakHint")}
              </p>
            </div>
          </section>

          <section
            className="flex items-center justify-between gap-4 rounded-[22px] bg-[#332b55] px-5 py-3.5 text-white sm:px-6"
            aria-label={t(
              period === "week" ? "strongestDayTitle" : "strongestWeekTitle",
              { day: strongestDay.day },
            )}
          >
            <div>
              <h2 className="text-[15px] font-semibold">
                {t(
                  period === "week"
                    ? "strongestDayTitle"
                    : "strongestWeekTitle",
                  { day: strongestDay.day },
                )}
              </h2>
              <p className="mt-1 text-xs text-white/80">
                {t("strongestDayDetail", { count: strongestDay.completed })}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-2xl font-bold leading-none">
                {strongestDay.completed}
              </p>
              <p className="mt-1 text-[10px]">{t("tasksDone")}</p>
            </div>
          </section>
          <p className="mt-3 text-center text-[10px] text-[#817d98]">
            {t("dataNote")}
          </p>
        </div>
      </section>
    </motion.main>
  );
};

function SummaryCard({
  title,
  value,
  detail,
  tone,
}: {
  title: string;
  value: number;
  detail: string;
  tone: "lime" | "white" | "lavender";
}) {
  const tones = {
    lime: "bg-[#d8f85a]",
    white: "bg-white dark:bg-[#343144]",
    lavender: "bg-[#e9e4ff] dark:bg-[#39334f]",
  };
  return (
    <article
      className={`flex min-h-[86px] items-center justify-between rounded-[22px] px-5 py-3 ${tones[tone]}`}
    >
      <div>
        <h2 className="text-sm font-medium">{title}</h2>
        <p className="mt-2 text-[11px] text-[#625d73] dark:text-[#d4cfee]">
          {detail}
        </p>
      </div>
      <span className="self-start text-[30px] font-bold leading-none">
        {value}
      </span>
    </article>
  );
}

function Legend({
  color,
  label,
  outlined = false,
}: {
  color: string;
  label: string;
  outlined?: boolean;
}) {
  return (
    <span className="flex items-center gap-1.5">
      <span
        className={`size-2 rounded-[2px] ${outlined ? "border border-[#817d98]" : ""}`}
        style={{ backgroundColor: color }}
      />
      {label}
    </span>
  );
}

function CheckMark() {
  return (
    <span aria-hidden="true" className="text-[15px] font-bold">
      ✓
    </span>
  );
}

export default PerformancePageClient;
