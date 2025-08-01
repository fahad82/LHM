import React from "react";
import { lora } from "@/app/fonts";

const AboutSection = () => {
  // const stats = [
  //   { number: "50+", label: "Global Clients" },
  //   { number: "15+", label: "Years Experience" },
  //   { number: "200%", label: "Average Growth" },
  //   { number: "25+", label: "Markets Served" },
  // ];

  return (
    <section className="py-20 px-4 sm:px-6 md:px-10 lg:px-32 bg-gradient-to-br from-[#D6D6D7]/30 to-white">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-5 items-center lg:items-start">
          {/* Left Side - Creative Text */}
          <div className="w-full lg:w-[40%] lg:h-[88vh] relative">
            <div className="bg-gradient-to-r from-[#889D98] to-[#CED9D1] p-8 sm:p-10 lg:p-14 shadow-xl flex justify-center items-center h-full">
              <div className="text-center lg:text-left max-w-xs">
                <h2 className={`${lora.className} text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight leading-tight `}>
                  <span className="block text-gray-600 text-2xl lg:text-3xl font-light mb-2 tracking-wider">
                    STRATEGIC
                  </span>
                  <span className={`${lora.className}block`}>ADVISORY</span>
                </h2>
              </div>
              <div className="absolute top-8 right-8 w-20 h-20 border-2 bg-[#212729] border-gray-400 rounded-full opacity-60"></div>
              <div className="absolute bottom-8 left-8 w-12 h-12 bg-[#24373D] rounded-full opacity-80"></div>
            </div>

          </div>

          {/* Right Side - Content */}
          <div className="w-full lg:w-[60%] space-y-6">
            {/* Image Block */}
            <div
              className="opacity-80 bg-gradient-to-br from-white to-[#D6D6D7]/20 p-6 sm:p-8 shadow-lg min-h-[250px] sm:min-h-[300px] flex items-center justify-center group hover:shadow-xl transition-all duration-500 border-l-4 border-[#626362]"
              style={{
                backgroundImage: `url('/assets/images/about1.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            ></div>

            {/* Content Section */}
            <div className="bg-[#ced9d18f] border-l-4 border-[#848684] p-6 sm:p-8 shadow-lg">
              <div className="space-y-4 sm:space-y-6">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 font-lovelace">ELEVATE YOUR BUSINESS</h3>
                <p className="text-gray-700 leading-relaxed">
                  We provide strategic counsel and transformative solutions that drive exceptional growth. Our
                  expertise spans global market entry, brand transformation, and executive advisory services.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Partner with us to navigate complex challenges and unlock unprecedented opportunities in today&#39;
                  dynamic business landscape.
                </p>

              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 border-t border-b border-gray-300 py-8">
          {[
            { number: "50+", label: "Global Clients" },
            { number: "15+", label: "Years Experience" },
            { number: "200%", label: "Average Growth" },
            { number: "25+", label: "Markets Served" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-4 sm:p-6 bg-white/60 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-t-4 border-b-4 border-gray-300 hover:border-[#384B4F]"
            >
              <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

  );
};

export default AboutSection;