import { cn } from "@/lib/utils/cn";
import Image from "next/image";

type LogoProps = {
  lightMode?: boolean;
  className?: string;
};

export default function Logo({ lightMode = false, className }: LogoProps) {
  return (
    <div className={cn("flex items-center", className)}>
      <Image
        src={
          lightMode
            ? "/NiCE_Logo_Black_Blue_dot.svg"
            : "/NiCE_Logo_White_Blue_dot.svg"
        }
        width={140}
        height={140}
        alt="©NICE Token logo"
        className="w-12 sm:w-16 md:w-20 lg:w-32 h-auto"
      />

      <span className="ml-2 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light leading-none">
        Token
      </span>
    </div>
  );
}
