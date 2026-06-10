"use client";

// components
import Button from "../ui/button";

// functions
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";
import { LogOut } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

type LogoutButtonProps = {
  className?: string;
};

export default function LogoutButton({ className }: LogoutButtonProps) {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  function handleLogout() {
    logout();
    router.push("/login");
    toast.success("Logged out successfully.");
  }

  return (
    <Tooltip delayDuration={500}>
      <TooltipTrigger asChild>
        <Button variant="icon" aria-label="Logout" onClick={handleLogout}>
          <LogOut className="h-4 w-4 cursor-pointer duration-200 hover:scale-110 lg:h-5 lg:w-5 xl:h-6 xl:w-6" />
        </Button>
      </TooltipTrigger>

      <TooltipContent>
        <p>Logout</p>
      </TooltipContent>
    </Tooltip>
  );
}
