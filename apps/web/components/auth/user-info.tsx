import { CircleUserRound } from "lucide-react";

export default function UserInfo() {
  return (
    <div className="flex items-center space-x-5">
      <CircleUserRound className="h-8 w-8" />
      <div>
        <p className="text-xl">admin</p>
        <p className="text-sm text-white/45">administrator</p>
      </div>
    </div>
  );
}
