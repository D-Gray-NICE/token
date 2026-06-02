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

  return (
    <Link href={link.path} className="cursor-pointer">
      {collapsed ? (
        <Tooltip>
          <TooltipTrigger asChild>
            <li className="flex justify-center items-center hover:bg-white/15 rounded-md p-2 duration-200">
              <link.Icon className="h-4 w-4 sm:h-6 sm:w-6 md:h-8 md:w-8 xl:h-9 xl:w-9" />
            </li>
          </TooltipTrigger>
          <TooltipContent>{link.name}</TooltipContent>
        </Tooltip>
      ) : (
        <li className="flex items-center space-x-2 rounded-md p-2 duration-200 hover:bg-white/10 sm:space-x-3 sm:p-3 md:space-x-4 md:p-4 xl:space-x-4 xl:p-4">
          <link.Icon className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 xl:h-9 xl:w-9" />
          <p className="text-base sm:text-lg md:text-xl xl:text-2xl">
            {link.name}
          </p>
        </li>
      )}
    </Link>
  );
}
