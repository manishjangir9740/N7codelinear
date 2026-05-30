"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";

// Figma exact specs from design inspection:
// Card (Frame 50): 1015px × 438px, bg #01141B, radius 18px
// Left Block (Frame 54): 421.51px wide, 381.5px high, top 25.5px, left 24px, radius 11.43px, bg #07193C
// Right Content Block (Frame 112): 480px wide, height 327.01px (Hug), top 55.49px, left 523px, gap 46px
// GETTING STARTED tag: Chivo Mono, 12px, #2490BB, 80% opacity
// Title: Archivo Regular, 40px, 120% LH, #E9F4F9, letter-spacing -1%
// Company logo: logo SVG only
// READ MORE text: Chivo Mono Medium (weight 400), 12px, uppercase, color #E9F4F9 at 50% opacity
// READ MORE button container: height 36px, radius 10px, border 1px solid rgba(233, 244, 249, 0.5)

const SLIDES = [
  {
    id: 1,
    tag: "GETTING STARTED",
    title: "How we help brand reach out to more people",
    logoSrc: "/home/logo.svg",
    logoWidth: 73,
    logoHeight: 19,
    imageSrc: "/up-to-speed/Frame 55.png",
  },
  {
    id: 2,
    tag: "GETTING STARTED",
    title: "How we help brand reach out to more people",
    logoSrc: "/home/logo (2).svg",
    logoWidth: 102,
    logoHeight: 19,
    imageSrc: "/up-to-speed/Frame 55.png",
  },
  {
    id: 3,
    tag: "CASE STUDY",
    title: "How we help brand reach out to more people",
    logoSrc: "/home/logo (3).svg",
    logoWidth: 90,
    logoHeight: 19,
    imageSrc: "/up-to-speed/Frame 55.png",
  },
  {
    id: 4,
    tag: "GETTING STARTED",
    title: "How we help brand reach out to more people",
    logoSrc: "/home/logo (4).svg",
    logoWidth: 80,
    logoHeight: 19,
    imageSrc: "/up-to-speed/Frame 55.png",
  },
  {
    id: 5,
    tag: "CASE STUDY",
    title: "How we help brand reach out to more people",
    logoSrc: "/home/logo (5).svg",
    logoWidth: 100,
    logoHeight: 19,
    imageSrc: "/up-to-speed/Frame 55.png",
  },
  {
    id: 6,
    tag: "GETTING STARTED",
    title: "How we help brand reach out to more people",
    logoSrc: "/home/logo (6).svg",
    logoWidth: 90,
    logoHeight: 19,
    imageSrc: "/up-to-speed/Frame 55.png",
  },
];

// Figma arrow buttons: 42×42px circle, border #00B4FD with width 1.36px, arrow path inside is #00B4FD
function ArrowButton({
  direction,
  onClick,
}: {
  direction: "left" | "right";
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={direction === "left" ? "Previous" : "Next"}
      className="flex-shrink-0 inline-flex items-center justify-center rounded-full transition-colors duration-200 hover:bg-[#00B4FD]/10 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#00B4FD]"
      style={{
        width: 42,
        height: 42,
        border: "1.36px solid #00B4FD",
        background: "transparent",
      }}
    >
      {direction === "left" ? (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M10 3L5 8L10 13" stroke="#00B4FD" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M6 3L11 8L6 13" stroke="#00B4FD" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
    </button>
  );
}

// Dot indicators: active = 38.01x11.91px pill color #0B4B63, inactive = 11.91x11.91px circle
function DotIndicator({
  total,
  current,
  onChange,
}: {
  total: number;
  current: number;
  onChange: (i: number) => void;
}) {
  return (
    <div className="flex items-center gap-[5px]">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => onChange(i)}
          aria-label={`Slide ${i + 1}`}
          className="rounded-full transition-all duration-500 cursor-pointer"
          style={{
            width: i === current ? "38.01px" : "11.91px",
            height: "11.91px",
            borderRadius: "6.01px",
            background:
              i === current
                ? "#0B4B63"
                : "rgba(11, 75, 99, 0.25)",
            border: "none",
            padding: 0,
          }}
        />
      ))}
    </div>
  );
}


export function CaseStudiesSection() {
  const [current, setCurrent] = useState(0);
  const total = SLIDES.length;
  const [mounted, setMounted] = useState(false);
  const [windowWidth, setWindowWidth] = useState(375);

  // Track window size to compute responsive positioning
  useEffect(() => {
    setMounted(true);
    setWindowWidth(window.innerWidth);
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const goto = useCallback(
    (idx: number) => {
      setCurrent(((idx % total) + total) % total);
    },
    [total]
  );

  const prev = useCallback(() => goto(current - 1), [current, goto]);
  const next = useCallback(() => goto(current + 1), [current, goto]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  // Swipe/drag support
  const dragStart = useRef<number | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    dragStart.current = e.clientX;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStart.current === null) return;
    const delta = e.clientX - dragStart.current;
    if (Math.abs(delta) > 40) {
      if (delta < 0) next();
      else prev();
    }
    dragStart.current = null;
  };

  const isDesktop = mounted && windowWidth >= 1200;
  const isTablet = mounted && windowWidth >= 768 && windowWidth < 1200;
  const isMobile = !mounted || windowWidth < 768;

  // Exact Figma properties:
  let cardWidth = 1015;
  let cardHeight = 438;
  let leftBlockWidth = 421.51;
  let leftBlockHeight = 381.5;
  let leftBlockTop = 25.5;
  let leftBlockLeft = 24;
  let leftBlockRadius = 11.43;

  let rightBlockWidth = 480;
  let rightBlockHeight = 327.01;
  let rightBlockTop = 55.49;
  let rightBlockLeft = 523;

  let shift = 150; // Shift for stacked peek cards

  if (isTablet) {
    const scaleFactor = Math.min(1, (windowWidth - 48) / 1015);
    cardWidth = 1015 * scaleFactor;
    cardHeight = 438 * scaleFactor;
    leftBlockWidth = 421.51 * scaleFactor;
    leftBlockHeight = 381.5 * scaleFactor;
    leftBlockTop = 25.5 * scaleFactor;
    leftBlockLeft = 24 * scaleFactor;
    leftBlockRadius = 11.43 * scaleFactor;

    rightBlockWidth = 480 * scaleFactor;
    rightBlockHeight = 327.01 * scaleFactor;
    rightBlockTop = 55.49 * scaleFactor;
    rightBlockLeft = 523 * scaleFactor;

    shift = windowWidth * 0.1;
  } else if (isMobile) {
    cardWidth = windowWidth - 32;
    cardHeight = 400;
    shift = 0; // Stack flatly on mobile viewports
  }

  return (
    <section
      id="case-studies"
      className="relative w-full bg-[#000D12] py-[80px] lg:py-[120px]"
      style={{ overflow: "hidden" }}
    >
      {/* Section heading: Archivo Regular, centered */}
      <h2
        className="text-center font-sans font-normal text-[#E9F4F9] mb-[56px] lg:mb-[72px]"
        style={{ fontSize: "clamp(36px, 3.7vw, 53px)", lineHeight: "120%", letterSpacing: "-1%" }}
      >
        Our Case Studies
      </h2>

      {/* Slider Viewport */}
      <div
        className="w-full relative select-none flex items-center justify-center"
        style={{
          height: `${cardHeight + 16}px`,
          overflow: "hidden",
          cursor: isMobile ? "default" : "grab",
        }}
        onPointerDown={isMobile ? undefined : onPointerDown}
        onPointerUp={isMobile ? undefined : onPointerUp}
        onPointerLeave={isMobile ? undefined : onPointerUp}
      >
        {/* Stack of cards */}
        <div className="relative w-full h-full flex items-center justify-center">
          {SLIDES.map((slide, idx) => {
            let diff = idx - current;
            if (diff > total / 2) diff -= total;
            if (diff < -total / 2) diff += total;

            // Compute layout styles for card stack:
            let translateX = 0;
            let scale = 1;
            let opacity = 0;
            let zIndex = 0;
            let pointerEvents: "auto" | "none" = "none";

            if (diff === 0) {
              translateX = 0;
              scale = 1;
              opacity = 1;
              zIndex = 20;
              pointerEvents = "auto";
            } else if (diff === -1) {
              translateX = -shift;
              scale = isMobile ? 1 : 0.95;
              opacity = isMobile ? 0 : 0.38;
              zIndex = 10;
              pointerEvents = "none";
            } else if (diff === 1) {
              translateX = shift;
              scale = isMobile ? 1 : 0.95;
              opacity = isMobile ? 0 : 0.38;
              zIndex = 10;
              pointerEvents = "none";
            } else {
              translateX = diff < 0 ? -shift * 2 : shift * 2;
              scale = isMobile ? 1 : 0.9;
              opacity = 0;
              zIndex = 1;
              pointerEvents = "none";
            }

            return (
              <div
                key={slide.id}
                className="absolute transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  width: `${cardWidth}px`,
                  height: `${cardHeight}px`,
                  opacity: opacity,
                  zIndex: zIndex,
                  pointerEvents: pointerEvents,
                  transform: `translateX(-50%) translateX(${translateX}px) scale(${scale})`,
                  left: "50%",
                }}
              >
                {/* Figma Card Layout */}
                <div
                  className="w-full h-full relative overflow-hidden"
                  style={{
                    borderRadius: "18px",
                    background: "#01141B",
                    border: "1px solid rgba(233, 244, 249, 0.06)",
                    boxShadow: "0px 20px 40px rgba(0, 0, 0, 0.5)",
                  }}
                >
                  {isMobile ? (
                    // Responsive Mobile Layout
                    <div className="w-full h-full flex flex-col items-stretch p-4 gap-3">
                      {/* Left: image block */}
                      <div
                        className="w-full h-[140px] bg-[#07193C] rounded-[11px] flex items-center justify-center relative overflow-hidden"
                      >
                        <div className="relative w-[140px] h-[118px]">
                          <Image
                            src={slide.imageSrc}
                            alt="Case study illustration"
                            fill
                            sizes="180px"
                            className="object-contain"
                            priority={idx === current}
                          />
                        </div>
                      </div>

                      {/* Right: content block */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex flex-col gap-2">
                          <span className="font-mono text-[11px] font-normal uppercase text-[#2490BB] opacity-80">
                            {slide.tag}
                          </span>
                          <h3 className="font-sans font-normal text-[22px] leading-[120%] text-[#E9F4F9] tracking-[-1%]">
                            {slide.title}
                          </h3>
                          <div className="flex items-center mt-1">
                            <img
                              src={slide.logoSrc}
                              alt="Company logo"
                              width={slide.logoWidth * 0.8}
                              height={slide.logoHeight * 0.8}
                              style={{ opacity: 0.65, objectFit: "contain" }}
                            />
                          </div>
                        </div>

                        <a
                          href="#contact"
                          className="font-mono text-[12px] font-normal uppercase inline-flex items-center justify-center w-full transition-colors duration-200 hover:bg-[#E9F4F9]/5"
                          style={{
                            height: "36px",
                            borderRadius: "10px",
                            border: "1px solid rgba(233, 244, 249, 0.5)",
                            lineHeight: "130%",
                            color: "rgba(233, 244, 249, 0.5)",
                          }}
                        >
                          READ MORE
                        </a>
                      </div>
                    </div>
                  ) : (
                    // Pixel-Exact Desktop Layout (also scaled down for tablet)
                    <>
                      {/* Left Block (Frame 54) */}
                      <div
                        className="absolute flex items-center justify-center overflow-hidden"
                        style={{
                          width: `${leftBlockWidth}px`,
                          height: `${leftBlockHeight}px`,
                          top: `${leftBlockTop}px`,
                          left: `${leftBlockLeft}px`,
                          borderRadius: `${leftBlockRadius}px`,
                          background: "#07193C",
                        }}
                      >
                        <div
                          className="relative"
                          style={{
                            width: `${257.2 * (leftBlockWidth / 421.51)}px`,
                            height: `${218.18 * (leftBlockHeight / 381.5)}px`,
                          }}
                        >
                          <Image
                            src={slide.imageSrc}
                            alt="Case study illustration"
                            fill
                            sizes="257px"
                            className="object-contain"
                            priority={idx === current}
                          />
                        </div>
                      </div>

                      {/* Right Content Block (Frame 112) */}
                      <div
                        className="absolute flex flex-col justify-between"
                        style={{
                          width: `${rightBlockWidth}px`,
                          height: `${rightBlockHeight}px`,
                          top: `${rightBlockTop}px`,
                          left: `${rightBlockLeft}px`,
                        }}
                      >
                        {/* Tag + Title (Vertical Flow with spacing) */}
                        <div className="flex flex-col gap-[12px]">
                          <span
                            className="font-mono text-[12px] font-normal uppercase"
                            style={{
                              lineHeight: "130%",
                              color: "#2490BB",
                              opacity: 0.8,
                            }}
                          >
                            {slide.tag}
                          </span>

                          <h3
                            className="font-sans font-normal text-[#E9F4F9]"
                            style={{
                              fontSize: `${40 * (rightBlockWidth / 480)}px`,
                              lineHeight: "120%",
                              letterSpacing: "-1%",
                            }}
                          >
                            {slide.title}
                          </h3>
                        </div>

                        {/* Company Logo Row (separated by gap: 46px structure) */}
                        <div className="flex items-center">
                          <img
                            src={slide.logoSrc}
                            alt="Company logo"
                            width={slide.logoWidth * (rightBlockWidth / 480)}
                            height={slide.logoHeight * (rightBlockWidth / 480)}
                            style={{ opacity: 0.65, objectFit: "contain" }}
                          />
                        </div>

                        {/* READ MORE Button */}
                        <a
                          href="#contact"
                          className="font-mono text-[12px] font-medium uppercase inline-flex items-center justify-center w-full transition-colors duration-200 hover:bg-[#E9F4F9]/5"
                          style={{
                            height: `${36 * (rightBlockHeight / 327.01)}px`,
                            borderRadius: "10px",
                            border: "1px solid rgba(233, 244, 249, 0.5)",
                            lineHeight: "130%",
                            color: "rgba(233, 244, 249, 0.5)",
                          }}
                        >
                          READ MORE
                        </a>
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation Controls Wrapper */}
      <div
        className="mx-auto w-full relative flex items-center justify-center mt-[40px] lg:mt-[48px] px-4 lg:px-0"
        style={{ maxWidth: isMobile ? "100%" : `${cardWidth}px` }}
      >
        {/* Left Arrow */}
        <ArrowButton direction="left" onClick={prev} />

        {/* Dot Indicators */}
        <div style={{ margin: "0 16px" }}>
          <DotIndicator total={total} current={current} onChange={goto} />
        </div>

        {/* Right Arrow */}
        <ArrowButton direction="right" onClick={next} />

        {/* VIEW ALL Link (aligned with the right side of the active card) */}
        <a
          href="#contact"
          className="hidden sm:inline-flex absolute right-4 lg:right-0 items-center gap-[8px] font-mono text-[13px] font-normal uppercase text-[#00B4FD] hover:text-[#00CFFD] transition-colors duration-200 group"
        >
          <span className="underline decoration-1 underline-offset-[3px]">VIEW ALL</span>
          <span className="transition-transform duration-200 group-hover:translate-x-1 text-[15px]">→</span>
        </a>
      </div>

      {/* Mobile-only View All Link */}
      <div className="sm:hidden w-full flex justify-center mt-6 px-4">
        <a
          href="#contact"
          className="inline-flex items-center gap-[8px] font-mono text-[13px] font-normal uppercase text-[#00B4FD] hover:text-[#00CFFD] transition-colors duration-200 group"
        >
          <span className="underline decoration-1 underline-offset-[3px]">VIEW ALL</span>
          <span className="transition-transform duration-200 group-hover:translate-x-1 text-[15px]">→</span>
        </a>
      </div>
    </section>
  );
}
