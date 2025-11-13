'use client'

import { useEffect, useRef } from 'react'

export default function Home() {
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = document.querySelectorAll('.scroll-observe')
    elements.forEach((el) => observerRef.current?.observe(el))

    return () => observerRef.current?.disconnect()
  }, [])

  return (
    <main className="min-h-screen bg-brutal-black overflow-x-hidden">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center p-4 md:p-8 relative overflow-hidden">
        {/* Animated Background Shapes */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-brutal-pink border-8 border-brutal-black rotate-12 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-brutal-cyan border-8 border-brutal-black -rotate-12 animate-bounce-subtle"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-brutal-yellow border-8 border-brutal-black animate-wiggle"></div>

        <div className="z-10 text-center max-w-6xl">
          <h1 className="text-6xl md:text-9xl font-bold text-brutal-yellow brutal-text-shadow mb-8 animate-slide-up uppercase tracking-tighter">
            NEO BRUTAL
          </h1>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <div className="bg-brutal-pink border-8 border-brutal-black brutal-shadow px-8 py-4 transform -rotate-2 hover-lift cursor-pointer">
              <p className="text-2xl md:text-4xl font-bold text-brutal-black">BOLD</p>
            </div>
            <div className="bg-brutal-cyan border-8 border-brutal-black brutal-shadow px-8 py-4 transform rotate-2 hover-lift cursor-pointer">
              <p className="text-2xl md:text-4xl font-bold text-brutal-black">LOUD</p>
            </div>
            <div className="bg-brutal-lime border-8 border-brutal-black brutal-shadow px-8 py-4 transform -rotate-1 hover-lift cursor-pointer">
              <p className="text-2xl md:text-4xl font-bold text-brutal-black">EXTREME</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 md:px-8 bg-brutal-yellow border-y-8 border-brutal-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-bold text-brutal-black brutal-text-shadow mb-16 scroll-observe text-center">
            FEATURES
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { bg: 'bg-brutal-pink', title: 'INSANE COLORS', desc: 'Colors that scream at you' },
              { bg: 'bg-brutal-cyan', title: 'THICK BORDERS', desc: 'Borders you can feel' },
              { bg: 'bg-brutal-lime', title: 'BRUTAL SHADOWS', desc: 'Shadows with attitude' },
              { bg: 'bg-brutal-orange', title: 'CRAZY ANGLES', desc: 'Nothing is straight' },
              { bg: 'bg-brutal-purple', title: 'WILD ANIMATIONS', desc: 'Motion everywhere' },
              { bg: 'bg-brutal-yellow', title: 'MAXIMUM IMPACT', desc: 'Go big or go home' },
            ].map((item, i) => (
              <div
                key={i}
                className={`${item.bg} border-8 border-brutal-black brutal-shadow-lg p-8 transform hover:scale-105 transition-all duration-300 scroll-observe hover-lift cursor-pointer`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <h3 className="text-3xl font-bold text-brutal-black mb-4">{item.title}</h3>
                <p className="text-xl text-brutal-black font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Content Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto space-y-20">
          {/* Row 1 */}
          <div className="flex flex-col md:flex-row items-center gap-8 scroll-observe">
            <div className="flex-1 bg-brutal-cyan border-8 border-brutal-black brutal-shadow-xl p-12 transform md:-rotate-2">
              <h3 className="text-4xl md:text-6xl font-bold text-brutal-black mb-6 uppercase">
                Break Rules
              </h3>
              <p className="text-xl text-brutal-black font-medium">
                Design doesn't have to be subtle. Embrace the chaos. Make it LOUD.
              </p>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4">
              <div className="bg-brutal-pink border-8 border-brutal-black h-40 animate-float"></div>
              <div className="bg-brutal-lime border-8 border-brutal-black h-40 animate-bounce-subtle"></div>
              <div className="bg-brutal-orange border-8 border-brutal-black h-40 animate-bounce-subtle"></div>
              <div className="bg-brutal-purple border-8 border-brutal-black h-40 animate-float"></div>
            </div>
          </div>

          {/* Row 2 */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-8 scroll-observe">
            <div className="flex-1 bg-brutal-lime border-8 border-brutal-black brutal-shadow-xl p-12 transform md:rotate-2">
              <h3 className="text-4xl md:text-6xl font-bold text-brutal-black mb-6 uppercase">
                Pure Energy
              </h3>
              <p className="text-xl text-brutal-black font-medium">
                Every pixel is screaming with personality. No minimalism here.
              </p>
            </div>
            <div className="flex-1">
              <div className="bg-brutal-orange border-8 border-brutal-black brutal-shadow-xl p-16 text-center transform hover:rotate-6 transition-transform duration-300">
                <p className="text-7xl animate-wiggle">⚡</p>
              </div>
            </div>
          </div>

          {/* Row 3 */}
          <div className="flex flex-col md:flex-row items-center gap-8 scroll-observe">
            <div className="flex-1 bg-brutal-purple border-8 border-brutal-black brutal-shadow-xl p-12 transform md:-rotate-1">
              <h3 className="text-4xl md:text-6xl font-bold text-brutal-yellow mb-6 uppercase">
                Maximum Vibes
              </h3>
              <p className="text-xl text-brutal-yellow font-medium">
                Turn everything up to 11. Then add more borders.
              </p>
            </div>
            <div className="flex-1 space-y-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-brutal-pink border-8 border-brutal-black brutal-shadow h-16 hover-lift cursor-pointer"
                  style={{ animationDelay: `${i * 0.2}s` }}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4 md:px-8 bg-brutal-orange border-y-8 border-brutal-black relative overflow-hidden">
        <div className="absolute top-10 right-10 w-64 h-64 bg-brutal-pink border-8 border-brutal-black opacity-50 rotate-45"></div>
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-brutal-cyan border-8 border-brutal-black opacity-50 -rotate-12"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-8xl font-bold text-brutal-black brutal-text-shadow mb-12 scroll-observe uppercase">
            Ready to Go Brutal?
          </h2>

          <div className="flex flex-col sm:flex-row gap-6 justify-center scroll-observe">
            <button className="bg-brutal-black border-8 border-brutal-black text-brutal-yellow text-2xl md:text-3xl font-bold px-12 py-6 brutal-shadow-xl hover-lift cursor-pointer transform hover:-rotate-3 transition-all uppercase">
              Let's Go!
            </button>
            <button className="bg-brutal-lime border-8 border-brutal-black text-brutal-black text-2xl md:text-3xl font-bold px-12 py-6 brutal-shadow-xl hover-lift cursor-pointer transform hover:rotate-3 transition-all uppercase">
              Get Wild
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <section className="py-16 px-4 md:px-8 bg-brutal-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className={`h-24 border-8 border-brutal-black brutal-shadow hover-lift cursor-pointer ${
                  ['bg-brutal-yellow', 'bg-brutal-pink', 'bg-brutal-cyan', 'bg-brutal-lime'][i % 4]
                }`}
              ></div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-3xl md:text-5xl font-bold text-brutal-yellow brutal-text-shadow uppercase">
              NEOBRUTALISM © 2025
            </p>
            <p className="text-xl text-brutal-cyan mt-4 font-medium">
              DESIGN THAT REFUSES TO WHISPER
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
