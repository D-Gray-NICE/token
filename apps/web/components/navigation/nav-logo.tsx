import CollapseButton from "./collapse-button";
import LogoLink from "./logo-link";

export default function NavLogo() {
  return (
    <div className="group/nav flex justify-between items-center duration-200">
      <LogoLink />
      <CollapseButton />
    </div>
  );
}
