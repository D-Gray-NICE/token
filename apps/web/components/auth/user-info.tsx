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
    <div className="flex items-center space-x-5">
      {collapsed ? (
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={expand}
              aria-label="Expand navigation panel"
              className="flex items-center justify-center cursor-pointer"
            >
              <CircleUserRound className="h-8 w-8 duration-200" />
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
        <CircleUserRound className="h-8 w-8 duration-200" />
      )}

      <div className={collapsed ? "opacity-0" : "opacity-100 delay-100"}>
        <p className="text-xl">{username}</p>
        <p className="text-sm text-white/45">{role}</p>
      </div>
    </div>
  );
}
