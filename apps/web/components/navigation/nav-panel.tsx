"use client";

import { cn } from "@/lib/utils/cn";
import { useNavPanelStore } from "@/stores/nav-panel-store";

import NavLinkList from "./nav-link-list";
import NavHeader from "./nav-header";
import UserInfoCard from "../auth/user-info-card";

export default function NavPanel() {
  const collapsed = useNavPanelStore((state) => state.collapsed);

  return (
    <aside
      className={cn(
        "border-r min-h-screen shrink-0 overflow-hidden bg-sidebar/95 p-3 text-sidebar-foreground shadow-[8px_0_16px_-4px_rgb(0_0_0_/_0.15)] transition-[width] duration-200",
        collapsed
          ? "w-16 sm:w-20"
          : "w-16 sm:w-20 md:w-72 lg:w-88 xl:w-[26rem]",
      )}
    >
      <div className="flex h-full min-h-[calc(100vh-1.5rem)] flex-col">
        <NavHeader />

        <NavLinkList />

        <div className="mt-auto">
          <UserInfoCard />
        </div>
      </div>
    </aside>
  );
}
