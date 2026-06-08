import { CircleUserRound, LogOut } from "lucide-react";

export default function UserInfoCard() {
  return (
    <div className="flex flex-col">
      <p className="mb-2 text-white/65">Signed in as:</p>
      <div className="mb-20 flex items-center justify-between border border-white/20 bg-white/10 p-3 rounded-md">
        <div className="flex items-center space-x-5">
          <CircleUserRound className="h-8 w-8" />
          <div>
            <p className="text-lg">admin</p>
            <p className="text-sm text-white/45">administrator</p>
          </div>
        </div>
        <div>
          <LogOut className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
}
