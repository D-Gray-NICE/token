import { Repeat, Server, ShieldCheck, SquareTerminal } from "lucide-react";
import NavLink from "./nav-link";

const navLinks = [
  {
    path: "dashboard/assets",
    name: "Asset Management",
    Icon: Server,
  },
  {
    path: "dashboard/powershell",
    name: "Powershell Scripting",
    Icon: SquareTerminal,
  },
  {
    path: "dashboard/testing",
    name: "Regression Testing",
    Icon: ShieldCheck,
  },
  {
    path: "dashboard/file-version",
    name: "File Version Integrity",
    Icon: ShieldCheck,
  },
];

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
