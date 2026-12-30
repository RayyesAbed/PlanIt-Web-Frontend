import type { ReactNode } from "react";

const SettingsGroup = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <section>
    <h2 className="mb-2 text-[20px] font-bold">{title}</h2>
    <div className="overflow-hidden rounded-[22px] bg-white px-3 py-1 dark:bg-[#343144]">
      {children}
    </div>
  </section>
);

export default SettingsGroup;
