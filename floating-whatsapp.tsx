'use client'

import { MessageCircle } from 'lucide-react'
import { useState, useEffect } from 'react'

interface FloatingWhatsAppProps {
  whatsapp: string
}

export default function FloatingWhatsApp({ whatsapp }: FloatingWhatsAppProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window?.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window?.addEventListener?.('scroll', toggleVisibility)

    return () => window?.removeEventListener?.('scroll', toggleVisibility)
  }, [])

  return (
    <a
      href={`https://wa.me/52${whatsapp}?text=¡Hola!%20Quiero%20ordenar%20Palomazo%20Pop%20🍿`}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 z-50 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
      }`}
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
        !
      </span>
    </a>
  )
}
