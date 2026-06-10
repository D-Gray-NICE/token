import { Menu } from "lucide-react";
import Button from "../ui/button";
import { useNavPanelStore } from "@/stores/nav-panel-store";

export default function MenuButton() {
  const expand = useNavPanelStore((state) => state.expand);

  return (
    <Button
      onClick={expand}
      variant="icon"
      aria-label="Open menu"
      className="flex justify-center items-center w-full hover:bg-white/15 rounded-full p-2"
    >
      <Menu className="w-8 h-8" />
    </Button>
  );
}
