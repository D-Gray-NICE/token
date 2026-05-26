"use client";

// components
import Button from "../ui/button";

// functions
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";

export default function LogoutButton() {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  function handleLogout() {
    logout();
    toast.success("Logged out successfully.");
    router.push("/login");
  }

  return (
    <Button variant="warning" onClick={handleLogout}>
      Logout
    </Button>
  );
}
