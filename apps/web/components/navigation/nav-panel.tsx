"use client";

import { cn } from "@/lib/utils/cn";
import { useNavPanelStore } from "@/stores/nav-panel-store";

import NavLinkList from "./nav-link-list";
import NavHeader from "./nav-header";

export default function NavPanel() {
  const collapsed = useNavPanelStore((state) => state.collapsed);

  return (
    <aside
      className={cn(
        "border-r min-h-screen shrink-0 overflow-hidden bg-sidebar/95 text-sidebar-foreground p-3 shadow-[8px_0_16px_-4px_rgb(0_0_0_/_0.15)] transition-[width] duration-200",
        collapsed
          ? "w-16 sm:w-22"
          : "w-16 sm:w-20 md:w-72 lg:w-84 xl:w-[26rem]",
      )}
    >
      <div
        className={cn(
          !collapsed &&
            "w-full md:w-[calc(theme(width.72)-1.5rem)] lg:w-[calc(theme(width.84)-1.5rem)] xl:w-[calc(26rem-1.5rem)]",
        )}
      >
        <NavHeader />
        <NavLinkList />
      </div>
    </aside>
  );
}
