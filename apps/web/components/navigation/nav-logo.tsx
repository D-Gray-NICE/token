import Link from "next/link";
import Logo from "../branding/logo";

export default function NavLogo() {
  return (
    <Link href="/dashboard">
      <Logo />
    </Link>
  );
}
