"use client";

import Image from "next/image";
import { BrandButton } from "@/components/ui/brand-button";

// Figma-accurate READ MORE button:
// Width: Hug (287px), Height: Hug (36px), Radius: 10px
// Border: 1px, All sides, #E9F4F9 at 50% opacity
// Padding: Top 10px, Right 111px, Bottom 10px, Left 111px
// Font: Chivo Mono Medium, Weight 400, Size 12px, Line height 130%, Letter spacing 0%, Case Uppercase
// Color: #E9F4F9 (50% opacity on the text too from the border color but text is white)
function ReadMoreButton({ href = "#contact" }: { href?: string }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center font-mono text-[12px] font-normal uppercase leading-[130%] tracking-[0%] text-[#E9F4F980] transition-all duration-300 hover:bg-[#E9F4F9]/5"
      style={{
        height: "36px",
        borderRadius: "10px",
        border: "1px solid rgba(233, 244, 249, 0.5)",
        paddingTop: "10px",
        paddingBottom: "10px",
        paddingLeft: "111px",
        paddingRight: "111px",
        whiteSpace: "nowrap",
      }}
    >
      READ MORE
    </a>
  );
}

export function UpToSpeedSection() {
  const cardsData = [
    {
      id: 2,
      tag: "GETTING STARTED",
      title: "How to transition from a traditional to a digital bank",
      author: "David Grohl",
      date: "17/08/24",
    },
    {
      id: 3,
      tag: "GETTING STARTED",
      title: "How to transition from a traditional to a digital bank",
      author: "David Grohl",
      date: "17/08/24",
    },
  ];

  return (
    <section
      id="up-to-speed"
      className="relative w-full bg-[#000D12] overflow-hidden py-[100px] lg:py-[140px]"
    >

      {/* Figma Ellipse 1: 556.77x556.77px, Top 160.23px, Left 58.23px, Opacity 10%, Blur 200, Linear Gradient #00B4FD → #003ACE */}
      <div
        className="absolute rounded-full pointer-events-none z-0"
        style={{
          width: "456.77px",
          height: "456.77px",
          top: "240.23px",
          left: "108.23px",
          opacity: 0.1,
          filter: "blur(100px)",
          background: "linear-gradient(135deg, #00B4FD, #003ACE)",
        }}
      />

      <div className="w-full max-w-[1540px] mx-auto px-6 sm:px-12 lg:px-[80px] relative z-10 flex flex-col lg:flex-row items-start">

        {/* Left Column: Title and Insights action — aligned to top */}
        <div className="w-full lg:w-[463px] flex-shrink-0 flex flex-col items-start text-left space-y-8 relative z-10 lg:mr-[146px]">
          {/* Figma heading: Archivo Regular, 37px, 120% line height, -1% tracking, #E9F4F9 */}
          <h2
            className="font-sans text-[37px] font-normal text-[#E9F4F9] w-full"
            style={{ lineHeight: "120%", letterSpacing: "-1%" }}
          >
            Get yourself up-to-speed on all the things happening in fintech
          </h2>

          {/* INSIGHTS button — uses BrandButton outline matching other sections */}
          <BrandButton href="#contact" variant="outline">
            INSIGHTS
          </BrandButton>
        </div>

        {/* Right Column: Grid stack of insights cards */}
        <div className="w-full lg:flex-1 flex flex-col items-start relative z-10 mt-10 lg:mt-0">

          {/* Card 1 (Large Top Card) */}
          {/* Figma: row layout, image left, content right, gap between them */}
          <div className="w-full rounded-[18px] bg-[#01141B] p-6 lg:p-[24px] flex flex-col md:flex-row items-start gap-6 lg:gap-[32px] border border-[#E9F4F9]/5 shadow-2xl">

            {/* Left Graphic: #07193C bg, 295px w, 267px h, rounded-8px */}
            <div
              className="relative flex-shrink-0 bg-[#07193C] rounded-[8px] flex items-center justify-center overflow-hidden"
              style={{ width: "295px", height: "267px", minWidth: "295px" }}
            >
              {/* Inner image: 257.2px x 218.18px, centered (24.41px top/bottom offset, 18.9px left/right) */}
              <div
                className="relative"
                style={{ width: "257.2px", height: "218.18px" }}
              >
                <Image
                  src="/up-to-speed/Frame 55.png"
                  alt="Transitioning to Digital Banking Illustration"
                  fill
                  sizes="257px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            {/* Right content block */}
            <div className="flex flex-col items-start text-left flex-grow">
              {/* Tag: Chivo Mono Medium, 400, 12px, 130% LH, 0% LS, Uppercase, #2490BB, 80% opacity */}
              <span
                className="font-mono text-[12px] font-normal uppercase text-[#2490BB]"
                style={{ lineHeight: "130%", letterSpacing: "0%", opacity: 0.8 }}
              >
                GETTING STARTED
              </span>

              {/* Title: Archivo Regular, 27px, 120% LH, #E9F4F9 */}
              <h3
                className="font-sans text-[27px] font-normal text-[#E9F4F9] mt-3"
                style={{ lineHeight: "120%" }}
              >
                How to transition from a traditional to a digital bank
              </h3>

              {/* Author + Date: Archivo Regular, 14px, #E9F4F9/50 */}
              <span className="font-sans text-[14px] font-normal text-[#E9F4F9]/50 mt-2">
                David Grohl &nbsp;&middot;&nbsp; 17/08/24
              </span>

              {/* READ MORE: Figma exact button */}
              <div className="mt-8 w-full">
                <ReadMoreButton />
              </div>
            </div>

          </div>

          {/* Bottom Card Row (Card 2 & Card 3) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 w-full">
            {cardsData.map((card, idx) => (
              <div
                key={idx}
                className="rounded-[18px] bg-[#01141B] p-6 lg:p-[24px] flex flex-col justify-between min-h-[280px] border border-[#E9F4F9]/5 shadow-2xl"
              >
                <div className="flex flex-col items-start text-left">
                  {/* Tag: Chivo Mono Medium, 400, 12px, 130% LH, 0% LS, Uppercase, #2490BB, 80% opacity */}
                  <span
                    className="font-mono text-[12px] font-normal uppercase text-[#2490BB]"
                    style={{ lineHeight: "130%", letterSpacing: "0%", opacity: 0.8 }}
                  >
                    {card.tag}
                  </span>

                  {/* Title: Archivo Regular, 27px, 120% LH, #E9F4F9 */}
                  <h4
                    className="font-sans text-[27px] font-normal text-[#E9F4F9] mt-3"
                    style={{ lineHeight: "120%" }}
                  >
                    {card.title}
                  </h4>

                  {/* Author + Date */}
                  <span className="font-sans text-[14px] font-normal text-[#E9F4F9]/50 mt-2">
                    {card.author} &nbsp;&middot;&nbsp; {card.date}
                  </span>
                </div>

                {/* READ MORE: Figma exact button — full width in small cards */}
                <div className="mt-8">
                  <a
                    href="#contact"
                    className="w-full inline-flex items-center justify-center font-mono text-[12px] font-normal uppercase leading-[130%] tracking-[0%] text-[#E9F4F9]/50 transition-all duration-300 hover:bg-[#E9F4F9]/5"
                    style={{
                      height: "36px",
                      borderRadius: "10px",
                      border: "1px solid rgba(233, 244, 249, 0.5)",
                      paddingTop: "10px",
                      paddingBottom: "10px",
                    }}
                  >
                    READ MORE
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Footer Navigation Link */}
          <div className="w-full flex justify-end mt-6">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 font-mono text-[13px] font-semibold uppercase tracking-widest text-[#00B4FD] hover:text-[#00CFFD] transition-colors duration-300 group/link"
            >
              Read All Insights
              <span className="text-[14px] transition-transform duration-300 group-hover/link:translate-x-1">
                →
              </span>
            </a>
          </div>

        </div>

      </div>

    </section>
  );
}
