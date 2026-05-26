import LoginForm from "@/components/auth/login-form";
import Logo from "@/components/branding/logo";
import Footer from "@/components/ui/footer";

export default function LoginPage() {
  return (
    <>
      <Logo lightMode={true} className="w-full justify-start" />
      <LoginForm />
      <Footer />
    </>
  );
}
