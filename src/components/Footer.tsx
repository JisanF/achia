import { BUSINESS } from '@/data';
import { Phone, MessageCircle, MapPin, Mail, Facebook, ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-950 border-t border-white/10">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="logo-orbit flex h-12 w-12 items-center justify-center rounded-full bg-white p-0.5 shadow-lg">
                <img src="/profile-logo.svg" alt="আছিয়া প্রেস" className="h-full w-full rounded-full object-cover" />
              </span>
              <div>
                <div className="text-lg font-bold text-white">{BUSINESS.nameBn}</div>
                <div className="text-xs text-gold-300">{BUSINESS.nameEn}</div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/50">
              খুলনায় মানসম্মত ও দ্রুততম সময়ের সকল প্রকার ডিজিটাল ও অফসেট প্রিন্টিং সেবা।
              আপনার ব্যবসার সেরা প্রচারের আস্থার ঠিকানা।
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition-all hover:bg-royal-500 hover:scale-110 active:scale-95"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={BUSINESS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition-all hover:bg-emerald2-500 hover:scale-110 active:scale-95"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                aria-label="Phone"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition-all hover:bg-gold-500 hover:scale-110 active:scale-95"
              >
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white/80">দ্রুত লিংক</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { id: 'services', bn: 'সেবাসমূহ' },
                { id: 'about', bn: 'আমাদের সম্পর্কে' },
                { id: 'contact', bn: 'যোগাযোগ' },
              ].map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => document.getElementById(l.id)?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-white/50 transition-colors hover:text-gold-300"
                  >
                    {l.bn}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white/80">যোগাযোগ</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3 text-white/50">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal-400" />
                <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold-300">{BUSINESS.addressBn}</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-emerald2-400" />
                <a href={`tel:${BUSINESS.phoneTel}`} className="text-white/50 hover:text-white">{BUSINESS.phoneDisplay}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                <a href={`mailto:${BUSINESS.email}`} className="text-white/50 hover:text-white">{BUSINESS.email}</a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 shrink-0 text-emerald2-400" />
                <a href={BUSINESS.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white">
                  WhatsApp: {BUSINESS.whatsapp}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Facebook className="h-4 w-4 shrink-0 text-royal-400" />
                <a href={BUSINESS.facebookUrl} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white">
                  Facebook পেজ
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} {BUSINESS.nameBn} ({BUSINESS.nameEn})। সর্বস্বত্ব সংরক্ষিত।
          </p>
          <p className="text-xs text-white/30">খুলনা, বাংলাদেশ</p>
        </div>

        <div className="mt-10 flex justify-center border-t border-white/10 pt-8">
          <a
            href="https://elyntric.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="creator-credit group inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-white/70 transition-all duration-300 hover:border-royal-400/50 hover:bg-white/[0.08] hover:text-white"
          >
            <span className="creator-logo" aria-hidden="true">
              <span className="creator-logo-letter">e</span>
            </span>
            <span className="text-sm font-medium">Created by <span className="text-white">elyntric</span></span>
            <ArrowUpRight className="h-4 w-4 text-royal-300 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
