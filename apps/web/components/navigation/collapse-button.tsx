import { ChevronLeft } from "lucide-react";
import Button from "../ui/button";

export default function CollapseButton() {
  return (
    <Button
      variant="icon"
      className="hidden p-3 rounded-full hover:bg-white/15 group-hover/nav:block"
    >
      <ChevronLeft className="h-6 w-6" />
    </Button>
  );
}
