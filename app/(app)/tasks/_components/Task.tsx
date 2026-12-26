"use client";

import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { Pencil, Trash2 } from "lucide-react";
import { Task } from "@/app/_types/App";
import {
  COMPLETE_TASK,
  DELETE_TASK,
  GET_USER_TASKS,
} from "@/app/_graphql/typeDefs";
import formatTime from "@/app/_utils/formatTime";
import { Spinner } from "@/app/_components/shared/ui/spinner";
import Dialog from "../../_components/dialog/shared/Dialog";
import EditTaskDialog from "../../_components/dialog/task/EditTaskDialog";
import mapTaskToIcon from "../_utils/mapTaskToIcon";

const TaskComponent = ({ task }: { task: Task }) => {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [completeTask, { loading }] = useMutation<Task>(COMPLETE_TASK, {
    refetchQueries: [{ query: GET_USER_TASKS }],
  });
  const [deleteTask] = useMutation<Task>(DELETE_TASK, {
    refetchQueries: [{ query: GET_USER_TASKS }],
  });
  const taskData = {
    _id: task._id,
    name: task.name,
    description: task.description,
    dueDate: task.dueDate,
    priority: task.priority,
    points: task.points,
    isCompleted: task.isCompleted,
    isDue: task.isDue,
  };

  const TaskIcon = mapTaskToIcon(task.name);

  return (
    <article className="mb-3 flex min-h-[92px] items-center gap-4 rounded-[22px] bg-white px-5 py-4 dark:bg-[#343144] sm:gap-5 sm:px-6">
      <button
        aria-label={task.isCompleted ? "Mark task incomplete" : "Complete task"}
        onClick={() => completeTask({ variables: { data: taskData } })}
        className={`flex size-12 shrink-0 items-center justify-center rounded-2xl transition hover:scale-105 ${task.isCompleted ? "bg-[#c9f45a] text-[#29243f]" : "bg-[#ff7379] text-white"}`}
      >
        {loading ? <Spinner className="size-5" /> : <TaskIcon />}
      </button>
      <div className="min-w-0 flex-1">
        <h3
          className={`truncate text-lg font-semibold ${task.isCompleted ? "text-[#817d98] line-through" : ""}`}
        >
          {task.name}
        </h3>
        <p className="mt-1 text-sm text-[#817d98]">
          {formatTime(task.dueDate)} <span className="px-1">·</span>
          {task.priority}
        </p>
      </div>
      <span className="hidden rounded-xl bg-[#e8e3ff] px-4 py-2 text-sm font-bold text-[#725df5] sm:inline-block">
        +{task.points} XP
      </span>
      {!task.isDue && !task.isCompleted && (
        <button
          aria-label="Edit task"
          onClick={() => setIsEditOpen(true)}
          className="rounded-xl bg-[#fff4df] p-2.5 text-[#efa93f] hover:bg-[#ffedca]"
        >
          <Pencil size={20} />
        </button>
      )}
      <button
        aria-label="Delete task"
        onClick={() => deleteTask({ variables: { data: taskData } })}
        className="rounded-xl bg-[#ffe4e4] p-2.5 text-[#ff6269] hover:bg-[#ffd3d3]"
      >
        <Trash2 size={20} />
      </button>
      <Dialog isOpen={isEditOpen} setIsOpen={setIsEditOpen}>
        <EditTaskDialog currentTask={task} setIsOpen={setIsEditOpen} />
      </Dialog>
    </article>
  );
};

export default TaskComponent;
