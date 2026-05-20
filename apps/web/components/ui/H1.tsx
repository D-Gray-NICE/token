import { cn } from "@/lib/utils/cn";

type H1Props = {
  children: React.ReactNode;
  className?: string;
};

export default function H1({ children, className }: H1Props) {
  return <h1 className={cn("text-lg font-medium", className)}>{children}</h1>;
}
