import Image from "next/image";
import { BrandButton } from "@/components/ui/brand-button";

export function Hero() {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center justify-center bg-[#000D12] pt-28 pb-16">
      {/* Container - EXACT Figma margins of 80px left and 172.24px right on desktop */}
      <div className="w-full max-w-[1540px] mx-auto px-6 sm:px-12 lg:pl-[80px] lg:pr-[172.24px]">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-0">

          {/* Left Column (Content & CTAs) */}
          <div className="w-full max-w-[608px] lg:w-[608px] space-y-8 flex flex-col justify-center text-left flex-shrink-0">
            <div className="space-y-6">
              <h1 className="font-heading text-4xl sm:text-[67px] font-medium leading-[120%] tracking-[-1.5px] text-[#E9F4F9] max-w-[608px]">
                The new foundation of modern banking
              </h1>

              <p className="font-heading text-sm sm:text-[16px] leading-[130%] text-[#E9F4F9]/80 max-w-[356.17px]">
                We drive innovation and growth, provide seamless customer experience and operational excellence
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-row items-center gap-3 sm:gap-4 pt-2 w-full flex-nowrap">
              <BrandButton href="#contact" variant="primary">
                Request Demo
              </BrandButton>
              <BrandButton href="#architecture" variant="outline">
                Contact Us
              </BrandButton>
            </div>

            {/* Trusted By Grid - Using exact SVG logos from public/home */}
            <div className="space-y-4 pt-8">
              <p className="font-heading text-sm sm:text-[16px] font-medium leading-[130%] text-[#E9F4F9]/70">
                Trusted By:
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 select-none">
                <Image
                  src="/home/logo.svg"
                  alt="SHELLS"
                  width={68}
                  height={18}
                  className="opacity-70 hover:opacity-100 transition-opacity object-contain"
                />
                <Image
                  src="/home/logo (2).svg"
                  alt="SmartFinder"
                  width={85}
                  height={18}
                  className="opacity-70 hover:opacity-100 transition-opacity object-contain"
                />
                <Image
                  src="/home/logo (3).svg"
                  alt="Zoomerr"
                  width={72}
                  height={18}
                  className="opacity-70 hover:opacity-100 transition-opacity object-contain"
                />
                <Image
                  src="/home/logo (4).svg"
                  alt="ArtVenue"
                  width={76}
                  height={18}
                  className="opacity-70 hover:opacity-100 transition-opacity object-contain"
                />
                <Image
                  src="/home/logo (5).svg"
                  alt="kontrastr"
                  width={74}
                  height={18}
                  className="opacity-70 hover:opacity-100 transition-opacity object-contain"
                />
                <Image
                  src="/home/logo (6).svg"
                  alt="WAVESMARATHON"
                  width={112}
                  height={18}
                  className="opacity-70 hover:opacity-100 transition-opacity object-contain"
                />
              </div>
            </div>
          </div>

          {/* Right Column (Visual Image + Floating overlay cards) */}
          <div className="flex justify-center items-center relative flex-shrink-0 mt-12 lg:mt-0 w-full lg:w-auto h-[320px] min-[380px]:h-[350px] sm:h-[380px] lg:h-auto overflow-visible">

            {/* Wrap the main visual container in a scaling wrapper on small mobile */}
            <div className="scale-[0.88] min-[380px]:scale-[0.92] sm:scale-100 origin-center transition-transform duration-300">

              {/* Main Visual Container - EXACT Figma size and local stacking context */}
              <div className="relative w-[362.64px] h-[300.71px] flex-shrink-0 z-10">

                {/* Vibrant linear gradient glow behind visual - EXACT Figma properties and offset */}
                <div
                  className="absolute w-[398.87px] h-[398.87px] rounded-full opacity-80 blur-[100px] z-0 pointer-events-none"
                  style={{
                    left: "-18.12px",
                    top: "-49px",
                    background: "linear-gradient(135deg, #00B4FD, #003ACE)"
                  }}
                />

                {/* Main Photo of woman looking at her phone - EXACT Figma radius 31px */}
                <div className="relative w-full h-full rounded-[31px] overflow-hidden border border-white/10 shadow-2xl z-10">
                  <Image
                    src="/home/home.jpg"
                    alt="Modern banking mobile interface visual representation"
                    fill
                    sizes="362px"
                    className="object-cover"
                    priority
                  />
                  {/* Fade to black gradient overlay at the bottom of the image to blend it with background */}
                  <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#000D12] via-[#000D12]/60 to-transparent pointer-events-none" />
                </div>

                {/* FLOATING CARD 1: Recent Activity - Using exact Figma Frame 115 image */}
                <div
                  className="absolute lg:-left-[110px] sm:-left-[60px] -left-[24px] bottom-[30px] z-20 w-[180px] sm:w-[240px] select-none"
                  style={{
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    borderRadius: "12px",
                    border: "1px solid rgba(255, 255, 255, 0.4)",
                    boxShadow: "0px 0px 27.57px 8.92px rgba(0, 0, 0, 0.25)",
                    overflow: "hidden"
                  }}
                >
                  <Image
                    src="/home/Home (1).svg"
                    alt="Recent activity"
                    width={240}
                    height={120}
                    className="w-full h-auto object-contain"
                    priority
                  />
                </div>

                {/* FLOATING CARD 2: Balance Summary card - Using exact Figma Frame 116 image */}
                <div
                  className="absolute lg:-right-[120px] sm:-right-[60px] -right-[50px] top-[20px] z-20 w-[190px] sm:w-[250px] select-none"
                >
                  <Image
                    src="/home/Home.svg"
                    alt="Balance summary"
                    width={308}
                    height={177}
                    className="w-full h-auto object-contain"
                    priority
                  />
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
