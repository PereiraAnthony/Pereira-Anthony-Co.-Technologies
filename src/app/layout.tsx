import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://pereiraanthony.github.io/Pereira-Anthony-Co.-Technologies/'),
  title: {
    default: 'Pereira Anthony Co. | Technologies — Anthony Felipe Pereira da Silva',
    template: '%s | Pereira Anthony Co. Technologies',
  },
  description:
    'Pereira Anthony Co. | Technologies, fundada por Anthony Felipe Pereira da Silva. Estúdio de tecnologia especializado em websites institucionais, sistemas web sob medida, landing pages, UI/UX design, automação e Digital Care.',
  keywords: [
    'Anthony Felipe Pereira da Silva',
    'Anthony Pereira',
    'zfelipeanthony',
    'pereiranthony.co',
    'Pereira Anthony Co',
    'Pereira Anthony Technologies',
    'desenvolvimento de websites',
    'criação de sites profissionais',
    'desenvolvimento de sistemas web',
    'software sob medida',
    'estúdio de tecnologia',
    'landing pages de alta conversão',
    'UI UX design',
    'automação de processos digitais',
    'Digital Care',
    'Cuiabá Mato Grosso',
  ],
  authors: [
    {
      name: 'Anthony Felipe Pereira da Silva',
      url: 'https://pereiraanthony.github.io/Pereira-Anthony-Co.-Technologies/sobre',
    },
  ],
  creator: 'Anthony Felipe Pereira da Silva',
  publisher: 'Pereira Anthony Co. | Technologies',
  alternates: {
    canonical: '/',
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
  openGraph: {
    title: 'Pereira Anthony Co. | Technologies — Engineering Digital Experiences',
    description:
      'Estúdio tecnológico fundado por Anthony Felipe Pereira da Silva. Desenvolvemos websites, sistemas e experiências digitais sob medida.',
    url: 'https://pereiraanthony.github.io/Pereira-Anthony-Co.-Technologies/',
    siteName: 'Pereira Anthony Co. | Technologies',
    type: 'website',
    locale: 'pt_BR',
    images: [
      {
        url: '/monograma.png',
        width: 800,
        height: 800,
        alt: 'Pereira Anthony Co. | Technologies — Anthony Felipe Pereira da Silva',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Pereira Anthony Co. | Technologies — Anthony Felipe Pereira da Silva',
    description: 'Websites, sistemas web e experiências digitais sob medida.',
    images: ['/monograma.png'],
  },
icons: {
  icon: '/Pereira-Anthony-Co.-Technologies/monograma.png',
  shortcut: '/Pereira-Anthony-Co.-Technologies/monograma.png',
  apple: '/Pereira-Anthony-Co.-Technologies/monograma.png',
},
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': 'https://pereiraanthony.com/#founder',
        name: 'Anthony Felipe Pereira da Silva',
        alternateName: ['Anthony Pereira', 'zfelipeanthony', 'Pereira Anthony', 'Anthony Felipe', 'Anthony Felipe Pereira da Silva'],
        jobTitle: 'Founder & Lead Digital Developer',
        description:
          'Fundador da Pereira Anthony Co. | Technologies, desenvolvedor web, designer de interfaces e estrategista digital focado na criação de websites, sistemas e soluções digitais sob medida.',
        url: 'https://pereiraanthony.github.io/Pereira-Anthony-Co.-Technologies/sobre',
        image: 'https://pereiraanthony.github.io/Pereira-Anthony-Co.-Technologies/monograma.png',
        email: 'contato.anthonypereira@gmail.com',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Cuiabá',
          addressRegion: 'MT',
          addressCountry: 'BR',
        },
        worksFor: {
          '@id': 'https://pereiraanthony.github.io/Pereira-Anthony-Co.-Technologies/',
        },
        sameAs: [
          'https://www.instagram.com/zfelipeanthony',
          'https://www.instagram.com/pereiranthony.co',
        ],
        knowsAbout: [
          'Web Development',
          'Next.js',
          'TypeScript',
          'UI/UX Design',
          'Software Architecture',
          'Digital Strategy',
          'Process Automation',
        ],
      },
      {
        '@type': 'ProfessionalService',
        '@id': 'https://pereiraanthony.github.io/Pereira-Anthony-Co.-Technologies/',
        name: 'Pereira Anthony Co. | Technologies',
        alternateName: ['Pereira Anthony Co.', 'pereiranthony.co', 'pereira anthony co', 'PereiraAnthony Co', 'Pereira Anthony co'],
        description:
          'Estúdio tecnológico fundado por Anthony Felipe Pereira da Silva, dedicado ao desenvolvimento de websites institucionais, sistemas web sob medida, UI/UX design, automação de processos e manutenção digital (Digital Care).',
        url: 'https://pereiraanthony.github.io/Pereira-Anthony-Co.-Technologies/',
        logo: 'https://pereiraanthony.github.io/Pereira-Anthony-Co.-Technologies/monograma.png',
        email: 'contato.anthonypereira@gmail.com',
        founder: {
          '@id': 'https://pereiraanthony.github.io/Pereira-Anthony-Co.-Technologies/',
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Cuiabá',
          addressRegion: 'MT',
          addressCountry: 'BR',
        },
        areaServed: 'BR',
        sameAs: [
          'https://www.instagram.com/pereiranthony.co',
        ],
        knowsAbout: [
          'Web Development',
          'Software Engineering',
          'UI/UX Design',
          'Process Automation',
          'Website Maintenance',
        ],
      },
    ],
  };

  return (
    <html lang="pt-BR">
      <body className={`${inter.className} min-h-screen flex flex-col text-zinc-100`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
