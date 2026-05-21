"use client";

import { useRouter } from "next/navigation";
import Button from "../ui/button";
import { useAuthStore } from "@/stores/auth-store";
import { toast } from "sonner";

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
