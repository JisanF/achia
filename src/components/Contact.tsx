import { BUSINESS } from '@/data';
import { Phone, MessageCircle, MapPin, Mail, Clock } from 'lucide-react';
import { useReveal } from '@/hooks';

const MAPS_EMBED =
  'https://www.google.com/maps/@22.8134826,89.5634354,3a,75y,351.99h,89.46t/data=!3m7!1e1!3m5!1syDBA1EJjnJxxNixG4RFQrw!2e0!6shttps:%2F%2Fstreetviewpixels-pa.googleapis.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D0.5404789899081948%26panoid%3DyDBA1EJjnJxxNixG4RFQrw%26yaw%3D351.99373794520017!7i16384!8i8192?entry=ttu&g_ep=EgoyMDI2MDgyMy4wIKXMDSoASAFQAw%3D%3D&output=embed';

export function Contact() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="contact" className="relative overflow-hidden bg-ink-950 py-20 lg:py-28">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-royal-500/15 blur-3xl" />
      <div className="absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-emerald2-500/15 blur-3xl" />

      <div className="container-x relative">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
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
        <div ref={ref} className={`mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 reveal ${visible ? 'is-visible' : ''}`}>
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="group flex items-center justify-between gap-4 rounded-3xl bg-gradient-to-br from-royal-500 to-ink-700 p-7 shadow-xl transition-all hover:scale-[1.02]"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white">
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
            className="group flex items-center justify-between gap-4 rounded-3xl bg-gradient-to-br from-emerald2-500 to-emerald2-700 p-7 shadow-xl transition-all hover:scale-[1.02]"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white">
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
        </div>

        {/* Info + Map */}
        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          {/* Info box */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-md lg:col-span-2">
            <h3 className="text-lg font-bold text-white">যোগাযোগের ঠিকানা</h3>
            <div className="mt-5 space-y-5">
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-royal-500/20 text-royal-300">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">ঠিকানা</div>
                  <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-white/60 transition-colors hover:text-gold-300">{BUSINESS.addressBn}</a>
                  <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-white/40 transition-colors hover:text-gold-300">{BUSINESS.addressEn}</a>
                </div>
              </div>

              <div className="flex gap-4">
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

              <div className="flex gap-4">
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

              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white/80">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">কর্মঘণ্টা</div>
                  <div className="text-sm text-white/60">শনি–বৃহস্পতি: সকাল ৯টা – রাত ৯টা</div>
                  <div className="text-xs text-white/40">শুক্রবার: বন্ধ</div>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="overflow-hidden rounded-3xl border border-white/10 shadow-xl lg:col-span-3">
            <iframe
              title="আছিয়া প্রেস অবস্থান"
              src={MAPS_EMBED}
              className="h-[320px] w-full lg:h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
