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
    "inline-flex items-center justify-center rounded-sm px-3 py-2 whitespace-nowrap shrink-0 duration-100 disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed";

  const variants = {
    default: "bg-brand text-white hover:bg-brand-hover disabled:hover:bg-brand",
    secondary:
      "border border-button-secondary-hover bg-button-secondary text-black/80 hover:bg-button-secondary-hover hover:text-black/90 disabled:hover:bg-button-secondary disabled:hover:text-black/80",
    warning: "bg-red-500 text-white hover:bg-red-700 disabled:hover:bg-red-500",
    outline:
      "border border-border bg-transparent hover:bg-black/10 disabled:hover:bg-transparent",
    ghost: "bg-transparent hover:bg-black/10 disabled:hover:bg-transparent",
    link: "bg-transparent text-brand underline-offset-4 hover:underline hover:text-brand-hover disabled:hover:text-brand disabled:hover:no-underline",
    success:
      "bg-green-600 text-white hover:bg-green-700 disabled:hover:bg-green-600",
    icon: "aspect-square p-0",
  };

  return (
    <button className={cn(baseStyles, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}
