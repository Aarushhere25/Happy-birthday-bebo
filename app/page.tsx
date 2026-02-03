'use client'

import { useEffect, useState } from 'react'

interface ConfettiPiece {
  id: number
  left: number
  delay: number
  duration: number
}

export default function BirthdayPage() {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([])
  const [nextId, setNextId] = useState(0)

  const createConfetti = () => {
    const newConfetti = Array.from({ length: 60 }, (_, i) => ({
      id: nextId + i,
      left: Math.random() * 100,
      delay: Math.random() * 0.3,
      duration: Math.random() * 2.5 + 2.5,
    }))
    setConfetti((prev) => [...prev, ...newConfetti])
    setNextId((prev) => prev + 60)

    setTimeout(() => {
      setConfetti((prev) => prev.filter((c) => c.id < nextId))
    }, 5000)
  }

  useEffect(() => {
    createConfetti()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-pink-50 to-rose-100 flex items-center justify-center px-4 py-8">
      {/* Floating decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-pink-200 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-rose-200 rounded-full opacity-20 blur-3xl"></div>
      </div>

      {/* Main card container */}
      <div className="relative z-10 w-full max-w-2xl">
        {/* Hero Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-0">
          {/* Gradient header */}
          <div className="bg-gradient-to-r from-rose-300 via-pink-300 to-rose-400 px-8 md:px-12 pt-12 md:pt-16 pb-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-1/4 w-24 h-24 bg-white rounded-full blur-2xl"></div>
              <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-white rounded-full blur-2xl"></div>
            </div>
            <div className="relative z-10">
              <p className="text-rose-900 text-sm md:text-base font-semibold mb-2 opacity-90">Today is Special</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-3">
                Happiest Birthday, Bebo
              </h1>
              <div className="text-5xl md:text-6xl mb-2">🎂🎀</div>
              <p className="text-white text-lg md:text-xl font-light opacity-95">
                A celebration of you
              </p>
            </div>
          </div>

          {/* Content section */}
          <div className="px-8 md:px-12 py-10 md:py-14 space-y-8">
            {/* Emotional message */}
            <div className="space-y-4">
              <p className="text-center text-gray-700 text-base md:text-lg leading-relaxed">
                Today marks another beautiful chapter in your story. Thank you for being the incredible person you are—your warmth, kindness, and joy light up every moment.
              </p>
              <p className="text-center text-rose-600 text-base md:text-lg font-semibold">
                Here's to a year filled with endless happiness, wonderful surprises, and dreams come true.
              </p>
            </div>

            {/* Divider */}
            <div className="flex items-center justify-center gap-2 py-2">
              <div className="h-px bg-rose-200 flex-1"></div>
              <span className="text-rose-300 text-xl">✨</span>
              <div className="h-px bg-rose-200 flex-1"></div>
            </div>

            {/* Video Gift Section */}
            <div className="space-y-4">
              <div className="text-center">
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
                  🎁 Your Special Gift
                </h2>
                <p className="text-gray-600 text-sm md:text-base">
                  A keepsake just for you
                </p>
              </div>

              {/* Video Container - Gift Box Style */}
              <div className="relative">
                <div className="bg-gradient-to-br from-pink-100 to-rose-100 rounded-2xl p-1 shadow-xl">
                  <div className="bg-white rounded-2xl overflow-hidden aspect-[9/16] flex items-center justify-center">
                    <video
                      controls
                      className="w-full h-full object-cover"
                      controlsList="nodownload"
                    >
                      <source src="/birthday-video.mp4" type="video/mp4" />
                      <source src="/birthday-video.webm" type="video/webm" />
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                        <div className="text-center">
                          <p className="text-gray-600 font-semibold mb-2">📹</p>
                          <p className="text-gray-600 text-sm">
                            Video ready to play
                          </p>
                        </div>
                      </div>
                    </video>
                  </div>
                </div>
                {/* Decorative ribbon */}
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-rose-400 rounded-full shadow-lg flex items-center justify-center text-2xl">
                  🎀
                </div>
              </div>
            </div>

            {/* Birthday wishes */}
            <div className="space-y-4">
              <p className="text-center text-gray-700 font-semibold text-base md:text-lg">
                Wishes for Your Special Year
              </p>
              <div className="grid grid-cols-3 gap-3 md:gap-4">
                <div className="bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl p-3 md:p-4 text-center">
                  <div className="text-2xl mb-1">🎂</div>
                  <p className="text-xs md:text-sm font-semibold text-gray-700">
                    Sweet Moments
                  </p>
                </div>
                <div className="bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl p-3 md:p-4 text-center">
                  <div className="text-2xl mb-1">💫</div>
                  <p className="text-xs md:text-sm font-semibold text-gray-700">
                    Pure Joy
                  </p>
                </div>
                <div className="bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl p-3 md:p-4 text-center">
                  <div className="text-2xl mb-1">💕</div>
                  <p className="text-xs md:text-sm font-semibold text-gray-700">
                    All Love
                  </p>
                </div>
              </div>
            </div>

            {/* Footer message */}
            <div className="text-center pt-4">
              <p className="text-gray-600 text-sm md:text-base">
                Click the emoji below to celebrate
              </p>
              <button
                onClick={createConfetti}
                className="mt-4 inline-block text-4xl md:text-5xl hover:scale-110 transition-transform active:scale-95 cursor-pointer"
                aria-label="Celebrate with confetti"
              >
                🎉
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Confetti */}
      {confetti.map((c) => (
        <div
          key={c.id}
          className="fixed w-3 h-3 rounded-full pointer-events-none"
          style={{
            left: `${c.left}vw`,
            top: '-20px',
            background: [
              '#ffd6e8',
              '#ffb3d9',
              '#ff99cc',
              '#ff80bf',
              '#ffc5e0',
              '#fff0f5',
            ][Math.floor(Math.random() * 6)],
            animation: `confetti-fall ${c.duration}s linear forwards`,
            animationDelay: `${c.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
