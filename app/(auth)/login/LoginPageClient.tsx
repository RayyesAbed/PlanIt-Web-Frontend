"use client";

import { ChangeEvent, Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import RandomLoginModel from "./_components/RandomLoginModel";
import Logo from "@/app/_components/shared/logo/Logo";
import { Input } from "@/app/_components/shared/ui/input";
import ProviderButton from "@/app/_components/auth/ProviderButton";
import loginUser from "./_actions/loginUser";
import useMediaQuery from "@/app/_hooks/useMediaQuery";
import LoginCredentials from "./_types/LoginCredentials";
import resetPasswordRequest from "./_actions/resetPasswordRequest";
import useAsyncFormAction from "@/app/_hooks/useAsyncFormAction";
import SpinnerFeedback from "@/app/_components/shared/ui/spinnerFeedback";
import continueWithProvider from "../_actions/continueWithProvider";
import { CircleAlert, CircleCheck } from "lucide-react";

const LoginPageClient = () => {
  const router = useRouter();
  const isDesktop = useMediaQuery("(min-width: 1280px)");
  const [loginCredentials, setLoginCredentials] = useState<LoginCredentials>({
    email: "",
    password: "",
  });
  const [action, setAction] = useState<"login" | "reset-password">("login");
  const { run, pending, success, error, responseData, setResponseData } =
    useAsyncFormAction();
  const statusLocale = useTranslation("FormStatus");
  const loginLocale = useTranslation("Login");
  const authLocale = useTranslation("AuthAccessibility");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      if (action === "login") {
        const response = await run(() => loginUser(loginCredentials));
        setResponseData(statusLocale.t(response));
        router.push("/tasks");
      } else {
        const response = await run(() =>
          resetPasswordRequest(loginCredentials.email),
        );
        setResponseData(statusLocale.t(response));
      }
    } catch (err) {
      setResponseData(
        err instanceof Error ? statusLocale.t(err.message) : String(err),
      );
    }
  };

  return (
    <main className="min-h-screen bg-[#f8f7f4] px-6 py-8 text-[#282440] xl:flex xl:items-center xl:gap-[6.1vw] xl:px-[6.25vw] xl:py-[3.25vh] absolute w-full">
      <section className="mx-auto flex w-full max-w-[578px] flex-col xl:mx-0 xl:flex-1">
        <Logo
          daytimeAlt={authLocale.t("PlanItDaytimeAlt")}
          darkAlt={authLocale.t("PlanItDarkAlt")}
          brandName="PlanIt"
        />
        <div className="mt-16">
          <p className="text-sm font-bold uppercase tracking-wide text-[#7b7892]">
            {loginLocale.t("eyebrow")}
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            {loginLocale.t("loginHeader")}
          </h1>
          <p className="mt-2 text-lg text-[#7b7892]">
            {loginLocale.t("intro")}
          </p>
        </div>

        {pending ? (
          <SpinnerFeedback text={statusLocale.t("LoggingStatus")} />
        ) : (
          <>
            <section className="mt-6 flex w-full gap-3">
              <ProviderButton
                ariaLabel={loginLocale.t("googleButton")}
                label={loginLocale.t("googleButton")}
                onClick={() => continueWithProvider("google")}
              />
              <ProviderButton
                ariaLabel={loginLocale.t("appleButton")}
                label={loginLocale.t("appleButton")}
                onClick={() => continueWithProvider("apple")}
              />
            </section>
            <section className="my-6 flex w-full items-center justify-center">
              {/* The continue with bar */}
              <div className="md:w-40 h-0.25 bg-gray-300"></div>
              <span className="mx-2 text-center">
                {loginLocale.t("continueText")}
              </span>
              <div className="md:w-40 h-0.25 bg-gray-300"></div>
            </section>
            <form
              onSubmit={handleSubmit}
              className="flex w-full flex-col gap-3"
            >
              <label className="w-full text-sm font-semibold">
                {loginLocale.t("userEmail")}
                <Input
                  type="email"
                  name="email"
                  value={loginCredentials.email}
                  onChange={(event) =>
                    setLoginCredentials({
                      ...loginCredentials,
                      email: event.target.value,
                    })
                  }
                  placeholder={loginLocale.t("userEmail")}
                  className="mt-2 h-[62px] rounded-2xl border-0 bg-[#f2f0eb] px-5"
                  required
                />
              </label>
              <label className="w-full text-sm font-semibold">
                {loginLocale.t("userPassword")}
                <Input
                  name="password"
                  type="password"
                  value={loginCredentials.password}
                  onChange={(event: ChangeEvent<HTMLInputElement>) =>
                    setLoginCredentials({
                      ...loginCredentials,
                      password: event.target.value,
                    })
                  }
                  placeholder={loginLocale.t("passwordPlaceholder")}
                  className="mt-2 h-[62px] rounded-2xl border-0 bg-[#f2f0eb] px-5"
                  required={action === "login"}
                />
              </label>
              <button
                type="submit"
                onClick={() => setAction("reset-password")}
                className="mt-1 self-end text-sm font-semibold text-[#725cf6] hover:underline"
              >
                {loginLocale.t("forgotPasswordText")}
              </button>
              <button
                type="submit"
                onClick={() => setAction("login")}
                disabled={pending}
                className="mt-3 h-[62px] w-full rounded-2xl bg-[#725cf6] text-lg font-bold text-white hover:bg-[#654fea] cursor-pointer"
              >
                {loginLocale.t("loginButtonText")}
              </button>
              <p className="mt-1 text-center text-sm text-[#7b7892]">
                {loginLocale.t("newUserPrefix")}{" "}
                <Link href="/register" className="font-semibold text-[#725cf6]">
                  {loginLocale.t("newUserLink")}
                </Link>
              </p>
            </form>
            {success && (
              <div
                role="status"
                className="mt-5 flex items-start gap-3 rounded-2xl border border-[#d6e8aa] bg-[#f0f8d7] px-4 py-3 text-sm leading-6 text-[#34451c]"
              >
                <CircleCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#65852d]"
                  aria-hidden="true"
                />
                <p>{responseData}</p>
              </div>
            )}
            {error && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-3 rounded-2xl border border-[#f0d0cc] bg-[#fff0ed] px-4 py-3 text-sm leading-6 text-[#713b37]"
              >
                <CircleAlert
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#b65e55]"
                  aria-hidden="true"
                />
                <p>{responseData}</p>
              </div>
            )}
          </>
        )}
      </section>

      <section className="relative mt-10 hidden h-[93.5vh] min-h-[720px] flex-1 overflow-hidden rounded-[32px] bg-[#e8e2ff] px-12 py-12 xl:block">
        <span className="rounded-full bg-[#d8ceff] px-4 py-2 text-xs font-bold uppercase text-[#725cf6]">
          {loginLocale.t("panelEyebrow")}
        </span>
        <h2 className="mt-12 text-4xl font-bold tracking-tight">
          {loginLocale.t("panelTitle")}
        </h2>
        <p className="mt-2 text-lg text-[#7b7892]">
          {loginLocale.t("panelSubtitle")}
        </p>
        <div className="absolute inset-x-8 top-[27%] bottom-[10%]">
          <Canvas camera={{ position: [0, 2, 5], fov: 50 }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={3} />
            <Suspense fallback={null}>
              <RandomLoginModel />
            </Suspense>
            <OrbitControls minDistance={3} maxDistance={10} />
          </Canvas>
        </div>
        <div className="absolute bottom-10 left-12 right-12 rounded-[20px] bg-[#d8f653] px-6 py-5">
          <h3 className="text-sm font-bold">
            {loginLocale.t("panelCalloutTitle")}
          </h3>
          <p className="mt-1 text-xs">{loginLocale.t("panelCalloutBody")}</p>
        </div>
      </section>
    </main>
  );
};

export default LoginPageClient;
