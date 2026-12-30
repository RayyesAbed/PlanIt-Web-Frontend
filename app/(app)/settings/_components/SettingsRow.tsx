import Link from "next/link";
import type { ReactNode } from "react";

const SettingsRow = ({
  to,
  icon,
  title,
  description,
}: {
  to: string;
  icon: ReactNode;
  title: string;
  description: string;
}) => (
  <Link
    href={`/settings/${to}`}
    type="button"
    className="flex min-h-[72px] w-full items-center gap-4 rounded-xl px-1 text-start transition hover:bg-[#f8f7f4] dark:hover:bg-[#454153]"
  >
    <span className="flex size-10 shrink-0 items-center justify-center rounded-[14px] bg-[#f4f2ec] text-[#29243f] dark:bg-[#454153] dark:text-white">
      {icon}
    </span>
    <span className="min-w-0 flex-1">
      <span className="block text-[14px] font-semibold">{title}</span>
      <span className="mt-1 block text-[12px] text-[#817d98]">
        {description}
      </span>
    </span>
    <span
      aria-hidden="true"
      className="px-2 text-xl leading-none text-[#817d98]"
    >
      &rsaquo;
    </span>
  </Link>
);

export default SettingsRow;
