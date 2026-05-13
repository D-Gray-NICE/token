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
        priority
        alt="&copy;NICE Token logo"
      />
      <span className="text-[55px] font-light leading-none ml-3">Token</span>
    </div>
  );
}
