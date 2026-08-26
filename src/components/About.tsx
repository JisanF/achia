import { BUSINESS, FEATURES } from '@/data';
import { useReveal } from '@/hooks';
import { MapPin, Phone, Mail, Clock, MessageCircle, ArrowRight } from 'lucide-react';

// Use production-safe Unsplash CDN parameters with explicit cross-origin policy
const ABOUT_IMG_1 =
  'https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?auto=format&fit=crop&w=800&q=80';
const ABOUT_IMG_2 =
  'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80';

export function About() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="relative overflow-hidden bg-gradient-to-b from-white to-royal-50/40 py-20 lg:py-28 [&_.reveal]:opacity-100">
      <div className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Images */}
          <div ref={ref} className={`relative reveal ${visible ? 'is-visible' : ''}`}>
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-3xl shadow-card">
                <img
                  src={ABOUT_IMG_1}
                  alt="প্রিন্টিং প্রেস"
                  className="h-48 w-full object-cover sm:h-56 lg:h-64"
                  loading="lazy"
                  crossOrigin="anonymous"
                />
              </div>
              <div className="mt-8 overflow-hidden rounded-3xl shadow-card">
                <img
                  src={ABOUT_IMG_2}
                  alt="ভিজিটিং কার্ড"
                  className="h-48 w-full object-cover sm:h-56 lg:h-64"
                  loading="lazy"
                  crossOrigin="anonymous"
                />
              </div>
            </div>
            {/* Badge */}
            <div className="mt-6 flex justify-center">
              <div className="rounded-2xl border border-white/20 bg-ink-950/90 px-6 py-4 text-center shadow-xl backdrop-blur-md">
                <div className="text-2xl font-bold text-gold-400">১০+</div>
                <div className="text-xs text-white/60">বছরের বিশ্বস্ত সেবা</div>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div>
            <span className="section-eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-royal-500" />
              আমাদের সম্পর্কে
            </span>
            <h2 className="mt-4 text-3xl font-bold text-ink-950 sm:text-4xl">
              খুলনার আস্থার প্রিন্টিং প্রেস
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-700/80 sm:text-lg">
              <span className="font-semibold text-ink-900">{BUSINESS.nameBn}</span> — ২৪, বেনী বাবু রোড, খুলনায়
              অবস্থিত একটি বিশ্বস্ত প্রিন্টিং প্রতিষ্ঠান। গত এক দশকে আমরা হাজারো ব্যবসায়ী, দোকানদার ও
              ব্যক্তিগত গ্রাহকের প্রচার ও প্রিন্টিং সমাধানে নিরলসভাবে কাজ করে যাচ্ছি।
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {FEATURES.map((f) => {
                const Icon = f.icon;
                return (
                  <div key={f.titleBn} className="flex gap-3 rounded-2xl border border-ink-100 bg-white p-4 shadow-soft">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald2-50 text-emerald2-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-ink-950">{f.titleBn}</h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-ink-700/70">{f.descBn}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <a
              href={BUSINESS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 text-base font-bold text-royal-600 hover:text-royal-700"
            >
              আমাদের সাথে যোগাযোগ করুন
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
