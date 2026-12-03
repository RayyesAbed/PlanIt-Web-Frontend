"use client";

import { motion } from "framer-motion";
import Menu from "../_components/menu/Menu";
import ThemeToggle from "@/app/_components/themeToggle/ThemeToggle";
import StoriesHeader from "./_components/StoriesHeader";

const StoriesPageClient = () => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="h-dvh flex flex-col-reverse lg:flex-row bg-[#EDEDED] dark:bg-[#393838]"
    >
      <Menu />
      <section className="flex-2/3 flex relative">
        <ThemeToggle />
        <StoriesHeader />
      </section>
    </motion.main>
  );
};

export default StoriesPageClient;
