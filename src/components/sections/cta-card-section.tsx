"use client";

import { BrandButton } from "@/components/ui/brand-button";

export function CtaCardSection() {
  return (
    <section
      id="cta-card"
      className="w-full bg-[#000D12] overflow-hidden"
      style={{ minHeight: "316px" }}
    >
      {/* Container - matching 1440px width and px-[80px] desktop margins from Figma */}
      <div className="w-full max-w-[1540px] mx-auto px-6 sm:px-12 lg:px-[80px] h-full min-h-[316px] flex flex-col lg:flex-row lg:items-center justify-between py-12 lg:py-0 gap-10 lg:gap-8">

        {/* Left Content (Text block) */}
        {/* Figma: width 607.83px, heading size 53px, sub-text 16px (70% opacity) */}
        <div className="w-full max-w-[607.83px] flex flex-col items-start text-left">
          <h2 className="font-heading text-[32px] sm:text-[53px] font-normal leading-[120%] tracking-[-1%] text-[#E9F4F9]">
            Take the full advantage of going paper-less now.
          </h2>

          <p className="mt-4 font-heading text-[16px] font-normal leading-[130%] text-[#E9F4F9]/70 max-w-[462.92px]">
            CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations
          </p>
        </div>

        {/* Right Content (CTA Buttons) */}
        {/* Figma: gap 40px, CONTACT US (outline), REQUEST DEMO (primary) */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-[40px] justify-start lg:justify-end w-full lg:w-auto flex-shrink-0">
          <BrandButton href="#contact" variant="outline">
            Contact Us
          </BrandButton>
          <BrandButton href="#contact" variant="primary">
            Request Demo
          </BrandButton>
        </div>

      </div>
    </section>
  );
}
