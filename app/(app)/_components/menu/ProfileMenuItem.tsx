"use client";

import { GET_USER_DATA } from "@/app/_graphql/typeDefs";
import { GetUserDataQuery } from "@/app/_types/Auth";
import { useQuery } from "@apollo/client/react";
import { Sparkles } from "lucide-react";

const ProfileMenuItem = () => {
  const { data } = useQuery<GetUserDataQuery>(GET_USER_DATA);
  const user = data?.getUserData;

  return (
    <section className="flex min-h-[90px] items-center gap-4 rounded-[22px] bg-[#f4f2ec] px-4 dark:bg-[#454153]">
      <Sparkles
        className="shrink-0 text-[#725df5]"
        size={22}
        fill="currentColor"
      />
      <div className="min-w-0">
        <p className="truncate font-semibold text-[#29243f] dark:text-white">
          {user?.name ?? "Your profile"}
        </p>
        <p className="mt-1 text-sm text-[#817d98]">
          {user?.points ?? 0} XP <span className="px-1">·</span>
          {user?.subscription.name ?? "Free"}
        </p>
      </div>
    </section>
  );
};

export default ProfileMenuItem;
