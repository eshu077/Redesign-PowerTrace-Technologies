"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import {
  Battery,
  Cpu,
  Monitor,
  Settings,
  Users,
  Shield,
  ArrowRight,
} from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const solutions = [
  {
    icon: Battery,
    title: "Battery Testing",
    description:
      "Optimize safety, reliability & performance with precision, automated analysis for optimal results.",
    features: [
      "⚙️ Precision-driven testing for enhanced product reliability",
      "📊 Real-time analytics to accelerate decision-making",
      "📁 Comprehensive reports for compliance & insights",
    ],
    image: "/images/battery-testing.jpeg",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Cpu,
    title: "Data Processing",
    description:
      "AI analytics platform with full control—systems, algorithms, and cloud integration for insights anywhere.",
    features: [
      "🧠 AI-powered insights tailored for modern manufacturing",
      "☁️ Cloud-based processing with secure access",
      "📈 Custom dashboards for performance tracking",
    ],
    image: "/images/data-processing.webp",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Monitor,
    title: "Software Solutions",
    description:
      "Real-time monitoring of design, control, and performance ensures optimal test performance & safety.",
    features: [
      "🖥️ Intuitive interface for seamless control",
      "🚀 Performance optimization tools",
      "🔌 Custom integration with existing systems",
    ],
    image: "/images/software-solutions.webp",
    color: "from-green-500 to-teal-500",
  },
  {
    icon: Settings,
    title: "After Sales Service",
    description:
      "24/7 expert support on-site or remote for maintenance, troubleshooting & optimization.",
    features: [
      "📞 24/7 expert support",
      "🔧 On-site & remote maintenance",
      "🛠️ Troubleshooting & system optimization",
    ],
    image: "/images/after-sales.jpg",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Users,
    title: "Training & Support",
    description:
      "Hands-on workshops & expert training to maximize confidence and system potential.",
    features: [
      "🎓 Hands-on technical training",
      "📚 Knowledge transfer sessions",
      "🤝 Ongoing support for your team",
    ],
    image: "/images/training-support.webp",
    color: "from-indigo-500 to-blue-500",
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description:
      "High-quality output and real-time monitoring for peace of mind and compliance assurance.",
    features: [
      "✅ Quality control at every stage",
      "📡 Real-time production monitoring",
      "📜 Compliance assurance & certifications",
    ],
    image: "/images/quality-assurance.jpg",
    color: "from-emerald-500 to-green-500",
  },
]

export function SolutionsSection() {
  const [visibleCards, setVisibleCards] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardIndex = Number(entry.target.getAttribute("data-index") || "0")
            setVisibleCards((prev) => [...new Set([...prev, cardIndex])])
          }
        })
      },
      { threshold: 0.2 }
    )

    const cards = sectionRef.current?.querySelectorAll("[data-index]")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="solutions"
      className="relative py-20 sm:py-32 bg-gradient-to-br from-[#e6e6fa] via-[#f5f5ff] to-[#ffffff] overflow-hidden"
    >
      {/* Decorative Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 left-10 w-72 h-72 bg-purple-300/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-indigo-300/20 rounded-full blur-3xl animate-float delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl font-sans">
            Our{" "}
            <span className="bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent">
              Solutions
            </span>
          </h2>
          <p className="mt-4 text-lg text-gray-700 leading-relaxed font-medium">
            Comprehensive testing and measurement solutions designed to meet the evolving needs of modern manufacturing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              data-index={index}
              initial={{ opacity: 0, y: 50 }}
              animate={visibleCards.includes(index) ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Card className="group overflow-hidden rounded-2xl shadow-xl border border-gray-200 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 hover:border-purple-500 hover:ring-2 hover:ring-purple-300">
                <div className="relative h-56 overflow-hidden rounded-t-2xl">
                  <img
                    src={solution.image}
                    alt={solution.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${solution.color} opacity-40`}></div>
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute top-4 left-4">
                    <div className="w-12 h-12 rounded-lg bg-white/30 backdrop-blur-md border border-white/40 flex items-center justify-center shadow-md">
                      <solution.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>

                <CardHeader className="pb-4">
                  <CardTitle className="text-xl font-semibold bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent group-hover:scale-105 transition-transform">
                    {solution.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600">{solution.description}</CardDescription>
                </CardHeader>

                <CardContent className="pt-0">
                  <ul className="space-y-2 mb-6">
                    {solution.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-start text-sm text-gray-700 hover:text-purple-600 transition-colors duration-300"
                      >
                        <span className="mr-2">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="outline"
                    className="w-full border border-purple-500 text-purple-600 hover:bg-purple-500 hover:text-white transition-all duration-300"
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button
            size="lg"
            className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-8 py-3 rounded-full hover:shadow-xl hover:scale-105 transition-all"
          >
            Contact Our Experts
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}

