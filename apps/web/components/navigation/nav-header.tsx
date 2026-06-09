import { useNavPanelStore } from "@/stores/nav-panel-store";
import CollapseButton from "./collapse-button";
import LogoLink from "./logo-link";
import MenuButton from "./menu-button";

export default function NavHeader() {
  const collapsed = useNavPanelStore((state) => state.collapsed);

  return collapsed ? (
    <div className="flex justify-center">
      <MenuButton />
    </div>
  ) : (
    <div className="group/nav flex items-center justify-between duration-200">
      <LogoLink />
      <CollapseButton />
    </div>
  );
}
