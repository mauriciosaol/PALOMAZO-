import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Palomazo Pop - Palomitas Gourmet | Sabores Únicos',
  description: 'Las mejores palomitas gourmet en CDMX. Dulces y saladas, sabores únicos. ¡Ordena ahora por WhatsApp! Pedidos y contrataciones para eventos.',
  keywords: 'palomitas gourmet, popcorn, CDMX, eventos, catering, dulces, saladas, picantes',
  authors: [{ name: 'Palomazo Pop' }],
  openGraph: {
    title: 'Palomazo Pop - Palomitas Gourmet',
    description: 'Las mejores palomitas gourmet. Dulces, saladas y picantes. ¡Ordena por WhatsApp!',
    images: ['/og-image.png'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Palomazo Pop - Palomitas Gourmet',
    description: 'Las mejores palomitas gourmet. Dulces, saladas y picantes. ¡Ordena por WhatsApp!',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <script src="https://apps.abacus.ai/chatllm/appllm-lib.js"></script>
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
