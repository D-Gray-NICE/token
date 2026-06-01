import NavLink from "./nav-link";
import { navLinks } from "@/lib/constants/nav-links";

export default function NavLinkList() {
  return (
    <nav className="mt-15 xl:mt-20 p-1">
      <ul className="flex flex-col lg:space-y-2 xl:space-y-4">
        {navLinks.map((link) => (
          <NavLink key={link.path} link={link} />
        ))}
      </ul>
    </nav>
  );
}
