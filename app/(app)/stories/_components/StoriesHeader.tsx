"use client";

import { GET_USER_STORIES } from "@/app/_graphql/typeDefs";
import { FetchedStories } from "@/app/_types/App";
import { useQuery } from "@apollo/client/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/app/_components/shared/ui/carousel";
import StoryCarouselCard from "./StoryCarouselCard";

const StoriesHeader = () => {
  const { data } = useQuery<FetchedStories>(GET_USER_STORIES);
  const router = useRouter();

  return (
      <section className="bg-white dark:bg-[#5b5b5b] absolute top-16 p-7 w-[95%] lg:w-[97.5%] ml-[2.5%] lg:ml-0 h-[85%] rounded-[45px] shadow-xl overflow-hidden">
        <section className="flex items-center">
          <h1 className="hidden lg:block text-[#393838] dark:text-white text-[36px] font-bold">
            Stories
          </h1>

          <input
            className="bg-[#3E3E3E] text-white px-5 py-2 flex-1/3 rounded-[45px] font-semibold mr-5 lg:mx-24"
            placeholder="Search for a story..."
          />

          <Image
            src="./stories/sparkles.svg"
            width={55}
            height={55}
            alt="Story generation icon"
            className="cursor-pointer"
          />
        </section>
        <section className="flex h-[70vh] justify-center items-center">
          <Carousel className="w-[92.5%]">
            <CarouselContent>
              {data?.getUserStories.map(
                (story, index) =>
                  (
                    <CarouselItem key={story._id ?? index}>
                      <StoryCarouselCard
                        story={story}
                        index={index}
                        onClick={() => {
                          if (!story._id) return;
                          router.push(`/stories/${encodeURIComponent(story._id)}`);
                        }}
                      />
                    </CarouselItem>
                  ),
              )}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </section>
      </section>
  );
};

export default StoriesHeader;
