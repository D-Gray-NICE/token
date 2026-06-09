import { useAuthStore } from "@/stores/auth-store";
import { useNavPanelStore } from "@/stores/nav-panel-store";
import { CircleUserRound } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function UserInfo() {
  const collapsed = useNavPanelStore((state) => state.collapsed);
  const expand = useNavPanelStore((state) => state.expand);

  const username = useAuthStore((state) => state.username);
  const role = useAuthStore((state) => state.role);

  return (
    <div className="flex min-w-0 items-center space-x-3 sm:space-x-4 xl:space-x-5">
      {collapsed ? (
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={expand}
              aria-label="Expand navigation panel"
              className="flex shrink-0 cursor-pointer items-center justify-center"
            >
              <CircleUserRound className="h-6 w-6 duration-200 sm:h-7 sm:w-7 xl:h-8 xl:w-8" />
            </button>
          </TooltipTrigger>

          <TooltipContent side="right">
            <div className="text-center">
              <p className="text-xs text-white/45">Signed in as:</p>
              <p className="font-medium">{username}</p>
            </div>
          </TooltipContent>
        </Tooltip>
      ) : (
        <CircleUserRound className="h-6 w-6 shrink-0 duration-200 sm:h-7 sm:w-7 xl:h-8 xl:w-8" />
      )}

      <div
        className={
          collapsed ? "min-w-0 opacity-0" : "min-w-0 opacity-100 delay-100"
        }
      >
        <p className="truncate text-sm sm:text-base lg:text-lg xl:text-xl">
          {username}
        </p>
        <p className="truncate text-xs text-white/45 sm:text-sm">{role}</p>
      </div>
    </div>
  );
}
