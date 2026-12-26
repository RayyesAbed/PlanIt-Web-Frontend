"use client";

import { useTranslation } from "react-i18next";
import MenuItems from "./MenuItems";
import ProfileMenuItem from "./ProfileMenuItem";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/app/_components/shared/logo/Logo";

const Menu = () => {
  const menuItemLocale = useTranslation("MenuItems");
  const pathName = usePathname();

  return (
    <aside className="z-10 mx-4 mb-4 flex h-[76px] shrink-0 items-center rounded-[28px] bg-white px-3 shadow-sm sm:mx-6 lg:mx-4 lg:my-6 lg:h-[calc(100dvh-48px)] lg:w-[280px] lg:flex-col lg:items-stretch lg:rounded-[30px] lg:px-4 lg:py-6 dark:bg-[#343144]">
      <div className="hidden px-3 lg:block">
        <Logo
          daytimeAlt="PlanIt logo"
          darkAlt="PlanIt logo"
          brandName="PlanIt"
        />
        <p className="ml-1 mt-5 text-[12px] font-bold text-[#817d98]">
          MAKE SPACE FOR EVERYDAY
        </p>
      </div>
      <nav className="flex w-full items-center justify-around gap-1 lg:mt-8 lg:block lg:space-y-2">
        {MenuItems.map((menuItem) => {
          return (
            <Link
              key={menuItem.path}
              href={menuItem.path}
              aria-current={
                menuItem.path.includes(pathName) ? "page" : undefined
              }
              className={`flex size-12 items-center justify-center rounded-2xl transition-colors lg:h-14 lg:w-full lg:justify-start lg:gap-4 lg:px-4 ${menuItem.path.includes(pathName) ? "bg-[#e9e4ff] text-[#725df5]" : "text-[#29243f] hover:bg-[#f3f1fa] dark:text-white dark:hover:bg-[#454153]"}`}
            >
              <span className="shrink-0">{menuItem.icon}</span>
              <span
                className={`hidden text-[17px] font-medium lg:block ${menuItem.path.includes(pathName) ? "font-semibold" : ""}`}
              >
                {menuItemLocale.t(menuItem.locale)}
              </span>
            </Link>
          );
        })}
      </nav>
      <div className="hidden lg:mt-auto lg:block">
        <ProfileMenuItem />
      </div>
    </aside>
  );
};

export default Menu;
