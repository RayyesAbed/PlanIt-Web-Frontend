"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import useMediaQuery from "@/app/_hooks/useMediaQuery";
import RandomRegisterModel from "./_components/RandomRegisterModel";
import Logo from "@/app/_components/shared/logo/Logo";
import Link from "next/link";
import registerUser from "./_actions/registerUser";
import { Input } from "@/app/_components/shared/ui/input";
import PasswordInput from "./_components/inputs/PasswordInput";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import RegisterCredentials from "./_types/RegisterCredentials";
import useAsyncFormAction from "@/app/_hooks/useAsyncFormAction";
import SpinnerFeedback from "@/app/_components/shared/ui/spinnerFeedback";
import continueWithProvider from "../_actions/continueWithProvider";
import { CircleAlert, CircleCheck } from "lucide-react";
import ProviderButton from "@/app/_components/auth/ProviderButton";

const RegisterPageClient = () => {
  const isDesktop = useMediaQuery("(min-width: 1280px)");
  const [registerCredentials, setRegisterCredentials] =
    useState<RegisterCredentials>({
      name: "",
      toBeConfirmedEmail: "",
      birthDate: "",
      language: "",
      password: "",
    });

  const { run, pending, success, error, responseData, setResponseData } =
    useAsyncFormAction();

  const registerLocale = useTranslation("Register");
  const formStatusMessageLocale = useTranslation("FormStatus");
  const authLocale = useTranslation("AuthAccessibility");

  const updateRegisterCredentials = (
    field: keyof RegisterCredentials,
    value: string,
  ) => {
    setRegisterCredentials((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleRegisterSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const response = await run(() => registerUser(registerCredentials));
      setResponseData(formStatusMessageLocale.t(response));
    } catch (err) {
      setResponseData(
        err instanceof Error
          ? formStatusMessageLocale.t(err.message)
          : String(err),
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
            {registerLocale.t("eyebrow")}
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            {registerLocale.t("registerHeader")}
          </h1>
          <p className="mt-2 text-lg text-[#7b7892]">
            {registerLocale.t("intro")}
          </p>
        </div>
        {pending ? (
          <SpinnerFeedback
            text={formStatusMessageLocale.t("RegisteringStatus")}
          />
        ) : (
          <>
            <section className="mt-6 flex w-full gap-3">
              {/* Register in with Google or Apple */}
              <ProviderButton
                ariaLabel="Register with Google"
                onClick={() => continueWithProvider("google")}
                label={registerLocale.t("googleButton")}
              />
              <ProviderButton
                ariaLabel="Register with Apple"
                onClick={() => continueWithProvider("apple")}
                label={registerLocale.t("appleButton")}
              />
            </section>
            <section className="my-6 flex w-full items-center justify-center">
              {/* The continue with bar */}
              <div className="md:w-40 h-0.25 bg-gray-300"></div>
              <span className="mx-2 text-center">
                {registerLocale.t("continueText")}
              </span>
              <div className="md:w-40 h-0.25 bg-gray-300"></div>
            </section>
            <section className="mt-1 w-full">
              <form
                onSubmit={handleRegisterSubmit}
                className="flex w-full flex-col items-stretch gap-4"
              >
                <label className="w-full text-sm font-semibold">
                  {registerLocale.t("userName")}
                  <Input
                    type="text"
                    name="name"
                    value={registerCredentials.name}
                    onChange={(event) =>
                      updateRegisterCredentials("name", event.target.value)
                    }
                    placeholder={registerLocale.t("userName")}
                    className="mt-2 h-[62px] rounded-2xl border-0 bg-[#f2f0eb] px-5"
                    pattern="[\p{L} ]+"
                    title={formStatusMessageLocale.t("InvalidNamePopup")}
                    required
                  />
                </label>
                <label className="w-full text-sm font-semibold">
                  {registerLocale.t("userEmail")}
                  <Input
                    type="email"
                    name="email"
                    value={registerCredentials.toBeConfirmedEmail}
                    onChange={(event) =>
                      updateRegisterCredentials(
                        "toBeConfirmedEmail",
                        event.target.value,
                      )
                    }
                    placeholder={registerLocale.t("userEmail")}
                    className="mt-2 h-[62px] rounded-2xl border-0 bg-[#f2f0eb] px-5"
                    required
                  />
                </label>
                <label className="w-full text-sm font-semibold">
                  {registerLocale.t("userPassword")}
                  <PasswordInput
                    value={registerCredentials.password}
                    onChange={(event) =>
                      updateRegisterCredentials("password", event.target.value)
                    }
                    placeholder={registerLocale.t("userPassword")}
                  />
                </label>
                <button
                  type="submit"
                  className="mt-3 h-[62px] w-full rounded-2xl bg-[#725cf6] text-lg font-bold text-white hover:bg-[#654fea] cursor-pointer"
                >
                  {registerLocale.t("registerButtonText")}
                </button>
                <section className="mt-3 text-center text-[#7b7892]">
                  {registerLocale.t("existingUserLoginPrefix")}
                  <Link
                    href="/login"
                    className="font-semibold text-[#725cf6] ml-2"
                  >
                    {registerLocale.t("loginLink")}
                  </Link>
                </section>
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
            </section>
          </>
        )}
        <p className="mt-6 text-center text-sm text-[#7b7892]">
          {registerLocale.t("legalPrefix")}{" "}
          <Link href="/terms" className="underline">
            {registerLocale.t("terms")}
          </Link>{" "}
          {registerLocale.t("and")}{" "}
          <Link href="/privacy" className="underline">
            {registerLocale.t("privacy")}
          </Link>
          .
        </p>
      </section>
      <section className="relative mt-10 hidden h-[93.5vh] min-h-[720px] flex-1 overflow-hidden rounded-[32px] bg-[#e8e2ff] px-12 py-12 xl:block">
        <span className="rounded-full bg-[#d8ceff] px-4 py-2 text-xs font-bold uppercase text-[#725cf6]">
          {registerLocale.t("panelEyebrow")}
        </span>
        <h2 className="mt-12 text-4xl font-bold tracking-tight">
          {registerLocale.t("panelTitle")}
        </h2>
        <p className="mt-2 text-lg text-[#7b7892]">
          {registerLocale.t("panelSubtitle")}
        </p>
        <div className="absolute inset-x-8 top-[27%] bottom-[10%]">
          <Canvas camera={{ position: [0, 2, 5], fov: 50 }}>
            <ambientLight intensity={0.7} />
            <directionalLight position={[10, 10, 5]} intensity={3} />
            <RandomRegisterModel />
            <OrbitControls minDistance={3} maxDistance={10} />
          </Canvas>
        </div>
        <div className="absolute bottom-10 left-12 right-12 rounded-[20px] bg-[#d8f653] px-6 py-5">
          <h3 className="font-bold">{registerLocale.t("panelCalloutTitle")}</h3>
          <p className="mt-1 text-sm">{registerLocale.t("panelCalloutBody")}</p>
        </div>
      </section>
    </main>
  );
};

export default RegisterPageClient;
