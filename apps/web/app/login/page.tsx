import LoginForm from "@/components/auth/login-form";
import Logo from "@/components/branding/logo";

export default function LoginPage() {
  return (
    <>
      <Logo lightMode={true} className="justify-start" />
      <LoginForm />
    </>
  );
}
