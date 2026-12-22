import type { ButtonHTMLAttributes } from "react";
import { ArrowUpRight } from "lucide-react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  showArrow?: boolean;
}

export function Button({
  children,
  variant = "primary",
  showArrow = false,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const variants = {
    primary: "border-white bg-white text-black hover:bg-zinc-200",
    secondary:
      "border-white/10 bg-zinc-900 text-white hover:border-white/20 hover:bg-zinc-800",
    ghost:
      "border-transparent bg-transparent text-zinc-300 hover:bg-white/5 hover:text-white",
  };

  return (
    <button
      type="button"
      disabled={disabled}
      className={[
        "inline-flex min-h-11 items-center justify-center gap-2",
        "rounded-xl border px-5 py-3",
        "text-sm font-medium",
        "transition-[background-color,border-color,color,transform]",
        "duration-200 ease-out",
        "hover:-translate-y-px",
        "active:translate-y-0 active:scale-[0.98]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "focus-visible:outline-none",
        "focus-visible:ring-2 focus-visible:ring-white/60",
        variants[variant],
        className,
      ].join(" ")}
      {...props}
    >
      <span>{children}</span>

      {showArrow && <ArrowUpRight aria-hidden="true" className="size-4" />}
    </button>
  );
}
