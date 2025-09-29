"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Zap, Shield, Award } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  useEffect(() => { setIsVisible(true) }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden
                 bg-gradient-to-br from-indigo-900 via-violet-800 to-cyan-800 text-white
                 animate-gradient"
    >
      {/* 🔹 Animated Glow Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[32rem] h-[32rem] bg-cyan-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/3 -right-40 w-[34rem] h-[34rem] bg-violet-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[26rem] h-[26rem] bg-indigo-400/20 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ---------- Left Content ---------- */}
          <div className={`space-y-10 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
            <span className="inline-flex items-center px-5 py-2 rounded-full 
                             bg-white/10 backdrop-blur-md text-yellow-300 text-sm font-medium shadow-lg">
              <Zap className="w-4 h-4 mr-2" />
              India’s Trusted Testing Solutions
            </span>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight">
              Powering the Future of{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-pink-300 to-white shimmer">
                Testing & Measurement
              </span>
            </h1>

            <p className="text-lg leading-8 text-white/90 max-w-2xl">
              Powertrace Technologies delivers cutting-edge testing and measurement
              solutions with unmatched accuracy and reliability to accelerate your success.
            </p>

            {/* Highlights */}
            <div className="flex flex-wrap gap-6">
              {[{icon: Shield, text: "ISO Certified"},
                {icon: Award,  text: "Industry Leader"},
                {icon: Zap,    text: "24/7 Expert Support"}]
                .map(({icon:Icon,text}) => (
                <div key={text} className="flex items-center space-x-2">
                  <Icon className="w-5 h-5 text-yellow-300" />
                  <span className="text-sm font-medium">{text}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Button
                size="lg"
                className="px-10 py-4 text-lg font-semibold
                           bg-yellow-300 text-indigo-900 rounded-full
                           shadow-glow hover:shadow-glow-lg
                           hover:scale-105 transition-all"
              >
                Explore Solutions
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="px-10 py-4 text-lg rounded-full
                           border-white/40 text-white/90
                           bg-white/10 backdrop-blur-md
                           hover:bg-white/20 hover:scale-105
                           transition-all"
              >
                <Play className="mr-2 h-6 w-6" />
                Watch Demo
              </Button>
            </div>
          </div>

          {/* ---------- Right Visual ---------- */}
          <div className={`relative ${isVisible ? "animate-scale-in" : "opacity-0"}`} style={{animationDelay:"0.3s"}}>
            <div className="relative group">
              <img
                src="/modern-testing-equipment-laboratory-with-digital-d.jpg"
                alt="Advanced Testing Equipment"
                className="w-full h-auto rounded-2xl shadow-2xl transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/50 to-transparent rounded-2xl"></div>

              {/* Floating Stats */}
              <div className="absolute top-4 left-4 md:top-6 md:left-6 z-20 
                              bg-white/90 backdrop-blur-sm rounded-xl p-5 shadow-xl">
                <div className="text-3xl font-bold text-indigo-700">500+</div>
                <div className="text-sm text-gray-700">Projects Completed</div>
              </div>

              <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 z-20 
                              bg-white/90 backdrop-blur-sm rounded-xl p-5 shadow-xl"
                   style={{ animationDelay: "1s" }}>
                <div className="text-3xl font-bold text-indigo-700">99.9%</div>
                <div className="text-sm text-gray-700">Accuracy Rate</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
