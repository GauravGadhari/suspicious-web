import React from 'react'
import Image from 'next/image'

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white font-sans selection:bg-blue-600 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden shadow-lg border border-white/10 relative shrink-0">
              <Image src="/logo.png" alt="Suspicious Logo" fill className="object-cover" />
            </div>
            <span className="font-bold text-xl tracking-tight">Suspicious</span>
          </div>
          <a href="https://play.google.com/store/apps/details?id=com.suspicious.app" target="_blank" rel="noopener noreferrer" className="bg-white text-black px-6 py-2.5 rounded-full font-semibold hover:bg-gray-200 transition-colors">
            Get the App
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 relative overflow-hidden">
        {/* Abstract Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 bg-gradient-to-br from-white to-gray-500 bg-clip-text text-transparent">
            Ruin friendships.<br />Have fun doing it.
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            The ultimate multiplayer party game app. Play Word Bomb, UNO, and Draw & Guess with your friends. Warning: may cause intense yelling.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="https://play.google.com/store/apps/details?id=com.suspicious.app" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-transform active:scale-95 flex items-center justify-center gap-3">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M17.523 15.3414C17.523 17.5322 19.3364 18.2393 19.3621 18.2494C19.3402 18.3248 19.0805 19.2319 18.4414 20.1705C17.8863 20.985 17.3005 21.7958 16.3934 21.8159C15.5033 21.836 15.2031 21.2829 14.1843 21.2829C13.1654 21.2829 12.8258 21.7958 11.9749 21.836C11.0848 21.8763 10.4042 20.9427 9.849 20.1303C8.68115 18.4239 7.79508 15.4219 8.40417 13.3444C8.70588 12.3025 9.44521 11.4317 10.4168 10.9238C11.2878 10.4682 12.1388 10.4903 12.6599 10.4903C13.6888 10.4903 14.4984 10.9882 15.018 11.3643C15.6887 10.597 16.7176 10.3708 17.1504 10.3305C17.2003 10.3283 17.523 10.3414 17.523 15.3414ZM14.8116 7.97341C15.3081 7.37502 15.6321 6.54131 15.5412 5.69854C14.8123 5.72765 13.9103 6.18529 13.3931 6.80415C12.9375 7.34823 12.5532 8.21206 12.6635 9.03456C13.4735 9.09689 14.315 8.57179 14.8116 7.97341Z"/></svg>
              Download for Android
            </a>
          </div>
          <p className="mt-6 text-sm text-gray-500">Currently only available for Android devices.</p>
        </div>
      </section>

      {/* Games Showcase */}
      <section className="py-24 px-6 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#111] border border-white/5 p-8 rounded-3xl hover:border-blue-500/30 transition-colors">
              <div className="w-16 h-16 bg-red-500/20 text-red-500 rounded-2xl flex items-center justify-center text-3xl mb-6">💣</div>
              <h3 className="text-2xl font-bold mb-3">Word Bomb</h3>
              <p className="text-gray-400">Think fast, type faster. Don't let the bomb explode on your turn.</p>
            </div>
            <div className="bg-[#111] border border-white/5 p-8 rounded-3xl hover:border-blue-500/30 transition-colors">
              <div className="w-16 h-16 bg-blue-500/20 text-blue-500 rounded-2xl flex items-center justify-center text-3xl mb-6">🃏</div>
              <h3 className="text-2xl font-bold mb-3">UNO</h3>
              <p className="text-gray-400">The classic card game of betrayal. Stack those +4s with zero remorse.</p>
            </div>
            <div className="bg-[#111] border border-white/5 p-8 rounded-3xl hover:border-blue-500/30 transition-colors">
              <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-2xl flex items-center justify-center text-3xl mb-6">🎨</div>
              <h3 className="text-2xl font-bold mb-3">Draw & Guess</h3>
              <p className="text-gray-400">Show off your terrible drawing skills and watch your friends struggle.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="download" className="py-12 px-6 border-t border-white/10 text-center text-gray-500">
        <p>© 2026 Suspicious App. All rights reserved.</p>
      </footer>
    </main>
  )
}
