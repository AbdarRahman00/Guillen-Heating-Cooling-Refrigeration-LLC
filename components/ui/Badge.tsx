import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline" | "destructive" | "success";
}

export default function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors border",
        {
          "bg-primary text-white border-transparent": variant === "default",
          "bg-secondary text-white border-transparent": variant === "secondary",
          "bg-emerald-50 text-emerald-700 border-emerald-200": variant === "success",
          "bg-red-50 text-red-700 border-red-200": variant === "destructive",
          "text-slate-700 border-slate-300 bg-transparent": variant === "outline",
        },
        className
      )}
      {...props}
    />
  );
}
