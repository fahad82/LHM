import React from 'react'
import { lora } from '../fonts'
import Image from 'next/image'

export default function Logos() {
  return (
      <section id="experience" className="py-20 px-4 lg:px-6 bg-white">
            <div className="container mx-auto">
              <div className="text-center mb-16 animate-fade-in">
                <h2 className={`${lora.className} text-4xl md:text-5xl font-bold text-gray-800 mb-6 font-lovelace`}>
                  A History of Transformation
                </h2>
                <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  From building the world&#39;s fastest-selling car brand to launching the region&#39;s largest e-commerce marketplace and
                  preparing the UAE&#39;s first crypto company for a US listing, the goal is always the same: tangible, transformational results.
                </p>
              </div>
    
              <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center opacity-80 bg-[#E3E8E1] py-10">
                {Array.from({ length: 15 }, (_, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-center h-16 rounded-md transition duration-300 hover:bg-[#849994]/20 animate-float"
                  >
                    <Image
                      src={`/assets/images/${i + 1}.png`}
                      alt={`Client logo ${i + 1}`}
                      width={100}
                      height={60}
                      className="object-contain transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                ))}
              </div>
    
    
    
              <div className="text-center mt-16 animate-fade-in">
                <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  Trusted by global leaders across entertainment, retail, automotive, technology, and financial services to
                  navigate complex transformations and drive measurable growth.
                </p>
              </div>
            </div>
          </section>
  )
}
