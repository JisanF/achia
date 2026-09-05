import { useEffect, useState } from 'react';
import { Phone, MessageCircle, Menu, X, Facebook } from 'lucide-react';
import { BUSINESS } from '@/data';

const NAV = [
  { id: 'home', bn: 'হোম', en: 'Home' },
  { id: 'services', bn: 'সেবাসমূহ', en: 'Services' },
  { id: 'about', bn: 'আমাদের সম্পর্কে', en: 'About' },
  { id: 'contact', bn: 'যোগাযোগ', en: 'Contact' },
];

export function Header({ activeId }: { activeId: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ink-950/90 shadow-lg backdrop-blur-xl'
          : 'bg-gradient-to-b from-ink-950/70 to-transparent'
      }`}
    >
      <div className="container-x">
        <div className="flex items-center justify-between gap-4 py-3">
          {/* Logo */}
          <button onClick={() => go('home')} className="group flex items-center gap-3">
            <span className="logo-orbit flex h-12 w-12 items-center justify-center rounded-full bg-white p-0.5 shadow-lg transition-transform group-hover:scale-105">
              <img src="/profile-logo.svg" alt="আছিয়া প্রেস" className="h-full w-full rounded-full object-cover" />
            </span>
            <span className="text-left leading-tight">
              <span className="block text-lg font-bold text-white">{BUSINESS.nameBn}</span>
              <span className="block text-xs font-medium tracking-wide text-gold-300">{BUSINESS.nameEn}</span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  activeId === item.id ? 'text-gold-300' : 'text-white/80 hover:text-white'
                }`}
              >
                {item.bn}
                {activeId === item.id && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold-400" />
                )}
              </button>
            ))}
          </nav>

          {/* Action buttons */}
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-white/20"
            >
              <Phone className="h-4 w-4" />
              কল করুন
            </a>
            <a
              href={BUSINESS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald2-500 px-4 py-2 text-sm font-bold text-white shadow-md transition-all hover:bg-emerald2-400 active:scale-95"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href={BUSINESS.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-3 py-2 text-white transition-all hover:bg-white/20 active:scale-95"
            >
              <Facebook className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white lg:hidden"
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden bg-ink-950/95 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          open ? 'max-h-[420px] border-t border-white/10' : 'max-h-0'
        }`}
      >
        <nav className="container-x flex flex-col gap-1 py-4">
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-base font-medium transition-colors ${
                activeId === item.id
                  ? 'bg-white/10 text-gold-300'
                  : 'text-white/80 hover:bg-white/5'
              }`}
            >
              <span>{item.bn}</span>
              <span className="text-xs text-white/40">{item.en}</span>
            </button>
          ))}
          <div className="mt-2 flex gap-2">
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4" /> কল
            </a>
            <a
              href={BUSINESS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald2-500 px-4 py-3 text-sm font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <a
              href={BUSINESS.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-bold text-white"
            >
              <Facebook className="h-4 w-4" /> Facebook
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
