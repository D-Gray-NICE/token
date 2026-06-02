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
      className="hidden p-3 rounded-full hover:bg-white/15 group-hover/nav:block"
    >
      <ChevronLeft className="h-6 w-6" />
    </Button>
  );
}
