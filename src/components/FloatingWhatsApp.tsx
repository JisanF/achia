import { useEffect, useState } from 'react';
import { MessageCircle, X, Phone, Facebook } from 'lucide-react';
import { BUSINESS } from '@/data';

export function FloatingWhatsApp() {
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 transition-all duration-300 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-8 opacity-0'
      }`}
    >
      {/* Expanded mini-card */}
      {open && (
        <div className="mb-1 w-64 overflow-hidden rounded-2xl border border-emerald2-200 bg-white shadow-2xl animate-fade-up">
          <div className="flex items-center justify-between bg-emerald2-500 px-4 py-3">
            <div className="flex items-center gap-2 text-white">
              <MessageCircle className="h-5 w-5" />
              <span className="font-bold">{BUSINESS.nameBn}</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/80 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="p-4">
            <p className="text-sm text-ink-700">
              আসসালামু আলাইকুম! আপনার প্রিন্টিং কাজের জন্য এখনই যোগাযোগ করুন।
            </p>
            <div className="mt-3 flex gap-2">
              <a
                href={BUSINESS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald2-500 px-3 py-2 text-sm font-bold text-white transition-transform hover:scale-105"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-royal-500 px-3 py-2 text-sm font-bold text-white transition-transform hover:scale-105"
              >
                <Phone className="h-4 w-4" /> কল
              </a>
            </div>
            <a
              href={BUSINESS.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-1.5 rounded-lg bg-ink-900 px-3 py-2 text-sm font-bold text-white transition-transform hover:scale-105"
            >
              <Facebook className="h-4 w-4" /> Facebook পেজ
            </a>
          </div>
        </div>
      )}

      {/* FAB */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-emerald2-500 text-white shadow-glow-emerald transition-all hover:bg-emerald2-400 active:scale-90"
        aria-label="WhatsApp এ যোগাযোগ করুন"
      >
        {!open && (
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-emerald2-500" />
        )}
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-7 w-7" />}
      </button>
    </div>
  );
}
