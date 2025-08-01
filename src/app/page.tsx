"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail } from "lucide-react"
import Image from "next/image"
import { lora } from "./fonts"
// import Navbar from "./components/navbar"
import HeroSection from "./components/HeroSection"
import AboutSection from "./components/About"
import ServiceCard from "./components/ServiceCard"
import Logos from "./components/Logos"
import Leadership from "./components/Leadership"
// import { Lora } from "next/font/google"


export default function LMHConsultancy() {
  const [activeSection, setActiveSection] = useState("hero")

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "about", "areas-of-advisory", "experience", "leadership", "partnership", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <HeroSection
        scrollToSection={scrollToSection}
        activeSection={activeSection}
      />


      {/* about section */}
      <div id="about">
        <AboutSection />
      </div>
      {/* cards sections */}

      <div id="areas-of-advisory">
      <ServiceCard/>
      </div>
      {/* logos section */}
      <div id="experience">
        <Logos />
      </div>


      {/* Leadership Paradox Section */}
      <div id="leadership">
      <Leadership />
      </div>

      {/* Partnership Section */}

      <section
        id="partnership"
        className="relative bg-gradient-to-r from-[#7c928bc5] to-[#f3f5f250] py-10 pb-48 px-4 md:px-6 overflow-hidden"
      >
        <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-12 relative z-10">


          {/* Left Image */}
          <div className="w-full max-w-[500px] h-auto px-4 flex justify-center items-center">
            <Image
              src="/assets/images/partners.png"
              alt="LMH Consultancy"
              width={500}
              height={500}
              className="w-full h-auto max-h-[400px] sm:max-h-[500px] object-contain rounded-full"
            />
          </div>

          {/* Right Content */}
          <div className="text-white space-y-6 text-left md:text-center lg:text-left max-w-xl w-full px-4">
            <h2 className={`${lora.className} text-3xl sm:text-4xl font-extrabold text-[#101828]`}>
              A Partner in Ambition. A Framework for Growth.
            </h2>
            <p className="text-sm text-[#464747]">
              My approach was forged at The Walt Disney Company and refined across the world&#39;s most competitive markets. It&#39;s a blend of rigorous, data-driven strategy and the nuanced art of corporate diplomacy. I don&#39;t deliver presentations; I deliver frameworks for decision-making. We work together to cut through the noise, build consensus, and execute with precision. My role is to provide the strategic clarity and experienced counsel that empowers you to lead with confidence and build a lasting legacy.
            </p>
            <button className="bg-[#1E2939] text-white text-[14px] px-6 py-2 rounded-lg shadow-lg hover:scale-95 transition-transform duration-400">
              LET’S CHAT
            </button>
          </div>
        </div>

        {/* Decorative SVG Wave */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
          <svg
            className="relative block w-full h-40"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            viewBox="0 0 1200 120"
          >
            <path
              d="M321.39,56.39C181.07,80.26,96.8,68.13,0,42.57V120H1200V0C1071.5,54.28,951.06,93.22,821.67,85.39,672.69,76.59,515.27,23.55,321.39,56.39Z"
              className="fill-[#F3F3F4]"
            ></path>
          </svg>
        </div>
      </section>


      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-4 lg:px-6"
        style={{
          background: `linear-gradient(to bottom, rgba(96, 96, 96, 0.05) 0%, rgba(255, 255, 255, 0.9) 100%)`,
        }}
      >
        <div className="container mx-auto">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 animate-fade-in px-4">
            {/* Left Section (Text Content) */}
            <div className="w-full md:w-1/2 text-center md:text-left space-y-6">
              <h2 className={`${lora.className} text-4xl md:text-5xl font-bold text-gray-800 font-lovelace`}>
                Let&#39;s Begin the Conversation.
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed text-[15px] mr-[50px]">
                The most critical business decisions require clarity and absolute confidentiality. I am available for a
                limited number of advisory engagements. If you are a leader navigating a period of significant change or
                opportunity, I invite you to connect.
              </p>
            </div>

            {/* Right Section (Consultation Card) */}
            <div className="w-full md:w-1/2">


              <Card className="w-full border-[#606060]/20 shadow-md hover:shadow-lg transition-shadow duration-300 bg-gradient-to-r from-[#7c928bc5] to-[#717c6c54]">
                <CardContent className="p-8 " >
                  <h3 className={`${lora.className} text-2xl font-bold text-gray-800 mb-4 font-lovelace`}>
                    Request a Private Consultation
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Reach out to discuss your strategic challenges confidentially.
                  </p>

                  <div className="space-y-4">
                    {/* Contact Info */}
                    <div className="flex flex-col gap-4 text-gray-700">
                      <div className="flex items-center gap-3 group hover:text-[#606060] transition-all duration-300">
                        <Mail className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                        <span className="text-sm">lucienh@gmail.com</span>
                      </div>
                      <div className="flex items-center gap-3 group hover:text-[#606060] transition-all duration-300">
                        <Phone className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                        <span className="text-sm">+971 56 810 8705</span>
                      </div>
                    </div>

                    {/* Button */}
                    <Button
                      size="lg"
                      className={`${lora.className} w-full bg-[#424141] hover:bg-[#4e4d4d] text-white py-4 text-lg rounded-md text-[15px]`}
                    >
                      Schedule Confidential Discussion
                    </Button>
                  </div>
                </CardContent>
              </Card>

            </div>
          </div>

        </div>
      </section>

      {/* Footer */}


      <footer className="bg-white rounded-lg shadow-sm bg-gradient-to-r from-[#7c928bc5] to-[#99AAA5]">
        <div className="w-full max-w-screen-xl mx-auto p-4 md:py-2">
          {/* <div className="sm:flex sm:items-center sm:justify-between y-0">
            <a href="https://flowbite.com/" className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse">
                 <Image src="/assets/images/Logo1.png" alt="LMH Consultancy" width={140} height={140} className="rounded" />
           
            </a>
            <ul className={`${lora.className} text-sm font-medium transition-colors hover:text-[#606060] text-[#606060]
                    flex` }>
                <li>
                    <a href="#" className="hover:underline me-4 md:me-6">About</a>
                </li>
                <li>
                    <a href="#" className="hover:underline me-4 md:me-6">Privacy Policy</a>
                </li>
                <li>
                    <a href="#" className="hover:underline me-4 md:me-6">Licensing</a>
                </li>
                <li>
                    <a href="#" className="hover:underline">Contact</a>
                </li>
            </ul>
        </div> */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <a href="#" className="flex items-center ">
              <Image
                src="/assets/images/footer-Logo.png"
                alt="LMH Consultancy"
                width={100}
                height={100}
                className="rounded"
              />
            </a>
            <div className={`${lora.className} hidden md:flex items-center space-x-8`}>
              {[
                { id: "areas-of-advisory", label: "Areas of Advisory" },
                { id: "experience", label: "Experience" },
                { id: "about", label: "About" },
                { id: "leadership", label: "Leadership" },
                { id: "partnership", label: "Partnership" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`${lora.className} text-sm font-medium transition-colors hover:text-[#606060] ${activeSection === item.id ? "text-[#606060]" : "text-gray-600"
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-2" />
          <span className="block text-sm text-gray-600 sm:text-center dark:text-gray-400">© 2025 <a href="#">LMH </a>. All Rights Reserved.</span>
        </div>
      </footer>


    </div>
  )
}
