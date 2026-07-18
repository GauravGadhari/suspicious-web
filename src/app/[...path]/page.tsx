'use client'

import { useEffect, useState, use } from 'react'
import Image from 'next/image'

export default function RedirectPage({ params }: { params: Promise<{ path: string[] }> }) {
  const [mounted, setMounted] = useState(false)
  const resolvedParams = use(params)
  
  useEffect(() => {
    setMounted(true)
    const pathString = resolvedParams.path.join('/')
    const search = window.location.search
    const deepLink = `suspicious://${pathString}${search}`
    
    // Automatically redirect to the app
    window.location.href = deepLink
  }, [resolvedParams])

  if (!mounted) return null

  const pathString = resolvedParams.path.join('/')
  const search = typeof window !== 'undefined' ? window.location.search : ''
  const deepLink = `suspicious://${pathString}${search}`

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#000000] text-white p-6 font-sans">
      <div className="bg-[#1C1C1E] p-8 rounded-3xl shadow-2xl max-w-sm w-full text-center border border-[#2C2C2E]">
        <div className="w-24 h-24 rounded-3xl mx-auto mb-6 shadow-xl overflow-hidden relative border border-[#3A3A3C]">
          <Image src="/logo.png" alt="Suspicious App Icon" fill className="object-cover" />
        </div>
        <h1 className="text-2xl font-bold mb-3 tracking-tight">Opening Suspicious</h1>
        <p className="text-[#8E8E93] mb-8 text-sm leading-relaxed">If the app doesn't open automatically, click the button below to continue.</p>
        
        <a 
          href={deepLink}
          className="block w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl transition-all active:scale-95 mb-3"
        >
          Open App
        </a>
        <a 
          href="https://play.google.com/store/apps/details?id=com.suspicious.app"
          target="_blank" 
          rel="noopener noreferrer"
          className="block w-full bg-[#2C2C2E] hover:bg-[#3A3A3C] text-white font-bold py-4 rounded-2xl transition-all active:scale-95"
        >
          Download App
        </a>
      </div>
    </div>
  )
}
