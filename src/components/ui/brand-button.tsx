import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface BrandButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline";
  href?: string;
}

export const BrandButton = React.forwardRef<HTMLButtonElement & HTMLAnchorElement, BrandButtonProps>(
  ({ className, variant = "primary", href, children, ...props }, ref) => {
    // Base classes matching Figma button properties
    const baseClass = cn(
      "group inline-flex items-center justify-center h-[49px] rounded-[10px] font-mono text-[13px] sm:text-[15px] font-medium uppercase tracking-wider transition-colors duration-300 select-none relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer active:translate-y-px whitespace-nowrap",
      variant === "primary"
        ? "text-[#E9F4F9] hover:text-[#003ACE] px-4 sm:px-[51px] shadow-lg"
        : "text-[#E9F4F9] hover:text-[#003ACE] border border-[#E9F4F9] hover:border-[#E9F4F9] px-4 sm:px-[59px]",
      className
    );

    // Style properties to render the linear gradient background or transparent
    const style: React.CSSProperties =
      variant === "primary"
        ? {
            background: "linear-gradient(135deg, #00B4FD, #003ACE)"
          }
        : {};

    const content = (
      <>
        {/* Hover background slide overlay to match Figma's smart animate transition smoothly */}
        <span 
          className="absolute inset-0 bg-[#E9F4F9] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" 
        />
        {/* Text content container */}
        <span className="relative z-10">{children}</span>
      </>
    );

    if (href) {
      const isExternal = href.startsWith("http") || href.startsWith("mailto:");
      return (
        <Link
          href={href}
          className={baseClass}
          style={style}
          ref={ref as React.Ref<HTMLAnchorElement>}
          {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          {...(props as any)}
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        type="button"
        className={baseClass}
        style={style}
        ref={ref as React.Ref<HTMLButtonElement>}
        {...props}
      >
        {content}
      </button>
    );
  }
);

BrandButton.displayName = "BrandButton";

