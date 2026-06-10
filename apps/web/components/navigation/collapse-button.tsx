"use client";

import { ChevronLeft } from "lucide-react";
import Button from "../ui/button";
import { useNavPanelStore } from "@/stores/nav-panel-store";

export default function CollapseButton() {
  const collapse = useNavPanelStore((state) => state.collapse);

  return (
    <Button
      onClick={collapse}
      variant="icon"
      aria-label="Collapse navigation panel"
      className="hidden rounded-full hover:bg-white/15 group-hover/nav:block p-1.5 md:p-2 xl:p-3"
    >
      <ChevronLeft className="h-4 w-4 md:h-5 md:w-5 xl:h-6 xl:w-6" />
    </Button>
  );
}
