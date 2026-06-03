import { cn } from "@/lib/utils/cn";
import { useNavPanelStore } from "@/stores/nav-panel-store";
import { LucideIcon } from "lucide-react";
import Link from "next/link";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

type NavLink = {
  path: string;
  name: string;
  Icon: LucideIcon;
};

export default function NavLink({ link }: { link: NavLink }) {
  const collapsed = useNavPanelStore((state) => state.collapsed);

  const item = (
    <li
      className={cn(
        "flex items-center overflow-hidden rounded-md p-2 duration-200",
        collapsed
          ? "justify-center hover:bg-white/15"
          : "hover:bg-white/10 sm:p-3 md:p-4",
      )}
    >
      <div className="flex shrink-0 items-center justify-center">
        <link.Icon
          className={cn(
            collapsed
              ? "h-4 w-4 sm:h-6 sm:w-6 md:h-8 md:w-8"
              : "h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 xl:h-9 xl:w-9",
          )}
        />
      </div>

      <p
        className={cn(
          "whitespace-nowrap text-base transition-all duration-200 sm:text-lg md:text-xl xl:text-2xl",
          collapsed
            ? "ml-0 w-0 translate-x-2 opacity-0"
            : "ml-2 w-auto translate-x-0 opacity-100 sm:ml-3 md:ml-4",
        )}
      >
        {link.name}
      </p>
    </li>
  );

  return (
    <Link href={link.path} className="cursor-pointer">
      {collapsed ? (
        <Tooltip delayDuration={500}>
          <TooltipTrigger asChild>{item}</TooltipTrigger>
          <TooltipContent>{link.name}</TooltipContent>
        </Tooltip>
      ) : (
        item
      )}
    </Link>
  );
}
