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
      <li className="flex items-center space-x-2 rounded-md p-2 duration-200 hover:bg-white/10 sm:space-x-3 sm:p-3 md:space-x-4 md:p-4 xl:space-x-4 xl:p-4">
        <link.Icon className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 xl:h-10 xl:w-10" />
        <p className="text-base sm:text-lg md:text-xl xl:text-2xl">
          {link.name}
        </p>
      </li>
    </Link>
  );
}
