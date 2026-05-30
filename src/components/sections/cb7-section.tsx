"use client";

import Image from "next/image";
import { BrandButton } from "@/components/ui/brand-button";
import { BrandLink } from "@/components/ui/brand-link";

export function CB7Section() {
  return (
    <section 
      id="cb7" 
      className="relative lg:h-[619px] bg-[#000D12] overflow-hidden flex items-center"
    >
      {/* Giant CB7 Outline background text - EXACT Figma properties, faded opacity, stroke gradient */}
      <svg 
        width="1200" 
        height="687" 
        viewBox="0 0 1200 687" 
        fill="none" 
        className="absolute left-[100px] lg:left-[-100px] top-[-30px] pointer-events-none select-none z-0 opacity-[10%] hidden lg:block overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="cb7Gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00B4FD" />
            <stop offset="100%" stopColor="#003ACE" />
          </linearGradient>
        </defs>
        <text
          x="0"
          y="540"
          fontFamily="Archivo, sans-serif"
          fontSize="572.63px"
          fontWeight="500"
          fill="none"
          stroke="url(#cb7Gradient)"
          strokeWidth="1.59"
        >
          CB7
        </text>
      </svg>

      {/* Container - EXACT Figma margins of 80px left and 80px right on desktop */}
      <div className="w-full max-w-[1540px] mx-auto px-6 sm:px-12 lg:px-[80px] h-full relative z-10">
        
        {/* Left Column (Frame 80) - Exact Figma typography, constraints, and vertical flex centering */}
        <div className="w-full max-w-[607.83px] lg:w-[607.83px] flex-shrink-0 flex flex-col items-start text-left relative z-10 py-[100px] lg:py-0 lg:h-full lg:justify-center">
          <h2 className="font-heading text-[36px] sm:text-[53px] font-normal leading-[120%] tracking-[-1%] text-[#E9F4F9] max-w-[607.83px]">
            A complete cloud-based core banking.
          </h2>
          
          <p className="mt-6 font-heading text-[16px] font-normal leading-[130%] text-[#E9F4F9]/80 max-w-[327.19px]">
            Faster time to market with our cloud-based core banking services
          </p>
          
          <div className="mt-8 flex flex-col items-start gap-6">
            <BrandButton href="#contact" variant="primary">
              Request Demo
            </BrandButton>
            <BrandLink href="#contact" className="ml-1">
              Learn More
            </BrandLink>
          </div>
        </div>

        {/* Right Column (Laptop Mockup) - Fixed position & overflow cut-off on desktop */}
        {/* On desktop, it is positioned absolutely at right-[-127.33px] and top-[78.35px] to align perfectly with vertically centered text */}
        <div className="w-full lg:w-auto flex justify-center flex-shrink-0 relative z-10 pb-[100px] lg:pb-0 lg:absolute lg:right-[-127.33px] lg:top-[78.35px] lg:pointer-events-none lg:select-none">
          <div className="relative w-[270px] h-[180px] min-[360px]:w-[310px] min-[360px]:h-[210px] min-[420px]:w-[360px] min-[420px]:h-[240px] sm:w-[500px] sm:h-[340px] md:w-[651.67px] md:h-[462.29px] transition-all duration-300">
            
            {/* Laptop Screen - Rounded top and gradient border */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[230px] h-[150px] min-[360px]:w-[265px] min-[360px]:h-[175px] min-[420px]:w-[308px] min-[420px]:h-[204px] sm:w-[428px] sm:h-[284px] md:w-[651.67px] md:h-[431.99px] border-[1.05px] border-transparent rounded-t-[7px] sm:rounded-t-[11px] md:rounded-t-[15.77px] overflow-hidden"
              style={{
                background: "linear-gradient(#000D12, #000D12) padding-box, linear-gradient(135deg, #00B4FD, #003ACE) border-box",
              }}
            >
              {/* Screen display container matching 10.22px left and 7.57px top border offsets in Figma */}
              <div className="absolute top-[7.57px] left-[10.22px] w-[calc(100%-20.44px)] h-[calc(100%-23.19px)]">
                <Image
                  src="/third section/rightsideimage.png"
                  alt="AML Dashboard"
                  fill
                  sizes="631px"
                  className="object-cover object-left-top"
                  priority
                />
              </div>
            </div>

            {/* Laptop Base - Centered, wider than screen, gradient border */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[270px] h-[10px] min-[360px]:w-[310px] min-[360px]:h-[12px] min-[420px]:w-[360px] min-[420px]:h-[14px] sm:w-[500px] sm:h-[20px] md:w-[765.94px] md:h-[30.3px] border-[1.05px] border-transparent rounded-t-[2px] sm:rounded-t-[4px] md:rounded-t-[5.26px] rounded-b-[6px] sm:rounded-b-[10px] md:rounded-b-[14.72px]"
              style={{
                background: "linear-gradient(#000D12, #000D12) padding-box, linear-gradient(135deg, #00B4FD, #003ACE) border-box",
              }}
            />

          </div>
        </div>

      </div>
    </section>
  );
}
