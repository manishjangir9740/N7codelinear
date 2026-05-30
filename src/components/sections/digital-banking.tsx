"use client";

import Image from "next/image";
import { BrandButton } from "@/components/ui/brand-button";
import { BrandLink } from "@/components/ui/brand-link";

// Symmetrical High-Fidelity blue gradient checkmark icon matching Figma exactly
function CheckIcon() {
  return (
    <svg 
      className="size-[18.52px] shrink-0" 
      viewBox="0 0 18.52 18.52" 
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="dbCheckCircleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00B4FD" />
          <stop offset="100%" stopColor="#003ACE" />
        </linearGradient>
      </defs>
      <circle cx="9.26" cy="9.26" r="9.26" fill="url(#dbCheckCircleGradient)" />
      <path 
        d="M13.2 6.5L8 11.7L5.3 9" 
        stroke="white" 
        strokeWidth="1.6" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DigitalBankingSection() {
  const firstSectionChecklist = [
    "Pre-integrated Security System",
    "Fully Compliant With Regulatory Requirement",
    "Digitally Connected Core",
  ];

  const secondSectionChecklist = [
    "Adaptive & Intelligent API monetization",
    "Ambient User Experience",
    "Cloud-native With lower TCO",
  ];

  const thirdSectionChecklist = [
    "Branchless & Paperless Banking",
    "Digital Transformation Capability",
    "Optimized, Adoptable and Scalable",
  ];

  return (
    <section 
      id="digital-banking" 
      className="relative w-full bg-[#E9F4F9] overflow-hidden py-[100px] lg:py-[140px] flex flex-col gap-0"
    >
      {/* Ellipse 1 orange/gold glow - EXACT Figma properties */}
      <div 
        className="absolute rounded-full pointer-events-none select-none z-0 filter blur-[100px]"
        style={{
          width: "585.85px",
          height: "585.85px",
          top: "-260.85px",
          left: "-85.85px",
          opacity: 0.02,
          background: "linear-gradient(135deg, #FDA700, #CE5700)"
        }}
      />

      {/* Ellipse 2 orange/gold glow - EXACT Figma properties */}
      <div 
        className="absolute rounded-full pointer-events-none select-none z-0 filter blur-[100px]"
        style={{
          width: "778.74px",
          height: "778.74px",
          top: "-91.57px",
          left: "661.26px",
          opacity: 0.05,
          background: "linear-gradient(135deg, #FDA700, #CE5700)"
        }}
      />
      
      {/* Large swirling background graphic - EXACT Figma vector size & opacity, loaded directly from assets for 100% fidelity */}
      <img 
        src="/digital_banking/Vector%20(3).svg" 
        alt="Background Swirl" 
        className="absolute top-[580px] left-[-350px] w-[1243px] h-[1245px] pointer-events-none select-none z-0 hidden lg:block"
      />

      {/* ----------------- SUB-SECTION 1: DIGITAL BANKING OUT-OF-THE-BOX ----------------- */}
      <div className="w-full max-w-[1540px] mx-auto px-6 sm:px-12 lg:px-[80px] relative z-10">
        
        {/* Giant N7 Outline background text - EXACT Figma vector positioning, loaded directly from assets for 100% fidelity */}
        <img 
          src="/digital_banking/N7.svg" 
          alt="N7 background watermark" 
          className="absolute left-[320px] top-[-150px] w-[744px] h-[687px] pointer-events-none select-none z-0 opacity-40 hidden lg:block"
        />

        <div className="w-full lg:flex lg:items-start lg:gap-[102px]">
          
          {/* Left Block (Column 1): Heading, Description, and CTAs */}
          <div className="w-full lg:max-w-[439px] flex flex-col items-start text-left space-y-8 relative z-10">
            <div className="space-y-6">
              <h2 className="font-heading text-[28px] sm:text-[36px] lg:text-[53px] font-normal leading-[120%] tracking-[-1%] text-[#000D12]">
                Digital banking out-of-the-box
              </h2>
              <p className="font-heading text-[15px] lg:text-[16px] font-normal leading-[130%] text-[#000D12]/80 max-w-[460px]">
                N7 helps your financial institution improve the client experience, automate and optimize procedures
              </p>
            </div>
            {/* Stacking CTAs vertically exactly matching the Figma Flow layout */}
            <div className="flex flex-col items-start gap-4 pt-2 w-full">
              <BrandButton href="#contact" variant="primary">
                Request Demo
              </BrandButton>
              <BrandLink 
                href="#contact" 
                className="text-[#0066FF] hover:text-[#003ACE] ml-1.5 [&_span.border-b]:border-[#0066FF] [&_span.border-b]:group-hover/link:border-[#003ACE]"
              >
                Learn More
              </BrandLink>
            </div>
          </div>

          {/* Right Block (Column 2): Symmetrical Two-Column Content Block (mockup + checklist) */}
          <div className="w-full lg:max-w-[614px] grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[76px] items-center relative z-10">
            
            {/* Left inside: mockup */}
            <div className="flex justify-center items-center relative py-6 z-10 w-full max-w-[269px] mx-auto">
              {/* Orange/Gold linear gradient glow behind iPhone */}
              <div 
                className="absolute w-[260px] h-[260px] sm:w-[450px] sm:h-[450px] rounded-full opacity-[0.05] blur-[80px] sm:blur-[100px] z-0 pointer-events-none"
                style={{
                  background: "linear-gradient(135deg, #FDA700, #CE5700)",
                  transform: "translate3d(0, 0, 0)"
                }}
              />

              {/* iPhone 13 Pro pre-rendered mockup from Figma */}
              <div className="relative w-[230px] h-[464px] min-[360px]:w-[269px] min-[360px]:h-[543px] z-10 drop-shadow-[0_25px_50px_rgba(0,13,18,0.15)] select-none transition-all duration-300">
                <Image
                  src="/digital_banking/iPhone-13-Pro-Front.png"
                  alt="Digital Banking App Transactions Mockup"
                  width={269}
                  height={543}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
            </div>

            {/* Right inside: checklist */}
            <div className="flex flex-col items-start text-left space-y-6 w-full lg:max-w-[269px] relative z-10">
              <h3 className="font-heading text-[16px] font-medium leading-[130%] text-[#000D12]">
                Fully compliant with regulatory requirement
              </h3>
              
              <p className="font-heading text-[16px] font-normal leading-[130%] text-[#000D12]/70">
                The governance of risk management with regulations is achieved by our risk management framework that is fully integrated to work with digital bank's operational-risk protocols and procedures.
              </p>
              
              {/* Checklist with razor-sharp, visible CheckIcons */}
              <div className="flex flex-col gap-3.5 pt-2 w-full">
                {firstSectionChecklist.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckIcon />
                    <span className="font-heading text-[16px] font-medium text-[#000D12]/70 leading-[130%]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>


      {/* ----------------- SUB-SECTION 2: NO LEGACY IT SYSTEMS ----------------- */}
      <div className="w-full max-w-[1540px] mx-auto px-6 sm:px-12 lg:px-[80px] relative z-10 pt-[110px]">
        <div className="w-full lg:flex lg:items-start lg:gap-[102px]">
          {/* Empty left placeholder to align columns perfectly with Sub-section 1 */}
          <div className="hidden lg:block w-full lg:max-w-[439px] flex-shrink-0" />

          <div className="w-full lg:max-w-[614px] grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[76px] items-center relative z-10">
            
            <div className="flex flex-col items-start text-left space-y-6 w-full lg:max-w-[269px] relative z-10">
              <h3 className="font-heading text-[16px] font-medium leading-[130%] text-[#000D12]">
                No legacy IT systems
              </h3>
              
              <p className="font-heading text-[16px] font-normal leading-[130%] text-[#000D12]/70">
                Our Digital Banking solution and multilayered approach helps financial institutions take advantage of digital transformation by ensuring customer trust and regulatory compliance.
              </p>
              
              {/* Checklist with razor-sharp, visible CheckIcons */}
              <div className="flex flex-col gap-3.5 pt-4 w-full">
                {secondSectionChecklist.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckIcon />
                    <span className="font-heading text-[16px] font-medium text-[#000D12]/70 leading-[130%]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Block (Column span 1): High-Fidelity iPhone mockup 2 (Telemetry Chart) */}
            <div className="flex justify-center items-center relative py-6 z-10 w-full max-w-[269px] mx-auto">
              
              {/* Subtle blue background glow */}
              <div 
                className="absolute w-[260px] h-[260px] sm:w-[450px] sm:h-[450px] rounded-full opacity-[0.05] blur-[80px] sm:blur-[100px] z-0 pointer-events-none"
                style={{
                  background: "linear-gradient(135deg, #00B4FD, #003ACE)",
                  transform: "translate3d(0, 0, 0)"
                }}
              />

              {/* iPhone 13 Pro pre-rendered mockup from Figma */}
              <div className="relative w-[230px] h-[464px] min-[360px]:w-[269px] min-[360px]:h-[543px] z-10 drop-shadow-[0_25px_50px_rgba(0,13,18,0.15)] select-none transition-all duration-300">
                <Image
                  src="/digital_banking/iPhone 13 Pro.png"
                  alt="Digital Banking Telemetry Chart Mockup"
                  width={269}
                  height={543}
                  className="w-full h-full object-contain"
                />
              </div>

            </div>

          </div>
        </div>
      </div>


      {/* ----------------- SUB-SECTION 3: NO TRADITIONAL BRANCHES ----------------- */}
      <div className="w-full max-w-[1540px] mx-auto px-6 sm:px-12 lg:px-[80px] relative z-10 pt-[110px]">
        
        {/* Giant outline 7 shape loaded directly from assets for 100% fidelity */}
        <img 
          src="/digital_banking/7.svg" 
          alt="Background Outline 7" 
          className="absolute right-[-240px] top-[80px] w-[800px] h-[1000px] pointer-events-none select-none z-0 hidden lg:block"
        />

        <div className="w-full lg:flex lg:items-start lg:gap-[102px]">
          {/* Empty left placeholder to align columns perfectly with Sub-section 1 */}
          <div className="hidden lg:block w-full lg:max-w-[439px] flex-shrink-0" />

          <div className="w-full lg:max-w-[614px] grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[76px] items-center relative z-10">
            
            {/* Left Block (Column span 1): iPhone mockup 3 (Settings Menu) */}
            <div className="flex justify-center items-center relative py-6 z-10 w-full max-w-[269px] mx-auto">
              
              {/* Subtle blue background glow */}
              <div 
                className="absolute w-[260px] h-[260px] sm:w-[450px] sm:h-[450px] rounded-full opacity-[0.05] blur-[80px] sm:blur-[100px] z-0 pointer-events-none"
                style={{
                  background: "linear-gradient(135deg, #00B4FD, #003ACE)",
                  transform: "translate3d(0, 0, 0)"
                }}
              />

              {/* iPhone 13 Pro pre-rendered mockup from Figma */}
              <div className="relative w-[230px] h-[464px] min-[360px]:w-[269px] min-[360px]:h-[543px] z-10 drop-shadow-[0_25px_50px_rgba(0,13,18,0.15)] select-none transition-all duration-300">
                <Image
                  src="/digital_banking/iPhone-13-Pro-Front (1).png"
                  alt="Digital Banking Settings Profile Mockup"
                  width={269}
                  height={543}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="flex flex-col items-start text-left space-y-6 w-full lg:max-w-[269px] relative z-10">
              <h3 className="font-heading text-[16px] font-medium leading-[130%] text-[#000D12]">
                No traditional branches
              </h3>
              
              <p className="font-heading text-[16px] font-normal leading-[130%] text-[#000D12]/70">
                Our Digital Banking out-of-the-box helps you to accelerate innovation while reducing risks and optimising operational costs for a seamless branchless experience.
              </p>
              
              {/* Checklist with razor-sharp, visible CheckIcons */}
              <div className="flex flex-col gap-3.5 pt-4 w-full">
                {thirdSectionChecklist.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckIcon />
                    <span className="font-heading text-[16px] font-medium text-[#000D12]/70 leading-[130%]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ----------------- SUB-SECTION 4: CTA CARD SECTION ----------------- */}
      <div className="w-full max-w-[1540px] mx-auto px-6 sm:px-12 lg:px-[80px] relative z-20 pt-[110px] pb-[40px]">
        <div 
          className="relative w-full rounded-[27px] overflow-hidden px-8 py-16 sm:px-12 lg:px-[80px] lg:h-[427px] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12 lg:gap-[60px] z-10 shadow-[0_30px_60px_rgba(0,13,18,0.3)] bg-gradient-to-br from-[#031E2A] to-[#000D12]"
          style={{
            background: "linear-gradient(135deg, #031E2A, #000D12)"
          }}
        >
          {/* Symmetrical Figma Ellipse 3 blue gradient glow inside the card */}
          <div 
            className="absolute left-[-364px] top-[-176px] w-[778.74px] h-[778.74px] rounded-full opacity-[0.10] blur-[100px] pointer-events-none z-0"
            style={{
              background: "linear-gradient(135deg, #00CFFD, #0015CE)"
            }}
          />

          {/* Giant N7 watermark inside the card */}
          <div className="absolute left-[680px] top-[-130px] w-[744px] h-[687px] pointer-events-none select-none z-0 opacity-[30%] overflow-visible hidden lg:block">
            <svg 
              width="744" 
              height="687" 
              viewBox="0 0 744 687" 
              fill="none" 
              className="w-full h-full overflow-visible"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="cardN7Gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#00B4FD" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#003ACE" stopOpacity="0" />
                </linearGradient>
              </defs>
              <text
                x="0"
                y="540"
                fontFamily="Archivo, sans-serif"
                fontSize="572.63px"
                fontWeight="500"
                fill="none"
                stroke="url(#cardN7Gradient)"
                strokeWidth="1.59"
              >
                N7
              </text>
            </svg>
          </div>

          {/* Left Block: Heading and Description */}
          <div className="flex flex-col items-start text-left space-y-6 max-w-[608px] relative z-10">
            <h2 className="font-heading text-[28px] sm:text-[38px] lg:text-[53px] font-normal leading-[120%] tracking-[-1%] text-[#E9F4F9]">
              Take the full advantage of going paper-less now.
            </h2>
            <p className="font-heading text-[15px] lg:text-[16px] font-normal leading-[130%] text-[#E9F4F9]/70 max-w-[463px]">
              N7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations
            </p>
          </div>

          {/* Right Block: Flex buttons aligned horizontally on desktop using high-fidelity BrandButton component */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 lg:gap-[32px] shrink-0 relative z-10 w-full lg:w-auto">
            <BrandButton href="#contact" variant="outline">
              Contact Us
            </BrandButton>
            <BrandButton href="#contact" variant="primary">
              Request Demo
            </BrandButton>
          </div>

        </div>
      </div>

    </section>
  );
}
