"use client";

import { GET_USER_STORIES } from "@/app/_graphql/typeDefs";
import { FetchedStories } from "@/app/_types/App";
import { useQuery } from "@apollo/client/react";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Sparkles, X } from "lucide-react";
import Menu from "../../_components/menu/Menu";
import ThemeToggle from "@/app/_components/themeToggle/ThemeToggle";

export default function StoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const { data, loading } = useQuery<FetchedStories>(GET_USER_STORIES);
  const story = data?.getUserStories.find((item) => item._id === slug);
  const [view, setView] = useState<"book" | "dream">("book");

  if (loading) return <main className="p-8">Loading story…</main>;
  if (!story) return <main className="p-8">Story not found.</main>;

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
        <section className="absolute top-16 ml-[2.5%] flex h-[85%] w-[95%] flex-col overflow-y-auto rounded-[45px] bg-white p-7 shadow-xl dark:bg-[#5b5b5b] lg:ml-0 lg:w-[97.5%]">
          <button
            type="button"
            aria-label="Return to stories"
            onClick={() => router.push("/stories")}
            className="absolute right-7 top-7 z-10 inline-flex size-11 items-center justify-center rounded-full bg-[#393838] text-white transition-colors hover:bg-black dark:bg-white dark:text-[#393838] dark:hover:bg-gray-200"
          >
            <X size={22} aria-hidden="true" />
          </button>
          <header className="mb-10 w-fit max-w-full">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#777] dark:text-gray-300">
              Your story
            </p>
            <h1 className="mt-2 text-4xl font-bold text-[#393838] dark:text-white sm:text-5xl lg:text-6xl">
              {story.title}
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-[#555] dark:text-gray-200">
              {story.description}
            </p>
            <div className="mt-16 grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
              <h2 className="whitespace-nowrap text-2xl font-bold text-[#393838] dark:text-white">
                Choose how to experience it
              </h2>
              <div className="grid min-w-0 grid-cols-2 gap-3">
              <button
                type="button"
                aria-pressed={view === "book"}
                onClick={() => setView("book")}
                className={`inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border px-5 py-3 font-semibold transition-colors ${view === "book" ? "border-[#393838] bg-[#393838] text-white dark:border-white dark:bg-[#393838]" : "border-gray-200 bg-[#f7f7f7] text-[#393838] hover:border-gray-400 dark:border-gray-600 dark:bg-[#494949] dark:text-white"}`}
              >
                <BookOpen size={20} aria-hidden="true" />
                <span>Book</span>
              </button>

              <button
                type="button"
                aria-pressed={view === "dream"}
                onClick={() => setView("dream")}
                className={`inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border px-5 py-3 font-semibold transition-colors ${view === "dream" ? "border-[#393838] bg-[#393838] text-white dark:border-white dark:bg-[#393838]" : "border-gray-200 bg-[#f7f7f7] text-[#393838] hover:border-gray-400 dark:border-gray-600 dark:bg-[#494949] dark:text-white"}`}
              >
                <Sparkles size={20} aria-hidden="true" />
                <span>Dream Building</span>
              </button>
              </div>
              <p className="sr-only" aria-live="polite">
                {view === "book" ? "Book view selected" : "Dream Building view selected"}
              </p>
            </div>
          </header>
        </section>
      </section>
    </motion.main>
  );
}
