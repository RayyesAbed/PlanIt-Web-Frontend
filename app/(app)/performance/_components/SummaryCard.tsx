export default function SummaryCard({
  title,
  value,
  detail,
  tone,
}: {
  title: string;
  value: number;
  detail: string;
  tone: "lime" | "white" | "lavender";
}) {
  const tones = {
    lime: "bg-[#d8f85a]",
    white: "bg-white dark:bg-[#343144]",
    lavender: "bg-[#e9e4ff] dark:bg-[#39334f]",
  };
  return (
    <article
      className={`flex min-h-[86px] items-center justify-between rounded-[22px] px-5 py-3 ${tones[tone]}`}
    >
      <div>
        <h2 className="text-sm font-medium">{title}</h2>
        <p className="mt-2 text-[11px] text-[#625d73] dark:text-[#d4cfee]">
          {detail}
        </p>
      </div>
      <span className="self-start text-[30px] font-bold leading-none">
        {value}
      </span>
    </article>
  );
}
