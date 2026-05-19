import LoginForm from "@/components/auth/login-form";
import Logo from "@/components/branding/logo";

export default function LoginPage() {
  return (
    <div>
      <Logo lightMode={true} className="justify-start" />
      <LoginForm />
    </div>
  );
}
