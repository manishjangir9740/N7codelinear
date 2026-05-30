"use client";

import Image from "next/image";

function CheckIcon() {
  return (
    <svg 
      className="size-[18.52px] shrink-0" 
      viewBox="0 0 18.52 18.52" 
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="checkCircleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00B4FD" />
          <stop offset="100%" stopColor="#003ACE" />
        </linearGradient>
      </defs>
      <circle cx="9.26" cy="9.26" r="9.26" fill="url(#checkCircleGradient)" />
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

export function N7Section() {
  const leftColItems = [
    "Customer-On Boarding",
    "Managing deposits and withdrawals",
    "Transaction management",
    "Interest Calculation",
    "Payments processing (cash, cheques, mandates, NEFT, RTGS etc)",
  ];

  const rightColItems = [
    "CRM Activities",
    "Configuring New Banking Products",
    "Loan disbursal and Loan management",
    "Establishing criteria for minimum balances, interest rates, number of withdrawals allowed and so on.",
  ];

  return (
    <section 
      id="n7-section" 
      className="relative lg:h-[619px] bg-[#000D12] overflow-hidden flex items-center"
    >
      {/* Container - EXACT Figma margins of 80px left and 80px right on desktop */}
      <div className="w-full max-w-[1540px] mx-auto px-6 sm:px-12 lg:px-[80px] h-full relative z-10">

        {/* Right Content Block Wrapper - Aligned to the exact right of the container and vertically centered */}
        <div className="w-full h-full flex justify-end items-start relative z-10 pointer-events-none">
          <div className="w-full max-w-[495.3px] lg:w-[495.3px] flex-shrink-0 flex flex-col items-start text-left pointer-events-auto py-[100px] lg:py-0 lg:h-full lg:justify-center">
            
            <h2 className="font-heading text-[22px] sm:text-[27px] font-normal leading-[130%] tracking-[0%] text-[#E9F4F9] max-w-[495.3px]">
              Run a more efficient, flexible,and digitally connected corebanking system
            </h2>
            
            <p className="mt-8 font-heading text-[16px] font-semibold leading-[130%] text-[#E9F4F9]">
              What you will get:
            </p>
            
            {/* Checklist Grid */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-[36px] gap-y-[16px] w-full max-w-[600px] lg:max-w-none">
              
              {/* Left Column */}
              <div className="flex flex-col gap-4">
                {leftColItems.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckIcon />
                    <span className="font-heading text-[16px] font-normal leading-[130%] text-[#E9F4F9]/80">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-4">
                {rightColItems.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckIcon />
                    <span className="font-heading text-[16px] font-normal leading-[130%] text-[#E9F4F9]/80">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>

        {/* Left Column (Laptop Mockup) - Fixed position & overflow cut-off on desktop */}
        {/* Symmetrical to the 3rd section, it is positioned absolutely at left-[-127.33px] and top-[78.35px] */}
        <div className="w-full lg:w-auto flex justify-center flex-shrink-0 relative z-10 pb-[100px] lg:pb-0 lg:absolute lg:left-[-127.33px] lg:top-[78.35px] lg:pointer-events-none lg:select-none">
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
                  src="/fourth_section/section left 4.png"
                  alt="KYC Dashboard"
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
