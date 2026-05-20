import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "NICE Token",
  description: "Secure server health monitoring - all in one place...",
};

export default function LoginPageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="flex items-center h-screen w-full flex-col p-4">
      {children}
      <Toaster />
    </main>
  );
}
