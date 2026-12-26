import Link from "next/link";
import { useSearchParams } from "next/navigation";

const TaskNavigationItem = ({
  text,
  queryParams,
}: {
  text: string;
  queryParams: Record<string, string>;
}) => {
  const searchParams = useSearchParams();
  const queryString = new URLSearchParams(queryParams).toString();

  const isActive = Object.entries(queryParams).every(
    ([key, value]) => searchParams.get(key) === value,
  );

  return (
    <Link
      href={`/tasks?${queryString}`}
      className={`inline-flex min-w-[100px] justify-center rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${isActive ? "bg-[#29243f] text-white dark:bg-[#725df5]" : "bg-white text-[#817d98] hover:bg-[#eeeaff] dark:bg-[#343144]"}`}
    >
      <li>{text}</li>
    </Link>
  );
};

const TasksNavigation = () => {
  return (
    <ul className="flex flex-wrap gap-2">
      <TaskNavigationItem text="Today" queryParams={{ dueDate: "today" }} />
      <TaskNavigationItem text="Upcoming" queryParams={{ dueDate: "future" }} />
      <TaskNavigationItem
        text="Completed"
        queryParams={{ isCompleted: "true", isDue: "false" }}
      />
      <TaskNavigationItem
        text="Overdue"
        queryParams={{ isCompleted: "false", isDue: "true" }}
      />
    </ul>
  );
};

export default TasksNavigation;
