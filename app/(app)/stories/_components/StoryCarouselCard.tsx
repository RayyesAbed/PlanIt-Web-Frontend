import { Story } from "@/app/_types/App";
import Image from "next/image";
import selectRandomHeroImage from "../_utils/selectRandomHeroImage";

const StoryCarouselCard = ({
  story,
  index,
  onClick,
}: {
  story: Story;
  index: number;
  onClick: () => void;
}) => {
  return (
    <div onClick={onClick} className="relative h-[26rem] w-full flex cursor-pointer">
      <Image
        src={`/stories/heroes/${selectRandomHeroImage()}`}
        alt="PlanIt superhero image"
        fill
        sizes="100vw"
        className="object-cover object-[center_10%] rounded-[45px] brightness-60"
      />
      <div className="relative w-full flex text-white p-10">
        <div>
          <h2 className="font-bold text-3xl">{story.title}</h2>
          <p className="mt-5">{story.description}</p>
        </div>
        <h1 className="font-bold text-5xl absolute bottom-10 right-10">
          {index + 1}
        </h1>
      </div>
    </div>
  );
};

export default StoryCarouselCard;
