import { useNavPanelStore } from "@/stores/nav-panel-store";
import CollapseButton from "./collapse-button";
import LogoLink from "./logo-link";
import MenuButton from "./menu-button";

export default function NavHeader() {
  const collapsed = useNavPanelStore((state) => state.collapsed);

  return (
    <div className="p-1">
      {collapsed ? (
        <MenuButton />
      ) : (
        <div className="group/nav flex justify-between items-center duration-200">
          <LogoLink />
          <CollapseButton />
        </div>
      )}
    </div>
  );
}
