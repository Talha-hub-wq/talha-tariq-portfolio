import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata = {
  title: 'Talha Tariq — AI / ML Engineer',
  description:
    'AI/ML Engineer specializing in Python, FastAPI, RAG systems, computer vision, and intelligent automation. Building production-grade AI solutions.',
  keywords: ['AI Engineer', 'ML Engineer', 'RAG', 'FastAPI', 'Python', 'Talha Tariq'],
  openGraph: {
    title: 'Talha Tariq — AI / ML Engineer',
    description: 'Building intelligent systems with Python, FastAPI, and modern AI technologies.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-cream text-brown-700 antialiased">{children}</body>
    </html>
  )
}
