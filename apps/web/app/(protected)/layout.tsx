import AuthGuard from "@/components/auth/auth-guard";
import NavPanel from "@/components/navigation/nav-panel";

type ProtectedLayoutProps = {
  children: React.ReactNode;
};

export default function ProtectedLayout({ children }: ProtectedLayoutProps) {
  return (
    <AuthGuard>
      <div className="min-h-screen flex">
        <NavPanel />
        <main id="main-content" className="flex-1">
          {children}
        </main>
      </div>
    </AuthGuard>
  );
}
