import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonProps = HTMLMotionProps<"button"> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({
  children,
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  const base = "inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50";
  const variants = {
    primary: "bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-[0_0_20px_-3px_rgba(99,102,241,0.4)] hover:shadow-[0_0_25px_-3px_rgba(99,102,241,0.6)] focus-visible:outline-indigo-500",
    secondary: "border border-slate-200 bg-white/80 backdrop-blur-sm text-slate-800 shadow-sm hover:border-indigo-200 hover:bg-indigo-50/50 focus-visible:outline-indigo-500",
    ghost: "text-indigo-600 hover:bg-indigo-50/50 focus-visible:outline-indigo-500",
  };

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(base, variants[variant], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
}
