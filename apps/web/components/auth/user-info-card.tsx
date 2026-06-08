import { CircleUserRound, LogOut } from "lucide-react";
import UserInfo from "./user-info";
import LogoutButton from "./logout-button";

export default function UserInfoCard() {
  return (
    <div className="flex flex-col">
      <p className="mb-2 text-white/65">Signed in as:</p>
      <div className="mb-20 flex items-center justify-between border border-white/20 bg-white/10 p-3 rounded-md">
        <UserInfo />

        <LogoutButton />
        {/* <div>
          <LogOut className="h-6 w-6" />
        </div> */}
      </div>
    </div>
  );
}
