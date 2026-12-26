"use client";

import { motion } from "framer-motion";
import ThemeToggle from "@/app/_components/themeToggle/ThemeToggle";
import Menu from "../_components/menu/Menu";
import TasksHeader from "./_components/TasksHeader";

const TasksPageClient = () => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="h-dvh flex flex-col-reverse lg:flex-row bg-[#f8f7f4] dark:bg-[#242231]"
    >
      <Menu />
      <section className="flex min-h-0 min-w-0 flex-1">
        <ThemeToggle />
        <TasksHeader />
      </section>
    </motion.main>
  );
};

export default TasksPageClient;
