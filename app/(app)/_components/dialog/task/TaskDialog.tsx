import { Button } from "@/app/_components/shared/ui/button";
import { DateTimePicker } from "@/app/_components/shared/ui/datetime";
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/app/_components/shared/ui/field";
import { Input } from "@/app/_components/shared/ui/input";
import { Spinner } from "@/app/_components/shared/ui/spinner";
import { Textarea } from "@/app/_components/shared/ui/textarea";
import { ADD_TASK, GET_USER_TASKS } from "@/app/_graphql/typeDefs";
import { Task } from "@/app/_types/App";
import { useMutation } from "@apollo/client/react";
import { Dispatch, SetStateAction } from "react";
import { useTranslation } from "react-i18next";
import { X } from "lucide-react";

const TaskDialog = ({
  currentTask,
  setCurrentTask,
  setIsOpen,
}: {
  currentTask: Task;
  setCurrentTask: Dispatch<SetStateAction<Task>>;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}) => {
  const taskLocale = useTranslation("Tasks");

  const [addTask, { loading }] = useMutation<Task>(ADD_TASK, {
    refetchQueries: [{ query: GET_USER_TASKS }],
  });

  const handleAddTask = (event: React.MouseEvent) => {
    event.preventDefault();

    addTask({
      variables: {
        data: currentTask,
      },
    });

    if (currentTask.name == "") {
      alert("Task name is missing");
    } else {
      setCurrentTask({
        name: "",
        description: "",
        dueDate: new Date(),
        priority: "Someday",
        points: 10,
        isCompleted: false,
        isDue: false,
      });

      setIsOpen(false);
    }
  };

  const handleCancelTask = () => {
    setIsOpen(false);
  };

  return (
    <>
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#29243f] dark:text-white">
          {taskLocale.t("addTask")}
        </h1>
        <button
          type="button"
          aria-label={taskLocale.t("cancel")}
          onClick={handleCancelTask}
          className="flex size-8 items-center justify-center rounded-full bg-[#f4f2ec] text-[#555] transition hover:bg-[#e9e6df]"
        >
          <X size={16} />
        </button>
      </header>
      <FieldGroup className="mt-5 gap-4">
        <Field>
          <FieldLabel htmlFor="fieldgroup-name">
            {taskLocale.t("taskName")}
          </FieldLabel>
          <Input
            className="h-11 rounded-[14px] border-0 bg-[#f4f2ec] px-4 text-sm shadow-none"
            id="fieldgroup-name"
            placeholder={taskLocale.t("taskNamePlaceholder")}
            value={currentTask.name}
            onChange={(event) =>
              setCurrentTask({ ...currentTask, name: event.target.value })
            }
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="fieldgroup-description">
            {taskLocale.t("description")}
          </FieldLabel>
          <Textarea
            className="min-h-[86px] rounded-[14px] border-0 bg-[#f4f2ec] px-4 py-3 text-sm shadow-none"
            id="fieldgroup-description"
            placeholder={taskLocale.t("descriptionPlaceholder")}
            value={currentTask.description}
            onChange={(event) =>
              setCurrentTask({
                ...currentTask,
                description: event.target.value,
              })
            }
          />
        </Field>
        <Field>
          <FieldLabel>{taskLocale.t("dueDate")}</FieldLabel>
          <DateTimePicker date={currentTask.dueDate} setDate={setCurrentTask} />
        </Field>
        <Field>
          <FieldLabel>{taskLocale.t("priority")}</FieldLabel>
          <section className="flex items-center gap-2 text-center">
            <div
              className={`flex-1 rounded-[14px] py-2.5 px-3 text-sm font-semibold cursor-pointer transition active:scale-95 ${currentTask.priority == "Someday" ? "bg-[#725df5] text-white" : "bg-[#f4f2ec] text-[#29243f]"}`}
              onClick={() =>
                setCurrentTask({ ...currentTask, priority: "Someday" })
              }
            >
              {taskLocale.t("someday")}
            </div>
            <div
              className={`flex-1 rounded-[14px] py-2.5 px-3 text-sm font-semibold cursor-pointer transition active:scale-95 ${currentTask.priority == "Focus" ? "bg-[#725df5] text-white" : "bg-[#f4f2ec] text-[#29243f]"}`}
              onClick={() =>
                setCurrentTask({ ...currentTask, priority: "Focus" })
              }
            >
              {taskLocale.t("focus")}
            </div>
            <div
              className={`flex-1 rounded-[14px] py-2.5 px-3 text-sm font-semibold cursor-pointer transition active:scale-95 ${currentTask.priority == "Asap!" ? "bg-[#725df5] text-white" : "bg-[#f4f2ec] text-[#29243f]"}`}
              onClick={() =>
                setCurrentTask({ ...currentTask, priority: "Asap!" })
              }
            >
              {taskLocale.t("asap")}
            </div>
          </section>
        </Field>
        <section className="mb-0 flex gap-2 pt-1">
          <Button
            className="order-2 flex-1 cursor-pointer active:scale-97 rounded-[14px] bg-[#725df5] py-5 text-sm text-white hover:bg-[#624ce8]"
            onClick={handleAddTask}
          >
            {loading ? <Spinner className="size-6" /> : taskLocale.t("add")}
          </Button>
          <Button
            className="order-1 flex-1 cursor-pointer active:scale-97 rounded-[14px] bg-[#f4f2ec] py-5 text-sm text-[#29243f] hover:bg-[#e9e6df]"
            onClick={handleCancelTask}
          >
            {taskLocale.t("cancel")}
          </Button>
        </section>
      </FieldGroup>
    </>
  );
};

export default TaskDialog;
