"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  className?: string;
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  href,
  className,
  children,
  ...props
}: ButtonProps) {
  const baseClasses = cn(
    "inline-flex items-center justify-center font-semibold rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer shadow-sm",
    {
      // Variants
      "bg-secondary text-white hover:bg-secondary-dark focus-visible:ring-secondary": variant === "secondary",
      "bg-primary text-white hover:bg-primary-light focus-visible:ring-primary": variant === "primary",
      "border border-primary text-primary bg-transparent hover:bg-accent focus-visible:ring-primary": variant === "outline",
      "text-slate-700 bg-transparent hover:bg-accent focus-visible:ring-slate-400": variant === "ghost",
      
      // Sizes
      "text-xs px-3 py-1.5": size === "sm",
      "text-sm px-5 py-2.5": size === "md",
      "text-base px-8 py-3.5": size === "lg",
    },
    className
  );

  const innerContent = (
    <>
      {children}
    </>
  );

  if (href) {
    return (
      <Link href={href} className="contents">
        <motion.span
          className={baseClasses}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {innerContent}
        </motion.span>
      </Link>
    );
  }

  return (
    <motion.button
      className={baseClasses}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...(props as any)}
    >
      {innerContent}
    </motion.button>
  );
}
