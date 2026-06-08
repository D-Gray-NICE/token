import { useAuthStore } from "@/stores/auth-store";
import { CircleUserRound } from "lucide-react";

export default function UserInfo() {
  const username = useAuthStore((state) => state.username);
  const role = useAuthStore((state) => state.role);

  return (
    <div className="flex items-center space-x-5">
      <CircleUserRound className="h-8 w-8" />
      <div>
        <p className="text-xl">{username}</p>
        <p className="text-sm text-white/45">{role}</p>
      </div>
    </div>
  );
}
