import NavLinkList from "./nav-link-list";
import NavLogo from "./nav-logo";

export default function NavPanel() {
  return (
    <aside className="min-h-screen w-16 sm:w-20 md:w-72 lg:w-84 xl:w-96 bg-sidebar text-sidebar-foreground p-3">
      <NavLogo />
      <NavLinkList />
    </aside>
  );
}
