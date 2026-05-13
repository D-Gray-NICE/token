import { cn } from "@/lib/utils/cn";

type ButtonProps = {
  children: React.ReactNode;
  variant?: "default" | "secondary";
  className?: string;
};

export default function Button({
  children,
  variant = "default",
  className,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-sm px-3 py-2 whitespace-nowrap shrink-0 duration-200";

  const variants = {
    default: "bg-brand text-white hover:bg-brand-hover",
    secondary: "bg",
  };

  return (
    <button className={cn(baseStyles, variants[variant], className)}>
      {children}
    </button>
  );
}
