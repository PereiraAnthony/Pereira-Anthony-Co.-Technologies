'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Serviços', href: '/servicos' },
  { name: 'Projetos', href: '/projetos' },
  { name: 'Digital Care', href: '/digital-care' },
  { name: 'Sobre', href: '/sobre' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#080a0f]/85 backdrop-blur-xl border-b border-white/[0.08] py-4 shadow-lg shadow-black/40'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo Oficial PA */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-sm border border-slate-600/60 bg-gradient-to-br from-slate-800 to-zinc-950 overflow-hidden flex items-center justify-center shadow-inner group-hover:border-sky-400/50 transition-colors">
            <img
            src="/Pereira-Anthony-Co.-Technologies/monograma.png"
              alt="Monograma Pereira Anthony Co."
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-wider text-zinc-100 uppercase">
              Pereira Anthony Co.
            </span>
            <span className="text-[10px] tracking-[0.2em] text-sky-400/80 uppercase font-medium">
              Technologies
            </span>
          </div>
        </Link>

        {/* Navegação Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors relative py-1 ${
                  isActive
                    ? 'text-white font-medium'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-sky-400 to-transparent" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* CTA Desktop */}
        <div className="hidden md:block">
          <Link
            href="/contato"
            className="px-5 py-2.5 text-sm font-medium bg-gradient-to-b from-white to-zinc-200 text-zinc-950 hover:from-white hover:to-white transition-all rounded-sm shadow-[0_0_20px_rgba(255,255,255,0.12)]"
          >
            Solicitar orçamento
          </Link>
        </div>

        {/* Botão Menu Mobile */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-zinc-300 hover:text-white p-1"
          aria-label="Abrir menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Menu Mobile Expandido */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#080a0f] border-b border-zinc-800 px-6 pt-4 pb-8 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`text-base py-2 border-b border-zinc-900 ${
                pathname === link.href ? 'text-white font-medium' : 'text-zinc-400'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/processo"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base py-2 border-b border-zinc-900 text-zinc-400"
          >
            Processo
          </Link>
          <Link
            href="/faq"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base py-2 border-b border-zinc-900 text-zinc-400"
          >
            FAQ
          </Link>
          <Link
            href="/contato"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 text-center px-5 py-3 text-sm font-medium bg-zinc-100 text-zinc-950 rounded-sm"
          >
            Solicitar orçamento
          </Link>
        </div>
      )}
    </header>
  );
}
