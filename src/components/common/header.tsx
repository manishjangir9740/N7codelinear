"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronDown, Menu, Terminal } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export function Header() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="fixed top-[31px] left-1/2 -translate-x-1/2 z-50 w-full max-w-[92%] sm:max-w-[716px] h-[47px] bg-[#2F2F2FB2] backdrop-blur-[15px] rounded-[12px] flex items-center justify-between px-4 sm:px-[10px] py-[9px] transition-all duration-300 shadow-lg">
      {/* Brand Logo */}
      <Link
        href="/"
        className="font-mono text-sm sm:text-base font-bold text-[#E9F4F9] pl-1 tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
      >
        N7
      </Link>

      {/* Desktop Navigation Links */}
      <nav className="hidden md:flex items-center space-x-10">
        <button className="flex items-center gap-1 font-mono text-[12px] font-medium uppercase text-[#E9F4F9] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring rounded-sm">
          Solutions <ChevronDown className="size-3 text-[#E9F4F9]/70" />
        </button>
        <button className="flex items-center gap-1 font-mono text-[12px] font-medium uppercase text-[#E9F4F9] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring rounded-sm">
          Resources <ChevronDown className="size-3 text-[#E9F4F9]/70" />
        </button>
        <Link
          href="#architecture"
          className="font-mono text-[12px] font-medium uppercase text-[#E9F4F9] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring rounded-sm"
        >
          About Us
        </Link>
      </nav>

      {/* Desktop Action Trigger */}
      <div className="flex items-center space-x-2">
        <Link
          href="#contact"
          className="hidden md:inline-flex h-[29px] px-4 items-center justify-center font-mono text-[10px] font-medium uppercase text-[#E9F4F9] border border-[#E9F4F9]/30 rounded-[8px] hover:bg-[#E9F4F9] hover:text-[#003ACE] hover:border-[#E9F4F9] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Request Demo
        </Link>

        {/* Mobile menu sheet toggle button */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden size-8 text-[#E9F4F9] hover:bg-white/10 cursor-pointer"
                aria-label="Toggle Navigation Menu"
              />
            }
          >
            <Menu className="size-4" />
          </SheetTrigger>
          <SheetContent side="right" className="w-[280px] bg-[#04121B] border-l border-white/10">
            <SheetTitle className="flex items-center gap-2 mb-8 text-[#E9F4F9]">
              <Terminal className="size-5 text-[#0066FF]" />
              <span className="font-mono text-base font-bold">N7 Enterprise</span>
            </SheetTitle>
            <nav className="flex flex-col space-y-4 px-5">
              <button
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between text-left font-mono text-[12px] font-medium uppercase text-[#E9F4F9] hover:text-white py-3 border-b border-white/5 cursor-pointer"
              >
                <span>Solutions</span>
                <ChevronDown className="size-3 text-[#E9F4F9]/70" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between text-left font-mono text-[12px] font-medium uppercase text-[#E9F4F9] hover:text-white py-3 border-b border-white/5 cursor-pointer"
              >
                <span>Resources</span>
                <ChevronDown className="size-3 text-[#E9F4F9]/70" />
              </button>
              <Link
                href="#architecture"
                onClick={() => setIsOpen(false)}
                className="font-mono text-[12px] font-medium uppercase text-[#E9F4F9] hover:text-white py-3 border-b border-white/5"
              >
                About Us
              </Link>
              <Link
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="flex h-[36px] w-full items-center justify-center font-mono text-[10px] font-medium uppercase text-[#E9F4F9] border border-white/30 rounded-lg hover:bg-white/10 transition-colors mt-6"
              >
                Request Demo
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
