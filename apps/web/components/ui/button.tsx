import { cn } from "@/lib/utils/cn";
import { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
  variant?:
    | "default"
    | "secondary"
    | "warning"
    | "outline"
    | "ghost"
    | "link"
    | "success"
    | "icon";
  className?: string;
};

export default function Button({
  children,
  variant = "default",
  className,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-sm px-3 py-2 whitespace-nowrap shrink-0 duration-100";

  const variants = {
    default: "bg-brand text-white hover:bg-brand-hover",
    secondary:
      "border border-button-secondary-hover bg-button-secondary text-black/80 hover:bg-button-secondary-hover hover:text-black/90",
    warning: "bg-red-500 text-white hover:bg-red-700",
    outline: "border border-border bg-transparent hover:bg-black/10",
    ghost: "bg-transparent hover:bg-black/10",
    link: "bg-transparent text-brand underline-offset-4 hover:underline hover:text-brand-hover",
    success: "bg-green-600 text-white hover:bg-green-700",
    icon: "aspect-square p-0",
  };

  return (
    <button className={cn(baseStyles, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}
