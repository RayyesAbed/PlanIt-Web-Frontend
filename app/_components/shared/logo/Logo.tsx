import Image from "next/image";
import PlanItDaytimeLogo from "@/public/logo/PlanItDaytimeLogo.png";
import Link from "next/link";

const Logo = ({
  daytimeAlt,
  darkAlt,
  brandName,
}: {
  daytimeAlt: string;
  darkAlt: string;
  brandName?: string;
}) => {
  return (
    <Link href="/" className="flex items-center">
      <Image
        src={PlanItDaytimeLogo}
        width={72}
        height={72}
        alt={daytimeAlt}
        className="rounded-2xl block dark:hidden shadow-lg"
      />
      <Image
        src={PlanItDaytimeLogo} // TODO: replace it with PlantIt dark logo
        width={72}
        height={72}
        alt={darkAlt}
        className="rounded-2xl hidden dark:block shadow-lg"
      />
      {brandName && (
        <span className="ml-4 text-3xl font-bold tracking-tight text-[#282440]">
          {brandName}
        </span>
      )}
    </Link>
  );
};

export default Logo;
