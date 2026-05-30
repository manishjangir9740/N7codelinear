"use client";

import Link from "next/link";

// Custom crisp SVG arrow matching the thin line right arrow in Figma
function LinkArrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-[#00B4FD] flex-shrink-0">
      <path d="M2 6H10M10 6L7 3M10 6L7 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function Footer() {
  return (
    <footer 
      className="relative w-full bg-[#000D12] pb-[60px] overflow-hidden"
      style={{ paddingTop: "130px" }}
    >
      {/* Giant ambient gradient blur ellipse at the bottom of the footer */}
      {/* Figma Ellipse 1 properties: Width 1440px, Height 556.77px, top offset 547px, 5% opacity, Layer Blur 200px */}
      <div 
        className="absolute left-1/2 -translate-x-1/2 pointer-events-none select-none z-0 rounded-full opacity-[0.05]"
        style={{
          width: "1440px",
          height: "556.77px",
          bottom: "-200px", // align bottom
          background: "linear-gradient(135deg, #00B4FD, #003ACE)",
          filter: "blur(200px)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1540px] mx-auto px-6 sm:px-12 lg:px-[80px]">
        {/* Main Row layout: Left logo column, Right content container */}
        <div className="w-full flex flex-col lg:flex-row items-start justify-start">
          
          {/* Left Logo Column (exact width 413px) */}
          <div className="flex-shrink-0 w-full lg:w-[413px] lg:mr-[50.68px] mb-12 lg:mb-0">
            <img 
              src="/logo (7).svg" 
              alt="N7 Logo" 
              className="w-[280px] lg:w-[440px] h-auto object-contain select-none pointer-events-none"
            />
          </div>

          {/* Right Content Container (aligned left edges) */}
          <div className="flex-grow flex flex-col items-start">
            
            {/* Frame 128: 3 columns, exact width 816.32px, gap 34px */}
            <div 
              className="w-full flex flex-col gap-[60px] md:gap-[121px]" 
              style={{ maxWidth: "816.32px" }}
            >
              {/* Row 1: Addresses */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-[34px] w-full">
                
                {/* Col 1: London */}
                <div className="flex flex-col gap-[12px] text-left w-full md:max-w-[249.44px]">
                  <h4 className="font-sans text-[16px] font-medium text-[#E9F4F9] leading-[130%]">
                    London
                  </h4>
                  <p className="font-sans text-[16px] font-normal text-[#E9F4F9]/70 leading-[130%]">
                    Linktia Infosystems Ltd – CB7, 26 Main Road Sundridge, TN14 6EP, England, United Kingdom.
                  </p>
                </div>

                {/* Col 2: Dubai */}
                <div className="flex flex-col gap-[12px] text-left w-full md:max-w-[249.44px]">
                  <h4 className="font-sans text-[16px] font-medium text-[#E9F4F9] leading-[130%]">
                    Dubai
                  </h4>
                  <p className="font-sans text-[16px] font-normal text-[#E9F4F9]/70 leading-[130%]">
                    Linktia Infosystems Ltd – CB7, Jumeirah Business, Center 5 Cluster W, Jumeirah Lakes Towers, Dubai, United Arab Emirates
                  </p>
                </div>

                {/* Col 3: London (Pune Address) */}
                <div className="flex flex-col gap-[12px] text-left w-full md:max-w-[249.44px]">
                  <h4 className="font-sans text-[16px] font-medium text-[#E9F4F9] leading-[130%]">
                    London
                  </h4>
                  <p className="font-sans text-[16px] font-normal text-[#E9F4F9]/70 leading-[130%]">
                    Linktia Infosystems Ltd – CB7, Nirmal, Anand Nagar, Suncity Road, Pune, Maharashtra, 411041, India
                  </p>
                </div>

              </div>

              {/* Row 2: Links */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-[34px] w-full">
                
                {/* Col 1: Solutions Links */}
                <div className="flex flex-col gap-[20px] text-left w-full md:max-w-[249.44px]">
                  <h4 className="font-sans text-[16px] font-medium text-[#E9F4F9] leading-[130%]">
                    Solutions
                  </h4>
                  <ul className="flex flex-col gap-[16px] w-full max-w-[164.02px]">
                    {[
                      { label: "Core Banking CB7", href: "#" },
                      { label: "Digital Banking N7", href: "#" },
                      { label: "Open Banking", href: "#" },
                      { label: "Loan Origination System", href: "#" },
                      { label: "Loan Management System", href: "#" },
                      { label: "Digital Transformation", href: "#" },
                    ].map((link, idx) => (
                      <li key={idx}>
                        <Link 
                          href={link.href}
                          className="group flex justify-between items-center w-full font-sans text-[16px] font-normal text-[#E9F4F9] hover:text-[#00B4FD] transition-colors leading-[130%]"
                        >
                          <span>{link.label}</span>
                          <LinkArrow />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Col 2: N7 Banking Links */}
                <div className="flex flex-col gap-[20px] text-left w-full md:max-w-[249.44px]">
                  <h4 className="font-sans text-[16px] font-medium text-[#E9F4F9] leading-[130%]">
                    N7 Banking
                  </h4>
                  <ul className="flex flex-col gap-[16px] w-full max-w-[164.02px]">
                    {[
                      { label: "About Us", href: "#" },
                      { label: "Solutions", href: "#" },
                      { label: "Contact", href: "#" },
                      { label: "Company", href: "#" },
                      { label: "Careers", href: "#" },
                      { label: "Insights", href: "#" },
                      { label: "Core Team", href: "#" },
                      { label: "Brand Center", href: "#" },
                    ].map((link, idx) => (
                      <li key={idx}>
                        <Link 
                          href={link.href}
                          className="group flex justify-between items-center w-full font-sans text-[16px] font-normal text-[#E9F4F9] hover:text-[#00B4FD] transition-colors leading-[130%]"
                        >
                          <span>{link.label}</span>
                          <LinkArrow />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Col 3: Our Socials Links */}
                <div className="flex flex-col gap-[20px] text-left w-full md:max-w-[249.44px]">
                  <h4 className="font-sans text-[16px] font-medium text-[#E9F4F9] leading-[130%]">
                    Our Socials
                  </h4>
                  <ul className="flex flex-col gap-[16px] w-full max-w-[164.02px]">
                    {[
                      { label: "LinkedIn", href: "#" },
                      { label: "X", href: "#" },
                    ].map((link, idx) => (
                      <li key={idx}>
                        <Link 
                          href={link.href}
                          className="group flex justify-between items-center w-full font-sans text-[16px] font-normal text-[#E9F4F9] hover:text-[#00B4FD] transition-colors leading-[130%]"
                        >
                          <span>{link.label}</span>
                          <LinkArrow />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

            </div>

            {/* Copyright Text - aligned exactly with the left edge of right block */}
            <div 
              className="mt-[100px] w-full text-left relative z-10"
              style={{ maxWidth: "816.32px" }}
            >
              <p className="font-sans text-[13px] font-normal text-[#E9F4F9]/30 leading-[140%]">
                Copyright © 2022 by Linktia Infosystems Limited — [CB7 and N7 as Commercial Brand] — [Registered under the Companies Act 2006 in England and Wales | Number of Incorporation 13100992]
              </p>
            </div>

          </div>

        </div>
      </div>
    </footer>
  );
}
