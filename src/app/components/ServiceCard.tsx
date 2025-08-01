import React from 'react'
import { lora } from '../fonts'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Globe, Shield, TrendingUp } from 'lucide-react'

export default function ServiceCard() {
  return (
    <section
  id="areas-of-advisory"
  className="py-20 px-4 sm:px-6 lg:px-8 bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage: `url('/assets/images/ban-01.jpg')`,
    backgroundColor: 'rgba(255,255,255,0.95)',
  }}
>
  <div className="container mx-auto max-w-7xl">
    <div className="text-center mb-16 animate-fade-in flex flex-col justify-center">
      <h2 className={`${lora.className} text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 md:mb-6`}>
        Areas of Advisory
      </h2>
      <p className="w-full max-w-3xl text-base sm:text-lg text-gray-600 leading-relaxed mx-auto">
        Strategic guidance for global market expansion, brand transformation, and executive decision-making — tailored for complex, high-growth environments.
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center">
       {[
                {
                  number: "01",
                  icon: Globe,
                  title: "Global Market Entry & Scale",
                  description:
                    "Developing and executing bespoke strategies for brands entering or scaling within the complex markets of the Middle East, Asia, and Europe. We turn ambition into a clear, actionable playbook for global growth.",
                  buttonText: "EXPLORE MORE",
                },
                {
                  number: "02",
                  icon: TrendingUp,
                  title: "Brand Transformation & High-Stakes Growth",
                  description:
                    "Leading brand revitalization, digital transformation, and high-stakes marketing campaigns. From rebranding a multi-billion dollar group to launching disruptive new ventures, we architect the narrative that drives revenue.",
                  buttonText: "DISCOVER MORE",
                },
                {
                  number: "03",
                  icon: Shield,
                  title: "The Harrington Retainer | CEO & Board Counsel",
                  description:
                    "Providing confidential, ongoing strategic counsel for C-suite leaders. A trusted sounding board to navigate critical decisions, manage board and investor relations, and solve your most complex challenges.",
                  buttonText: "LEARN MORE",
                },
              ].map((service, index) => (
        <Card
          key={index}
          className="group relative overflow-hidden transition-all duration-700 hover:shadow-2xl hover:-translate-y-3 animate-slide-in-up bg-gradient-to-br from-[#D6D6D7]/20 to-white border-0 rounded-2xl"
          style={{
            animationDelay: `${index * 0.3}s`,
          }}
        >
          {/* Animated border gradient */}
          <div className="absolute inset-0 rounded-2xl opacity-100 transition-opacity duration-700 bg-gradient-to-r from-[#CED9D1] via-[#94aa9a] to-[#709179] p-[2px] animate-gradient-rotate">
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-[#D6D6D7]/90 to-white"></div>
          </div>

          {/* Hover glow effect */}
          <div className="absolute inset-0 rounded-2xl opacity-20 transition-opacity duration-700 bg-gradient-to-r from-[#709179] to-[#94aa9a] blur-xl"></div>

          <CardContent className="relative z-10 p-6 sm:p-8 text-center h-full flex flex-col">
            {/* Large number background */}
            <div className="relative mb-10">
              <div className="-ml-10 text-6xl sm:text-7xl md:text-8xl font-bold text-[#23373A]/40 group-hover:text-[#23373A]/60 transition-colors duration-500 select-none">
                {service.number}
              </div>
              <div className="absolute top-12 inset-0 flex items-center justify-center">
                <div className="bg-[#E3E8E1] rounded-full p-4 group-hover:bg-[#eaece9a2] group-hover:scale-110 transition-all duration-500 shadow-lg">
                  <service.icon className="w-6 h-6 sm:w-8 sm:h-8 text-[#819691] group-hover:text-[#9EB1AB] transition-colors duration-300" />
                </div>
              </div>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 font-lovelace group-hover:text-gray-900 transition-colors duration-300">
              {service.title}
            </h3>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-8 flex-grow group-hover:text-gray-700 transition-colors duration-300">
              {service.description}
            </p>

            <Button className="bg-gradient-to-r from-[#819691] to-[#A6B7B1] hover:from-[#9EB1AB] hover:to-[#819691] text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105 transform">
              {service.buttonText}
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>

  <style jsx>{`
    @keyframes fade-in {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes slide-in-up {
      from {
        opacity: 0;
        transform: translateY(40px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes gradient-rotate {
      0% {
        background-position: 0% 50%;
      }
      50% {
        background-position: 100% 50%;
      }
      100% {
        background-position: 0% 50%;
      }
    }

    .animate-fade-in {
      animation: fade-in 0.8s ease-out;
    }

    .animate-slide-in-up {
      animation: slide-in-up 0.8s ease-out both;
    }

    .animate-gradient-rotate {
      background-size: 200% 200%;
      animation: gradient-rotate 3s ease infinite;
    }
  `}</style>
</section>

  )
}
