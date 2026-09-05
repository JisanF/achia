import { BUSINESS } from '@/data';
import { Phone, MessageCircle, MapPin, Mail, Clock, ExternalLink, Facebook } from 'lucide-react';
import { useReveal, useParallax } from '@/hooks';

const MAPS_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d919.342996878807!2d89.5634354!3d22.8134826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDQ4JzQ4LjUiTiA4OcKwMzMnNDguNCJF!5e0!3m2!1sen!2sbd';

const GOOGLE_MAPS_SHORT_LINK = 'https://maps.app.goo.gl/zC6E3wVRUkc52qjf9';

export function Contact() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const info = useReveal<HTMLDivElement>();
  const orb1 = useParallax<HTMLDivElement>(0.2);
  const orb2 = useParallax<HTMLDivElement>(-0.2);

  return (
    <section id="contact" className="relative overflow-hidden bg-ink-950 py-20 lg:py-28">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div ref={orb1.ref} className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-royal-500/15 blur-3xl will-change-transform" style={{ transform: `translateY(${orb1.offset}px)` }} />
      <div ref={orb2.ref} className="absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-emerald2-500/15 blur-3xl will-change-transform" style={{ transform: `translateY(${orb2.offset}px)` }} />

      <div className="container-x relative">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-gold-300">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            যোগাযোগ
          </span>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            এখনই অর্ডার বা পরামর্শ নিন
          </h2>
          <p className="mt-4 text-lg text-white/60">
            ফোন করুন, WhatsApp এ মেসেজ দিন, অথবা সরাসরি আমাদের ঠিকানায় আসুন — আমরা প্রস্তুত।
          </p>
        </div>

        {/* Big CTA buttons */}
        <div ref={ref} className={`mt-8 grid gap-4 sm:grid-cols-3 sm:gap-5 stagger ${visible ? 'is-visible' : ''}`}>
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="group flex items-center justify-between gap-4 rounded-3xl bg-gradient-to-br from-royal-500 to-ink-700 p-7 shadow-xl transition-all hover:scale-[1.02] hover:shadow-glow-gold"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white transition-transform duration-300 group-hover:scale-110">
                <Phone className="h-7 w-7" />
              </span>
              <div>
                <div className="text-sm text-white/70">সরাসরি কল করুন</div>
                <div className="text-xl font-bold text-white">{BUSINESS.phoneDisplay}</div>
              </div>
            </div>
            <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-bold text-white transition-colors group-hover:bg-white group-hover:text-ink-900">
              কল
            </span>
          </a>

          <a
            href={BUSINESS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-3xl bg-gradient-to-br from-emerald2-500 to-emerald2-700 p-7 shadow-xl transition-all hover:scale-[1.02] hover:shadow-glow-emerald"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white transition-transform duration-300 group-hover:scale-110">
                <MessageCircle className="h-7 w-7" />
              </span>
              <div>
                <div className="text-sm text-white/80">WhatsApp এ মেসেজ করুন</div>
                <div className="text-xl font-bold text-white">{BUSINESS.whatsapp}</div>
              </div>
            </div>
            <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-bold text-white transition-colors group-hover:bg-white group-hover:text-emerald2-700">
              চ্যাট
            </span>
          </a>

          <a
            href={BUSINESS.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-3xl bg-gradient-to-br from-ink-700 to-ink-900 p-7 shadow-xl transition-all hover:scale-[1.02] hover:border-royal-400"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white transition-transform duration-300 group-hover:scale-110">
                <Facebook className="h-7 w-7" />
              </span>
              <div>
                <div className="text-sm text-white/70">Facebook পেজ ভিজিট করুন</div>
                <div className="text-xl font-bold text-white">Achia Press</div>
              </div>
            </div>
            <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-bold text-white transition-colors group-hover:bg-white group-hover:text-ink-900">
              ভিজিট
            </span>
          </a>
        </div>

        {/* Info + Map */}
        <div ref={info.ref} className={`mt-8 grid gap-6 lg:grid-cols-5 stagger ${info.visible ? 'is-visible' : ''}`}>
          {/* Info box */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-md lg:col-span-2">
            <h3 className="text-lg font-bold text-white">যোগাযোগের ঠিকানা</h3>
            <div className="mt-5 space-y-5">
              <div className="flex gap-4 transition-transform duration-300 hover:translate-x-1">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-royal-500/20 text-royal-300">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">ঠিকানা</div>
                  <a href={GOOGLE_MAPS_SHORT_LINK} target="_blank" rel="noopener noreferrer" className="text-sm text-white/60 transition-colors hover:text-gold-300">{BUSINESS.addressBn}</a>
                </div>
              </div>

              <div className="flex gap-4 transition-transform duration-300 hover:translate-x-1">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald2-500/20 text-emerald2-300">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">ফোন</div>
                  <a href={`tel:${BUSINESS.phoneTel}`} className="text-sm text-white/60 hover:text-white">
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex gap-4 transition-transform duration-300 hover:translate-x-1">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-500/20 text-gold-300">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">ইমেইল</div>
                  <a href={`mailto:${BUSINESS.email}`} className="text-sm text-white/60 hover:text-white">
                    {BUSINESS.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-4 transition-transform duration-300 hover:translate-x-1">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white/80">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">কর্মঘণ্টা</div>
                  <div className="text-sm text-white/60">শনি–বৃহস্পতি: সকাল ৯টা – রাত ৯টা</div>
                  <div className="text-xs text-white/40">শুক্রবার: বন্ধ</div>
                </div>
              </div>

              <div className="flex gap-4 transition-transform duration-300 hover:translate-x-1">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-royal-500/20 text-royal-300">
                  <Facebook className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">Facebook</div>
                  <a href={BUSINESS.facebookUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-white/60 hover:text-white">
                    আছিয়া প্রেস খুলনা
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="flex flex-col gap-3 lg:col-span-3">
            <div className="min-h-[350px] overflow-hidden rounded-3xl border border-white/10 shadow-xl">
              <iframe
                title="আছিয়া প্রেস অবস্থান"
                src={MAPS_EMBED_URL}
                className="h-[350px] w-full lg:h-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <a
              href={GOOGLE_MAPS_SHORT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 py-3 text-sm font-medium text-white shadow-md transition-all hover:bg-white/10 hover:scale-[1.01]"
            >
              Google Maps App-এ সরাসরি দেখুন <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
