import UserInfo from "./user-info";
import LogoutButton from "./logout-button";
import { useNavPanelStore } from "@/stores/nav-panel-store";
import { cn } from "@/lib/utils/cn";

export default function UserInfoCard() {
  const collapsed = useNavPanelStore((state) => state.collapsed);

  return (
    <div className="flex flex-col overflow-hidden">
      <p
        className={cn(
          "mb-2 whitespace-nowrap text-white/65 transition-opacity duration-150",
          collapsed ? "opacity-0" : "opacity-100 delay-100",
        )}
      >
        Signed in as:
      </p>

      <div
        className={cn(
          "mb-20 flex items-center justify-between rounded-md p-3",
          !collapsed && "border border-white/20 bg-white/10",
        )}
      >
        <UserInfo />
        {!collapsed && <LogoutButton />}
      </div>
    </div>
  );
}
