"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Plus, Search, Sparkles } from "lucide-react";
import { FetchedTasks, Task } from "@/app/_types/App";
import { GET_USER_TASKS } from "@/app/_graphql/typeDefs";
import { useQuery } from "@apollo/client/react";
import Dialog from "../../_components/dialog/shared/Dialog";
import TaskDialog from "../../_components/dialog/task/TaskDialog";
import TaskComponent from "./Task";
import TasksNavigation from "./TasksNavigation";
import filterTasksOnNavigation from "../_utils/filterTasksOnNavigation";

const TasksHeader = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [currentTask, setCurrentTask] = useState<Task>({
    name: "",
    description: "",
    dueDate: new Date(),
    priority: "Someday",
    points: 10,
    isCompleted: false,
    isDue: false,
  });
  const searchParams = useSearchParams();
  const { data } = useQuery<FetchedTasks>(GET_USER_TASKS);

  const tasks = useMemo(
    () =>
      (data?.getUserTasks ?? []).filter(
        (task) =>
          filterTasksOnNavigation(task, searchParams) &&
          task.name.toLowerCase().includes(search.toLowerCase()),
      ),
    [data, searchParams, search],
  );

  const week = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + index - ((date.getDay() + 6) % 7));
    return date;
  });

  return (
    <main className="relative min-w-0 flex-1 overflow-y-auto bg-[#f8f7f4] px-5 py-7 text-[#29243f] sm:px-8 lg:px-12 lg:py-10 dark:bg-[#242231] dark:text-white">
      <Dialog isOpen={isDialogOpen} setIsOpen={setIsDialogOpen}>
        <TaskDialog
          currentTask={currentTask}
          setCurrentTask={setCurrentTask}
          setIsOpen={setIsDialogOpen}
        />
      </Dialog>
      <header className="mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-[#817d98]">
            Your daily plan
          </p>
          <h1 className="mt-1 text-4xl font-bold">Tasks</h1>
        </div>
        <button
          onClick={() => setIsDialogOpen(true)}
          className="flex items-center gap-2 rounded-2xl bg-[#725df5] px-5 py-3.5 font-semibold text-white transition hover:bg-[#624ce8]"
        >
          <Plus size={18} /> Add task
        </button>
      </header>
      <section className="relative mb-8 overflow-hidden rounded-[28px] bg-[#725df5] px-7 py-7 text-white sm:px-8 sm:py-8">
        <Sparkles
          className="absolute right-8 top-8 text-lime-300"
          size={28}
          fill="currentColor"
        />
        <span className="inline-block rounded-xl bg-white/25 px-4 py-2 text-sm font-semibold">
          YOUR DAILY PLAN
        </span>
        <h2 className="mt-4 text-3xl font-bold">Make today count.</h2>
        <p className="mt-1 text-lg text-white/85">
          One small step can make a big difference.
        </p>
      </section>
      <section>
        <div className="mb-4 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="mb-3 text-2xl font-bold">Your tasks</h2>
            <TasksNavigation />
          </div>
          <label className="flex h-12 w-full items-center gap-3 rounded-2xl bg-white px-5 text-[#817d98] xl:max-w-[420px] dark:bg-[#343144]">
            <Search size={16} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full bg-transparent outline-none placeholder:text-[#817d98]"
              placeholder="Search for a task..."
            />
          </label>
        </div>
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_355px]">
          <div className="max-h-[min(56vh,620px)] min-h-28 overflow-y-auto rounded-[24px] pr-2">
            {tasks.length ? (
              tasks.map((task) => <TaskComponent key={task._id} task={task} />)
            ) : (
              <p className="rounded-3xl bg-white p-7 text-[#817d98] dark:bg-[#343144]">
                No tasks found.
              </p>
            )}
          </div>
          <aside className="h-fit rounded-[24px] bg-white p-6 dark:bg-[#343144]">
            <h3 className="text-xl font-bold">Your week</h3>
            <p className="mt-1 text-sm text-[#817d98]">
              A little progress, every day.
            </p>
            <div className="mt-8 grid grid-cols-7 gap-1.5">
              {week.map((date) => (
                <div
                  key={date.toISOString()}
                  className={`flex h-[68px] flex-col items-center justify-center rounded-2xl text-sm font-semibold ${date.getDay() == new Date().getDay() ? "text-white bg-[#29243f] dark:bg-[#725df5]" : "bg-[#f4f2ec] text-[#817d98] dark:bg-[#454153]"}`}
                >
                  <span className="text-xs">
                    {date
                      .toLocaleDateString(undefined, { weekday: "short" })
                      .slice(0, 1)}
                  </span>
                  <span className="mt-1">{date.getDate()}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
};

export default TasksHeader;
