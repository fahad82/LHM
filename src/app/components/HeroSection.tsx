"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import Navbar from "./navbar";
import { lora } from "@/app/fonts";

interface HeroSectionProps {
  scrollToSection: (sectionId: string) => void;
  activeSection: string;
}

export default function HeroSection({ scrollToSection, activeSection }: HeroSectionProps) {
  return (
   <section
  id="hero"
  className="relative min-h-screen pt-24 pb-0 px-4 lg:px-6 overflow-hidden bg-[#CFDAD2] lg:bg-[url('/assets/images/hero.jpg')] md:flex md:justify-center"
  style={{
    backgroundSize: 'auto 80%',
    backgroundPosition: 'right bottom',
    backgroundRepeat: 'no-repeat',
  }}
>

      {/* Navbar */}
      <Navbar scrollToSection={scrollToSection} activeSection={activeSection} />

      {/* Hero Content Container */}
      <div className="container relative z-10">
        {/* Show for lg and above */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-12 items-center justify-center min-h-[80vh] w-full">
          {/* Left content */}
          <HeroContent scrollToSection={scrollToSection} />
        </div>

        {/* Show only on sm/md screens */}
        <div className="flex flex-col lg:hidden items-center justify-center gap-6 min-h-[80vh] text-center">

           {/* Hero Content */}
          <HeroContent scrollToSection={scrollToSection} />

          {/* Hero Image */}
          <div className="w-[90%] max-w-[400px] mx-auto">
            <Image
              src="/assets/images/hero.jpg"
              alt="Hero Illustration"
              width={600}
              height={600}
              className="object-cover w-full h-auto rounded-xl shadow-md transition-transform hover:scale-105"
              priority
            />
          </div>

         
        </div>
      </div>
    </section>
  );
}

// Component: HeroContent
function HeroContent({ scrollToSection }: { scrollToSection: (sectionId: string) => void }) {
  return (
   <div className="space-y-2 animate-fade-in flex flex-col justify-center items-center text-center lg:items-start lg:text-left">

      <div className="text-left">
        <h1 className={`${lora.className} text-stroke capitalize-text text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-tight`}>
          NAVIGATING
        </h1>
        <h1 className={`${lora.className} text-stroke capitalize-text text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-tight`}>
          WHAT&#39;S NEXT
        </h1>
      </div>

      <p className="text-base md:text-sm text-gray-600 leading-relaxed max-w-3xl">
        Strategic counsel for C-suite leaders at the intersection of ambition and complexity. Drawing on global
        experience building and transforming iconic brands from Disney to H&M, Lotus to Phoenix Group, across Asia,
        Europe, and the Middle East.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <Button
          onClick={() => scrollToSection("contact")}
          size="lg"
          className={`${lora.className} bg-[#373737] hover:bg-[#535151] text-white px-6 py-4 text-sm rounded-md tracking-wider font-mono`}
        >
          Request Consultation
        </Button>
        <Button
          onClick={() => scrollToSection("areas-of-advisory")}
          variant="outline"
          size="lg"
          className={`${lora.className} border-[#6060609f] text-[#606060] hover:bg-[#373737] hover:text-white px-6 py-4 text-sm rounded-md`}
        >
          Explore Services
        </Button>
      </div>

      <div className="pt-8 text-sm text-gray-500">
        <p>Need immediate assistance?</p>
        <p className="font-medium text-[#606060]">📞 +971 56 810 8705</p>
      </div>
    </div>
  );
}
