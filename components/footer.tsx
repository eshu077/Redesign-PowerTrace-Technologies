import { Linkedin, Twitter, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative bg-[#0a0f1c] text-white font-sans py-20 overflow-hidden">
      {/* Aurora Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-800/30 via-cyan-600/20 to-transparent blur-3xl animate-pulse" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-800/40 via-transparent to-transparent blur-2xl opacity-60" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-10 bg-[url('/grid.svg')] bg-center bg-cover" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand & Mission */}
          <div className="motion-safe:animate-fadeInUp">
            <h3 className="text-3xl font-extrabold tracking-wide mb-4 uppercase bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent drop-shadow-lg">
              Powertrace Technologies
            </h3>
            <p className="text-base text-white/90 leading-relaxed mb-3">
              Pioneering India's manufacturing excellence with{" "}
              <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent font-semibold">
                cutting-edge testing & measurement
              </span>{" "}
              solutions.
              <br />
              <span className="font-medium text-purple-300">
                Precision, speed, and reliability—engineered for impact.
              </span>
            </p>
            <p className="italic text-sm text-white/70">“Excellence in every measurement.”</p>
          </div>

          {/* Solutions */}
          <div className="motion-safe:animate-fadeInUp delay-100">
            <h4 className="text-xl font-semibold mb-4 border-b border-white/20 pb-2 relative">
              Solutions
              <span className="absolute -bottom-[2px] left-0 w-16 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500"></span>
            </h4>
            <ul className="space-y-2 text-white/80 text-sm">
              {["Battery Testing", "Data Processing", "Software Solutions", "Quality Assurance"].map(
                (item, i) => (
                  <li
                    key={i}
                    className="hover:text-cyan-300 transition duration-200 cursor-pointer"
                  >
                    • {item}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Company Info */}
          <div className="motion-safe:animate-fadeInUp delay-200">
            <h4 className="text-xl font-semibold mb-4 border-b border-white/20 pb-2 relative">
              Company
              <span className="absolute -bottom-[2px] left-0 w-16 h-[2px] bg-gradient-to-r from-purple-400 to-pink-500"></span>
            </h4>
            <ul className="space-y-2 text-white/80 text-sm">
              {["About Us", "Contact", "Support", "Careers"].map((item, i) => (
                <li
                  key={i}
                  className="hover:text-purple-300 transition duration-200 cursor-pointer"
                >
                  • {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact & Social */}
        <div className="mt-16 flex flex-col sm:flex-row justify-between items-center gap-6 border-t border-white/20 pt-8 motion-safe:animate-fadeInUp delay-300">
          {/* Contact Card */}
          <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl shadow-2xl text-sm text-white text-center sm:text-left transition hover:shadow-cyan-500/30">
            <p className="mb-1">📍 H-83/2, Sector-63, Noida, UP, India, 201301</p>
            <p>
              📞 Contact:{" "}
              <a
                href="tel:9899045219"
                className="text-cyan-300 underline hover:text-cyan-200 transition"
              >
                9899045219
              </a>
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-5">
            {[
              { Icon: Linkedin, href: "#" },
              { Icon: Twitter, href: "#" },
              { Icon: Instagram, href: "#" },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                className="p-3 rounded-full bg-white/10 backdrop-blur-lg hover:bg-gradient-to-br hover:from-cyan-400/20 hover:to-purple-500/20 transition transform hover:scale-110 hover:rotate-3 shadow-lg"
              >
                <Icon className="h-6 w-6 text-white hover:text-cyan-300 transition-colors" />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 text-center text-xs text-white/70 tracking-wide uppercase space-y-1 motion-safe:animate-fadeInUp delay-500">
          <p>© 2025 Powertrace Technologies. All rights reserved.</p>
          <p className="text-cyan-300">Made in India</p>
        </div>
      </div>
    </footer>
  )
}
