import Logo from "@/components/branding/logo";
import Button from "@/components/ui/button";

export default function LoginPage() {
  return (
    <div>
      <Logo lightMode={true} className="justify-start" />
      <Button variant="secondary">Submit</Button>
    </div>
  );
}
