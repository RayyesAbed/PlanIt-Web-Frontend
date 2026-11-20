import Image from "next/image";

const StoriesHeader = () => {
  return (
    <section className="bg-white dark:bg-[#5b5b5b] absolute top-16 p-7 w-[95%] lg:w-[97.5%] ml-[2.5%] lg:ml-0 h-[85%] rounded-[45px] shadow-xl overflow-scroll">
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
    </section>
  );
};

export default StoriesHeader;
