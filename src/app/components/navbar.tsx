import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import  {lora}  from "@/app/fonts";

interface NavbarProps {
  scrollToSection: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ scrollToSection, activeSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    
    { id: "hero", label: "Hero" },
    { id: "about", label: "About" },
    { id: "areas-of-advisory", label: "Areas of Advisory" },
    { id: "experience", label: "Experience" },
    { id: "leadership", label: "Leadership" },
    { id: "partnership", label: "Partnership" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 w-full bg-transparent backdrop-blur-sm z-50 transition-all duration-300">
      <div className="container mx-auto px-4 lg:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2 mt-2">
          <Image
            src="/assets/images/Logo1.png"
            alt="LMH Consultancy"
            width={140}
            height={140}
            className="rounded"
          />
        </div>

        {/* Desktop Nav - only show on large (lg) and above */}
        <div className={`${lora.className} hidden lg:flex items-center space-x-8`}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-sm font-medium transition-colors hover:text-[#606060] ${
                activeSection === item.id ? "text-[#606060]" : "text-gray-600"
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => scrollToSection("contact")}
            className="bg-[#373737] hover:bg-[#535151] text-white px-6 py-3 text-sm rounded-md tracking-wider font-mono"
          >
            Request Consultation
          </button>
        </div>

        {/* Hamburger Icon - show for md and below (mobile + tablet) */}
        <div className="lg:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-gray-800">
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white shadow-md py-4 px-6 space-y-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                scrollToSection(item.id);
                setMenuOpen(false);
              }}
              className="block w-full text-left text-gray-700 hover:text-[#606060] font-medium"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              scrollToSection("contact");
              setMenuOpen(false);
            }}
            className="w-full bg-[#373737] hover:bg-[#535151] text-white py-3 text-sm rounded-md tracking-wider font-mono"
          >
            Request Consultation
          </button>
        </div>
      )}
    </nav>
  );
}
