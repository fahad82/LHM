import { ArrowRight, Globe, MessageCircle, Target, TrendingUp, Users } from 'lucide-react'
import React from 'react'
import { lora } from '../fonts'

export default function Leadership() {

      const cards = [
    {
      id: 1,
      title: "Adaptive Leadership Framework",
      description:
        "Dynamic strategies for navigating complex organizational challenges and driving sustainable growth in volatile markets.",
      icon: Users,
      size: "large",
      accent: "primary",
    },
    {
      id: 2,
      title: "Transformational Leadership Techniques",
      description: "Proven methodologies for inspiring teams and creating lasting organizational change.",
      icon: Target,
      size: "medium",
      accent: "secondary",
    },
    {
      id: 3,
      title: "Influential Communication Mastery",
      description: "Advanced frameworks for executive presence and stakeholder engagement across global markets.",
      icon: MessageCircle,
      size: "large",
      accent: "tertiary",
    },
    {
      id: 4,
      title: "Strategic Growth Acceleration",
      description: "Comprehensive approaches to scaling operations and market expansion.",
      icon: TrendingUp,
      size: "small",
      accent: "primary",
    },
    {
      id: 5,
      title: "Global Market Intelligence",
      description: "Data-driven insights for international business development.",
      icon: Globe,
      size: "small",
      accent: "secondary",
    },
  ]

const getCardClasses = (size: string, accent: string) => {
  const baseClasses =
    "group relative overflow-hidden rounded-3xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"

  const sizeClasses = {
    medium: "lg:col-span-1 lg:row-span-2 min-h-[150px]",
    large: "lg:col-span-2 lg:row-span-1 min-h-[250px]",
    small: "lg:col-span-1 lg:row-span-1 min-h-[200px]",
  }

  const accentClasses = {
    primary: "bg-gradient-to-br from-[#D6D6D7] to-[#D6D6D7]/80",
    secondary: "bg-gradient-to-br from-[#D6D6D7]/90 to-white",
    tertiary: "bg-gradient-to-br from-[#D6D6D7]/70 to-[#D6D6D7]/50",
  }

  return `${baseClasses} ${sizeClasses[size as keyof typeof sizeClasses]} ${accentClasses[accent as keyof typeof accentClasses]}`
}



  return (
   <section className="py-12 px-4 lg:px-6 bg-[#e9ede7c7]" id="leadership">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className={`${lora.className} text-4xl md:text-5xl font-bold text-gray-800 mb-6`}>Leadership Excellence</h2>
            <p className="text-[16px] text-gray-600 max-w-3xl mx-auto">
              Comprehensive frameworks and methodologies for transformational leadership in the modern business landscape
            </p>
          </div>

      <div className="flex flex-col lg:grid lg:grid-cols-4 gap-6 auto-rows-min grid-flow-dense">


            {cards.map((card, index) => (
              <div
                key={card.id}
                className={getCardClasses(card.size, card.accent)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#A3B5AF] to-transparent"></div>
                </div>

                {/* Hover Glow Effect */}
                <div className=" absolute inset-0 rounded-3xl opacity-0  transition-opacity duration-500 "></div>

                {/* Content */}
                <div className=" bg-gradient-to-r from-[#CFDAD2] to-[#9CAFA9] relative z-10 p-8 h-full flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* Icon */}
                    <div className="flex items-start justify-between">
                      <div className="p-3 bg-white/80 rounded-2xl shadow-md group-hover:bg-white group-hover:scale-110 transition-all duration-300">
                        <card.icon className="w-6 h-6 text-gray-700" />
                      </div>

                      {/* Arrow Button */}
                      <div className="p-2 bg-gray-800 rounded-full opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                        <ArrowRight className="w-4 h-4 text-white" />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-gray-800 leading-tight group-hover:text-gray-900 transition-colors duration-300">
                      {card.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                      {card.description}
                    </p>
                  </div>

                  {/* Bottom Accent */}
                  <div className="mt-6 flex items-center justify-between">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-[#A3B5AF] rounded-full group-hover:bg-gray-600 transition-colors duration-300"></div>
                      <div className="w-2 h-2 bg-[#A3B5AF] rounded-full"></div>
                      <div className="w-2 h-2 bg-[#A3B5AF] rounded-full"></div>
                    </div>

                    <div className="text-xs text-gray-500 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      EXPLORE
                    </div>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 w-16 h-16 border border-gray-300/30 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 w-8 h-8 bg-gray-400/20 rounded-full opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>



          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="inline-flex items-center space-x-4 bg-gradient-to-r bg-[#8FA39E] rounded-full px-8 py-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <span className="text-white font-semibold">Ready to Transform Your Leadership?</span>
              <ArrowRight
               className="w-5 h-5 text-gray-700" />
            </div>
          </div>
        </div>

        <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .group:hover .float {
          animation: float 2s ease-in-out infinite;
        }
      `}</style>
      </section>
  )
}
