import NavLinkList from "./nav-link-list";
import NavLogo from "./nav-logo";

export default function NavPanel() {
  return (
    <aside className="border-r min-h-screen w-16 sm:w-20 md:w-72 lg:w-84 xl:w-[26rem] bg-sidebar/95 text-sidebar-foreground p-3 shadow-[8px_0_16px_-4px_rgb(0_0_0_/_0.15)]">
      <NavLogo />
      <NavLinkList />
    </aside>
  );
}
