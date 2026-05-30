"use client";

import Image from "next/image";

export function ContinuesScroll() {
  // A single segment of the scrolling marquee to repeat for seamless looping
  const tickerItems = (
    <div className="flex items-center gap-[14px] md:gap-[24px] shrink-0 px-2 select-none">
      {/* 1. Vector Star */}
      <Image
        src="/continues_scroll/Vector.png"
        alt="Star spacer"
        width={48}
        height={48}
        className="w-[32px] h-[32px] md:w-[48px] md:h-[48px] object-contain shrink-0"
      />
      
      {/* 2. N7 Icon */}
      <Image
        src="/continues_scroll/N7.png"
        alt="N7 Digital Banking"
        width={56}
        height={33}
        className="w-[38px] h-[22px] md:w-[56px] md:h-[33px] object-contain shrink-0"
      />
      
      {/* 3. Vector Star */}
      <Image
        src="/continues_scroll/Vector.png"
        alt="Star spacer"
        width={48}
        height={48}
        className="w-[32px] h-[32px] md:w-[48px] md:h-[48px] object-contain shrink-0"
      />
      
      {/* 4. Say text */}
      <span className="font-heading text-[32px] md:text-[47px] font-semibold leading-[120%] tracking-[0%] text-[#000D12] uppercase shrink-0">
        Say
      </span>
      
      {/* 5. Waving Hand GIF - Upright to match Figma ("sida") */}
      <Image
        src="/continues_scroll/hand.gif"
        alt="Waving Hand"
        width={93}
        height={66}
        className="w-[64px] h-[45px] md:w-[93px] md:h-[66px] object-contain shrink-0"
        unoptimized
      />
      
      {/* 6. Message */}
      <span className="font-heading text-[32px] md:text-[47px] font-semibold leading-[120%] tracking-[0%] text-[#000D12] shrink-0">
        to the new way of banking
      </span>
      
      {/* 7. Vector Star */}
      <Image
        src="/continues_scroll/Vector.png"
        alt="Star spacer"
        width={48}
        height={48}
        className="w-[32px] h-[32px] md:w-[48px] md:h-[48px] object-contain shrink-0"
      />
      
      {/* 8. CB7 Icon */}
      <Image
        src="/continues_scroll/CB7.png"
        alt="CB7 Core Banking"
        width={90}
        height={34}
        className="w-[64px] h-[24px] md:w-[90px] md:h-[34px] object-contain shrink-0"
      />
      
      {/* 9. Vector Star */}
      <Image
        src="/continues_scroll/Vector.png"
        alt="Star spacer"
        width={48}
        height={48}
        className="w-[32px] h-[32px] md:w-[48px] md:h-[48px] object-contain shrink-0"
      />
      
      {/* 10. Say text */}
      <span className="font-heading text-[32px] md:text-[47px] font-semibold leading-[120%] tracking-[0%] text-[#000D12] uppercase shrink-0">
        Say
      </span>
      
      {/* 11. Waving Hand GIF - Upright to match Figma ("sida") */}
      <Image
        src="/continues_scroll/hand.gif"
        alt="Waving Hand"
        width={93}
        height={66}
        className="w-[64px] h-[45px] md:w-[93px] md:h-[66px] object-contain shrink-0"
        unoptimized
      />
      
      {/* 12. Message */}
      <span className="font-heading text-[32px] md:text-[47px] font-semibold leading-[120%] tracking-[0%] text-[#000D12] shrink-0">
        to the new way of banking
      </span>
    </div>
  );

  return (
    <section 
      id="continues-scroll" 
      className="w-full h-[80px] md:h-[110px] bg-[#ffffff] overflow-hidden flex items-center relative z-20 border-y border-[#000D12]/5"
    >
      {/* Infinite scrolling ticker track */}
      <div className="w-full flex overflow-hidden whitespace-nowrap">
        {/* We repeat the ticker item group multiple times side-by-side to guarantee seamless flow regardless of viewport size */}
        {/* Removed flex items-center to let the inline-flex .animate-marquee class size dynamically by content */}
        <div className="animate-marquee">
          {tickerItems}
          {tickerItems}
          {tickerItems}
          {tickerItems}
        </div>
      </div>
    </section>
  );
}
