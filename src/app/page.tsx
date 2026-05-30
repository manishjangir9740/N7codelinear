import { Header } from "@/components/common/header";
import { Hero } from "@/components/sections/hero";
import { Solutions } from "@/components/sections/solutions";
import { CB7Section } from "@/components/sections/cb7-section";
import { N7Section } from "@/components/sections/n7-section";
import { CtaCardSection } from "@/components/sections/cta-card-section";
import { ContinuesScroll } from "@/components/sections/continues-scroll";
import { DigitalBankingSection } from "@/components/sections/digital-banking";
import { UpToSpeedSection } from "@/components/sections/up-to-speed";
import { CaseStudiesSection } from "@/components/sections/case-studies";
import { Footer } from "@/components/common/footer";

export default function Home() {
  return (
    <>
      <Header />

      <main id="main-content" className="flex-1 flex flex-col justify-start">
        {/* Hero Banner Section */}
        <Hero />
        {/* Solutions Section */}
        <Solutions />
        {/* CB7 Core Banking Section */}
        <CB7Section />
        {/* N7 Core Banking Section */}
        <N7Section />
        {/* Infinite Continuous Scroll Banner - Positioned at the bottom area as a section divider */}
        <ContinuesScroll />
        {/* Digital Banking Out-of-the-Box Section - Positioned at the very end of the page flow */}
        <DigitalBankingSection />
        {/* Up to Speed Fintech Insights Section */}
        <UpToSpeedSection />
        {/* Our Case Studies Slider Section */}
        <CaseStudiesSection />
        {/* CTA Card Section */}
        <CtaCardSection />
      </main>

      <Footer />
    </>
  );
}
