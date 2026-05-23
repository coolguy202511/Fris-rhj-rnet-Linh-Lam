import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import LoadingScreen from '@/components/LoadingScreen'

export const metadata: Metadata = {
  title: {
    default: 'Frisørhjørnet – Linh Lam | Frisør i Lørenskog',
    template: '%s | Frisørhjørnet – Linh Lam',
  },
  description:
    'Frisørhjørnet, Linh Lam tilbyr personlig service, hårklipp, hårfarging, styling og hårpleie i Lørenskog. Bestill time hos din lokale frisør i dag.',
  keywords: [
    'frisør',
    'Lørenskog',
    'hårklipp',
    'hårfarging',
    'frisør Lørenskog',
    'Frisørhjørnet',
    'Linh Lam',
    'dameklipp',
    'herreklipp',
    'barneklipp',
    'styling',
  ],
  authors: [{ name: 'Frisørhjørnet, Linh Lam' }],
  metadataBase: new URL('https://frisorhjornet-linhlam.no'),
  openGraph: {
    type: 'website',
    locale: 'nb_NO',
    siteName: 'Frisørhjørnet – Linh Lam',
    title: 'Frisørhjørnet – Linh Lam | Frisør i Lørenskog',
    description:
      'Personlig service, profesjonell styling og en behagelig salongopplevelse i hjertet av Lørenskog.',
    url: 'https://frisorhjornet-linhlam.no',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="no" className="scroll-smooth">
      <body className="bg-charcoal text-white font-sans antialiased">
        <LoadingScreen />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
