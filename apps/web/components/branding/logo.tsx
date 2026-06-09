import { cn } from "@/lib/utils/cn";
import Image from "next/image";

type LogoProps = {
  lightMode?: boolean;
  className?: string;
};

export default function Logo({ lightMode = false, className }: LogoProps) {
  return (
    <div className={cn("flex items-center justify-center", className)}>
      <Image
        src={
          lightMode
            ? "/NiCE_Logo_Black_Blue_dot.svg"
            : "/NiCE_Logo_White_Blue_dot.svg"
        }
        width={140}
        height={140}
        alt="©NICE Token logo"
        className="w-8 sm:w-10 md:w-12 lg:w-24 xl:w-32 h-auto"
      />

      <span className="ml-2 text-lg sm:text-xl md:text-2xl lg:text-4xl xl:text-5xl font-light leading-none">
        Token
      </span>
    </div>
  );
}
