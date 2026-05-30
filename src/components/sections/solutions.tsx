import Image from "next/image";
import { BrandButton } from "@/components/ui/brand-button";
import { BrandLink } from "@/components/ui/brand-link";

export function Solutions() {
  const solutions = [
    {
      id: "cb7",
      title: "Core Banking CB7",
      description:
        "CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance.",
      icon: "/second_section/Frame 26.svg",
      iconWidth: 47,
      iconHeight: 49,
    },
    {
      id: "n7",
      title: "Digital Banking N7",
      description:
        "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients",
      icon: "/second_section/Vector.svg",
      iconWidth: 38,
      iconHeight: 38,
    },
    {
      id: "open",
      title: "Open Banking",
      description:
        "Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.",
      icon: "/second_section/Vector (1).svg",
      iconWidth: 39,
      iconHeight: 39,
    },
    {
      id: "loan-origination",
      title: "Loan Origination System",
      description:
        "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients",
      icon: "/second_section/Group.svg",
      iconWidth: 39,
      iconHeight: 39,
      badge: "NBFC",
    },
    {
      id: "loan-management",
      title: "Loan Management System",
      description:
        "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients",
      icon: "/second_section/Vector (2).svg",
      iconWidth: 39,
      iconHeight: 39,
      badge: "NBFC",
    },
  ];

  return (
    <section 
      id="solutions" 
      className="py-[100px] sm:py-[120px] bg-[#000D12] overflow-hidden"
    >
      {/* Container - EXACT Figma margins of 80px left and 80px right on desktop */}
      <div className="w-full max-w-[1540px] mx-auto px-6 sm:px-12 lg:px-[80px]">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-0">
          
          {/* Left Column - Heading & CTAs */}
          <div className="w-full max-w-[433px] lg:w-[433px] flex-shrink-0 flex flex-col items-start text-left">
            <h2 className="font-heading text-[37px] font-normal leading-[120%] tracking-[-1%] text-[#E9F4F9] max-w-[433px]">
              All of our solutions are tailor-made to your needs
            </h2>
            <BrandButton href="#contact" variant="outline" className="mt-8">
              Request Demo
            </BrandButton>
          </div>

          {/* Right Column - Grid of 5 solutions */}
          <div className="w-full lg:w-[608px] flex-shrink-0 relative">
            {/* Subtle linear gradient glow behind the right column - EXACT Figma properties */}
            <div 
              className="absolute w-[556.77px] h-[556.77px] rounded-full opacity-10 blur-[200px] pointer-events-none z-0"
              style={{
                left: "216.64px",
                top: "200px",
                background: "linear-gradient(135deg, #00B4FD, #003ACE)"
              }}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[76px] gap-y-[56px] relative z-10">
              {solutions.map((sol) => (
                <div key={sol.id} className="flex flex-col items-start text-left group">
                  {/* Icon Container */}
                  <div className="h-[49px] flex items-center justify-start mb-6">
                    <Image
                      src={sol.icon}
                      alt={sol.title}
                      width={sol.iconWidth}
                      height={sol.iconHeight}
                      className="object-contain"
                    />
                  </div>

                  {/* Header containing Title & Optional NBFC Badge */}
                  <div className="flex justify-between items-baseline w-full mb-4">
                    <h3 className="font-heading text-[22px] font-normal leading-[120%] text-[#E9F4F9] max-w-none sm:max-w-[263.72px]">
                      {sol.title}
                    </h3>
                    {sol.badge && (
                      <span className="font-heading text-[12px] font-normal text-[#E9F4F9]/40 tracking-wider">
                        {sol.badge}
                      </span>
                    )}
                  </div>

                  {/* Description Paragraph */}
                  <p className="font-heading text-[16px] font-normal leading-[130%] text-[#E9F4F9]/60 max-w-none sm:max-w-[268.51px] mb-6">
                    {sol.description}
                  </p>

                  {/* Action Link */}
                  <BrandLink href="#contact" />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
