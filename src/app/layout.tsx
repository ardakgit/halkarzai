import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Ticker from '@/components/Ticker';
import { AuthProvider } from '@/context/AuthContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Halka Arz AI | Yapısal Zeka Destekli Analiz ve Takvim 2026',
    template: '%s | Halka Arz AI',
  },
  description: 'Türkiye\'nin ilk yapay zeka destekli halka arz platformu. Güncel halka arz takvimi, yeni halka arzlar, yapay zeka analizleri, tavan tahminleri, lot hesaplama ve hisse senedi yorumları. 2026 halka arz takvimi.',
  keywords: [
    'halka arz', 'halka arz takvimi', 'yeni halka arzlar', '2026 halka arz',
    'halka arz yapay zeka', 'halka arz tavan tahmini', 'halka arz analiz',
    'borsa', 'hisse senedi', 'tavan tahmini', 'halka arz yorumları',
    'halka arz puanları', 'halka arz hesaplama', 'lot hesaplama',
    'ipo türkiye', 'bist halka arz', 'yatırım tavsiyesi'
  ],
  authors: [{ name: 'Halka Arz AI' }],
  creator: 'Halka Arz AI',
  publisher: 'Halka Arz AI',
  alternates: {
    canonical: 'https://halkarzai.com',
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Halka Arz AI | Yapay Zeka Destekli Analiz ve Takvim',
    description: 'Türkiye\'nin ilk yapay zeka destekli halka arz platformu. Güncel takvim, tavan tahminleri ve detaylı analiz raporları.',
    url: 'https://halkarzai.com',
    siteName: 'Halka Arz AI',
    locale: 'tr_TR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Halka Arz AI | Yapay Zeka Destekli Analiz ve Takvim',
    description: 'Yeni halka arzlar, tavan tahminleri ve yapay zeka destekli finansal analizler. Türkiye\'nin en güncel halka arz platformu.',
    site: '@halkarzai',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className={inter.className}>
        <AuthProvider>
          <Ticker />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
