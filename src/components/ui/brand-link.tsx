import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface BrandLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children?: React.ReactNode;
}

export const BrandLink = React.forwardRef<HTMLAnchorElement, BrandLinkProps>(
  ({ className, href, children = "Learn More", ...props }, ref) => {
    const isExternal = href.startsWith("http") || href.startsWith("mailto:");

    const baseClass = cn(
      "group/link inline-flex items-center gap-1.5 font-mono text-[14px] font-medium uppercase tracking-wider text-[#00B4FD] hover:text-[#00B4FD]/80 transition-colors select-none cursor-pointer",
      className
    );

    const isLearnMore = typeof children === "string" && children.toLowerCase() === "learn more";
    let firstPart = children;
    let secondPart = "";

    if (isLearnMore && typeof children === "string") {
      const splitIndex = children.toUpperCase().indexOf("N");
      if (splitIndex !== -1) {
        firstPart = children.substring(0, splitIndex);
        secondPart = children.substring(splitIndex);
      }
    }

    const content = (
      <>
        <span className="inline-flex items-baseline">
          <span className="relative pb-[2px] border-b border-[#00B4FD] transition-colors group-hover/link:border-[#00B4FD]/80">
            {firstPart}
          </span>
          <span>{secondPart}</span>
        </span>
        {/* Animated right arrow that shifts horizontally on hover */}
        <span className="text-[15px] transition-transform duration-300 group-hover/link:translate-x-1.5">
          →
        </span>
      </>
    );

    return (
      <Link 
        href={href} 
        className={baseClass} 
        ref={ref} 
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(props as any)}
      >
        {content}
      </Link>
    );
  }
);

BrandLink.displayName = "BrandLink";
