import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type LoadingSpinnerProps = {
  label?: string;
  className?: string;
};

export function LoadingSpinner({
  label = "Analyzing your response...",
  className,
}: LoadingSpinnerProps) {
  return (
    <div
      className={cn("flex flex-col items-center justify-center gap-6 py-12", className)}
      role="status"
      aria-live="polite"
    >
      <div className="relative flex items-center justify-center">
        <div className="absolute h-16 w-16 animate-ping rounded-full bg-indigo-400/20" />
        <Loader2 className="relative h-8 w-8 animate-spin text-indigo-600" />
      </div>
      <p className="text-sm font-semibold tracking-wider text-indigo-900/50 uppercase">{label}</p>
    </div>
  );
}
