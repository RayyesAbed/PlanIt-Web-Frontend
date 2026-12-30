"use client";

import { useQuery } from "@apollo/client/react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bell,
  CircleHelp,
  Grid3X3,
  Moon,
  Shield,
  Sparkles,
} from "lucide-react";
import Menu from "../_components/menu/Menu";
import { GET_USER_DATA } from "@/app/_graphql/typeDefs";
import type { GetUserDataQuery } from "@/app/_types/Auth";
import SettingsGroup from "./_components/SettingsGroup";
import SettingsRow from "./_components/SettingsRow";
import Link from "next/link";

const SettingsPageClient = () => {
  const { t, i18n } = useTranslation("Settings");
  const { data, loading, error } = useQuery<GetUserDataQuery>(GET_USER_DATA);
  const user = data?.getUserData;
  const plan = user?.subscription?.name || t("freePlan");

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      dir={i18n.language === "ar" ? "rtl" : "ltr"}
      className="flex h-dvh flex-col-reverse bg-[#f8f7f4] text-[#29243f] lg:flex-row dark:bg-[#242231] dark:text-white"
    >
      <Menu />
      <section className="min-h-0 min-w-0 flex-1 overflow-y-auto px-5 py-7 sm:px-8 lg:px-11 lg:py-10">
        <div className="mx-auto max-w-[1120px]">
          <header className="mb-7">
            <p className="text-[11px] font-bold uppercase tracking-wide text-[#817d98]">
              {t("eyebrow")}
            </p>
            <h1 className="mt-1 text-3xl font-bold leading-tight sm:text-[34px]">
              {t("title")}
            </h1>
          </header>

          <Link
            href="/settings/account"
            type="button"
            className="mb-9 flex w-full items-center gap-5 rounded-[22px] bg-[#e9e4ff] px-5 py-5 text-start transition hover:bg-[#e2dcff] sm:px-6 dark:bg-[#39334f]"
          >
            <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#725df5] text-white">
              <Sparkles size={25} fill="currentColor" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[17px] font-bold">
                {t("spaceTitle")}
              </span>
              <span className="mt-1 block truncate text-[13px] text-[#817d98]">
                {loading
                  ? t("loading")
                  : error
                    ? t("loadError")
                    : (user?.name ?? t("yourAccount"))}
                <span className="px-2">·</span>
                {t("personalAccount")}
                <span className="px-2">·</span>
                {plan}
              </span>
            </span>
            <span aria-hidden="true" className="text-2xl leading-none">
              ›
            </span>
          </Link>

          <div className="mb-8 grid gap-6 md:grid-cols-2 md:gap-7">
            <SettingsGroup title={t("preferences")}>
              <SettingsRow
                to="notifications"
                icon={<Bell size={18} />}
                title={t("notifications")}
                description={t("notificationsDescription")}
              />
              <SettingsRow
                to="appearance"
                icon={<Moon size={18} />}
                title={t("appearance")}
                description={t("appearanceDescription")}
              />
              <SettingsRow
                to="planning"
                icon={<Grid3X3 size={18} />}
                title={t("planning")}
                description={t("planningDescription")}
              />
            </SettingsGroup>
            <SettingsGroup title={t("yourAccount")}>
              <SettingsRow
                to="account"
                icon={<Shield size={19} />}
                title={t("accountPrivacy")}
                description={t("accountPrivacyDescription")}
              />
              <SettingsRow
                to="help"
                icon={<CircleHelp size={19} />}
                title={t("helpSupport")}
                description={t("helpSupportDescription")}
              />
            </SettingsGroup>
          </div>

          <a
            href="/store"
            className="group flex min-h-[89px] items-center justify-between rounded-[22px] bg-[#d9f75e] px-5 py-4 text-[#29243f] transition hover:bg-[#d2ef50] sm:px-6"
          >
            <span>
              <span className="block text-[17px] font-bold">
                {t("promoTitle")}
              </span>
              <span className="mt-1 block text-[13px]">
                {t("promoDescription", { points: user?.points ?? 0 })}
              </span>
            </span>
            <ArrowUpRight
              size={22}
              strokeWidth={3}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <p className="mt-9 text-[10px] font-bold uppercase tracking-wide text-[#817d98]">
            {t("footer")}
          </p>
        </div>
      </section>
    </motion.main>
  );
};

export default SettingsPageClient;
