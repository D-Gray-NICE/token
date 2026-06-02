import Link from "next/link";
import Logo from "../branding/logo";

type LogoLinkProps = {
  path?: string;
};

export default function LogoLink({ path = "/dashboard" }: LogoLinkProps) {
  return (
    <Link href={path}>
      <Logo />
    </Link>
  );
}
