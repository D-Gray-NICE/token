import { LucideIcon } from "lucide-react";
import Link from "next/link";

type NavLink = {
  path: string;
  name: string;
  Icon: LucideIcon;
};

export default function NavLink({ link }: { link: NavLink }) {
  return (
    <Link href={link.path}>
      <li className="flex items-center space-x-4 hover:bg-white/10 p-4 rounded-md duration-200">
        <link.Icon className="h-10 w-10" />
        <p className="text-2xl">{link.name}</p>
      </li>
    </Link>
  );
}
