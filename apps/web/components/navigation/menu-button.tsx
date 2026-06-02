import { Menu } from "lucide-react";
import Button from "../ui/button";
import { useNavPanelStore } from "@/stores/nav-panel-store";

export default function MenuButton() {
  const expand = useNavPanelStore((state) => state.expand);

  return (
    <Button
      onClick={expand}
      variant="icon"
      className="flex justify-center items-center w-full hover:bg-white/15 rounded-full p-2"
    >
      <Menu className="w-10 h-10" />
    </Button>
  );
}
