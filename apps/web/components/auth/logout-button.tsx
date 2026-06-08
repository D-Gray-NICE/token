"use client";

// components
import Button from "../ui/button";

// functions
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";
import { LogOut } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

export default function LogoutButton() {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  function handleLogout() {
    logout();
    toast.success("Logged out successfully.");
    router.push("/login");
  }

  return (
    <Tooltip delayDuration={500}>
      <TooltipTrigger asChild>
        <Button variant="icon" onClick={handleLogout}>
          <LogOut className="h-6 w-6 hover:h-7 w-7 duration-200" />
        </Button>
      </TooltipTrigger>

      <TooltipContent>
        <p>Logout</p>
      </TooltipContent>
    </Tooltip>
  );
}
