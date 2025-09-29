"use client"

import { Button } from "@/components/ui/button"
import { Target, Lightbulb, Users } from "lucide-react"

export function MissionSection() {
  return (
    <section className="relative py-20 sm:py-32 overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-800 to-cyan-800 text-white">
      {/* 🔹 Floating Glow Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-40 w-72 h-72 bg-purple-400/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-cyan-400/20 rounded-full blur-3xl animate-float delay-1000"></div>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-64 h-64 bg-yellow-300/10 rounded-full blur-3xl animate-float delay-2000"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div className="space-y-8">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent 
                           bg-gradient-to-r from-yellow-300 via-pink-300 to-white shimmer mb-6 animate-slide-up">
              Our Mission
            </h2>
            <p className="text-lg text-white/90 mb-8 animate-slide-up delay-200">
              Building an ecosystem for India's manufacturing industry by connecting precision, reliability, and
              innovation. We deliver testing & measurement solutions that drive sustainable growth and technological
              advancement.
            </p>

            {/* Mission Points */}
            <div className="space-y-6">
              {[
                { icon: Target, title: "Precision Excellence", desc: "Delivering unmatched accuracy in every measurement and test" },
                { icon: Lightbulb, title: "Innovation Focus", desc: "Pioneering cutting-edge solutions for tomorrow's challenges" },
                { icon: Users, title: "Partnership Approach", desc: "Building lasting relationships through trust and reliability" },
              ].map(({ icon: Icon, title, desc }, index) => (
                <div
                  key={title}
                  className={`flex items-start gap-4 p-5 bg-white/10 backdrop-blur-lg rounded-xl shadow-xl 
                             hover:scale-105 transition-transform duration-300 group animate-slide-up delay-${index * 200}`}
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-tr from-yellow-300 to-pink-300 flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">{title}</h3>
                    <p className="text-white/80 text-sm">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <Button
              size="lg"
              className="px-10 py-4 font-semibold rounded-full
             bg-yellow-300 text-indigo-900
             shadow-none
             hover:bg-yellow-300 hover:text-indigo-900
             focus:outline-none focus:ring-0
             active:bg-yellow-300 active:text-indigo-900
             cursor-pointer"
            >
              Learn About Us
            </Button>

          </div>

          {/* Right Visual */}
          <div className="relative animate-float">
            <div className="aspect-square rounded-3xl bg-white/10 backdrop-blur-lg p-8 flex items-center justify-center shadow-2xl 
                            hover:scale-105 transition-transform duration-500 group">
              <div className="text-center">
                <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-yellow-300 to-pink-300 flex items-center justify-center mx-auto mb-6 shadow-lg animate-pulse group-hover:scale-110 transition-transform duration-300">
                  <Target className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Empowering Manufacturing</h3>
                <p className="text-white/80 text-sm">
                  Through precision, innovation, and unwavering commitment to excellence
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
