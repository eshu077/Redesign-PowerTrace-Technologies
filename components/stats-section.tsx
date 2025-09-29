"use client"

export function StatsSection() {
  const stats = [
    {
      value: "500+",
      label: "Projects Completed",
      description: "✅ Successful implementations across industries",
    },
    {
      value: "99.9%",
      label: "Accuracy Rate",
      description: "📏 Precision in every measurement",
    },
    {
      value: "24/7",
      label: "Support Available",
      description: "📞 Round-the-clock expert assistance",
    },
    {
      value: "15+",
      label: "Years Experience",
      description: "🏆 Proven industry expertise",
    },
  ]

  return (
    <section className="relative py-24 sm:py-32 bg-gradient-to-br from-gray-900 to-black text-white overflow-hidden">
      {/* Background Gradients and Shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-1/4 -left-1/4 w-96 h-96 bg-blue-700 opacity-20 rounded-full mix-blend-screen filter blur-3xl animate-blob"></div>
        <div className="absolute -bottom-1/4 -right-1/4 w-96 h-96 bg-indigo-700 opacity-20 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-700 opacity-15 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent animate-gradient-x-fast">
              Driving Success with Data
            </span>
          </h2>
          <p className="mt-4 text-lg text-gray-300 leading-relaxed font-medium">
            Empowering manufacturing partners across India with precision and unwavering support.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="relative bg-white/5 backdrop-blur-lg rounded-2xl shadow-xl p-8 text-center border border-transparent transition-all duration-300 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/20 hover:-translate-y-2 group"
            >
              {/* Optional: Add a subtle icon or graphic for each stat */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-500/20 p-3 rounded-full group-hover:bg-blue-500/40 transition-all duration-300">
                <svg className="w-6 h-6 text-blue-300 group-hover:text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <div className="text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400 mb-4 mt-4 animate-fadeInUp">
                {stat.value}
              </div>
              <div className="text-xl font-bold text-gray-100 mb-2">
                {stat.label}
              </div>
              <div className="text-base text-gray-300 leading-relaxed">
                {stat.description}
              </div>
            </div>
          ))}
        </div>

        {/* Optional CTA */}
        <div className="text-center mt-20">
          <button className="inline-flex items-center justify-center px-10 py-4 border border-transparent text-base font-semibold rounded-full shadow-lg text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:scale-105 transition-all duration-300 transform group">
            Explore Our Capabilities
            <svg className="ml-3 h-5 w-5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
          </button>
        </div>
      </div>

      {/* Tailwind CSS keyframes for animations */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }

        @keyframes gradient-x-fast {
          0% { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }

        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-blob {
          animation: blob 7s infinite cubic-bezier(0.6, 0.01, 0.35, 1);
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .animate-gradient-x-fast {
          background-size: 200% auto;
          animation: gradient-x-fast 3s linear infinite alternate;
        }

        .animate-fadeInUp {
            animation: fadeInUp 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  )
}