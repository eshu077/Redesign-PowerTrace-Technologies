"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = ["Home", "Solutions", "About Us", "Contact Us"]

  return (
    <header className="sticky top-0 z-50 w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 shadow-lg">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex h-24 items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Powertrace Logo"
              className="h-14 w-auto drop-shadow-md"
              loading="lazy"
            />
            <span className="text-3xl font-extrabold tracking-wide text-white">
              POWER<span className="text-yellow-300">TRACE</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-10">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "")}`}
                className="relative text-lg font-semibold text-white/90 hover:text-white transition group"
              >
                {item}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Button className="bg-yellow-300 text-indigo-900 px-6 py-2 rounded-lg shadow hover:bg-yellow-400 transition">
              Request a Demo
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            aria-label="Toggle Menu"
            className="md:hidden text-white hover:text-yellow-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden mt-2 rounded-lg border border-white/20 bg-white/10 backdrop-blur-md shadow-md p-5 space-y-4">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "")}`}
                className="block text-base font-semibold text-white/90 hover:text-yellow-300 transition"
              >
                {item}
              </a>
            ))}
            <Button className="w-full bg-yellow-300 text-indigo-900 rounded-lg shadow hover:bg-yellow-400">
              Request a Demo
            </Button>
          </div>
        )}
      </div>
    </header>
  )
}
