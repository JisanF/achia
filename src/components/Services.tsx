import { BUSINESS, SERVICES, STATS } from '@/data';
import { useReveal, useParallax } from '@/hooks';
import { CircleCheck as CheckCircle2, ArrowUpRight } from 'lucide-react';

export function Services() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const heading = useReveal<HTMLDivElement>();
  const orb1 = useParallax<HTMLDivElement>(0.25);
  const orb2 = useParallax<HTMLDivElement>(-0.2);

  return (
    <section id="services" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="absolute inset-0 bg-dots opacity-60" />
      <div ref={orb1.ref} className="absolute -right-40 top-20 h-80 w-80 rounded-full bg-royal-100/60 blur-3xl will-change-transform" style={{ transform: `translateY(${orb1.offset}px)` }} />
      <div ref={orb2.ref} className="absolute -left-40 bottom-20 h-80 w-80 rounded-full bg-emerald2-100/50 blur-3xl will-change-transform" style={{ transform: `translateY(${orb2.offset}px)` }} />

      <div className="container-x relative">
        {/* Heading */}
        <div ref={heading.ref} className={`mx-auto max-w-2xl text-center reveal ${heading.visible ? 'is-visible' : ''}`}>
          <span className="section-eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-royal-500" />
            সেবাসমূহ
          </span>
          <h2 className="mt-4 text-3xl font-bold text-ink-950 sm:text-4xl">
            আমরা যা যা সেবা প্রদান করি
          </h2>
          <p className="mt-4 text-lg text-ink-700/70">
            আপনার ব্যবসার প্রতিটি প্রয়োজনে আমরা পাশে আছি — ডিজাইন থেকে শুরু করে ফাইনাল প্রিন্ট পর্যন্ত।
          </p>
        </div>

        {/* Stats bar */}
        <div className="mt-12 grid grid-cols-3 gap-4 rounded-3xl bg-gradient-to-br from-ink-900 to-ink-950 p-5 shadow-xl animate-fade-up sm:grid-cols-3 sm:p-8">
          {STATS.filter((s) => s.labelBn !== 'গ্রাহক').map((s) => (
            <div key={s.labelBn} className="text-center transition-transform duration-300 hover:scale-105">
              <div className="text-2xl font-bold text-gold-400 sm:text-4xl">{s.value}</div>
              <div className="mt-1 text-xs text-white/60 sm:text-sm">{s.labelBn}</div>
            </div>
          ))}
        </div>

        {/* Cards grid */}
        <div ref={ref} className={`mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 stagger ${visible ? 'is-visible' : ''}`}>
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <article
                key={s.titleBn}
                className="motion-card group relative overflow-hidden rounded-3xl border border-ink-100 bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:border-royal-200 hover:shadow-card"
              >
                {/* hover gradient */}
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-royal-500 to-emerald2-500 transition-transform duration-500 group-hover:scale-x-100" />

                <div className="flex items-start justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-royal-50 to-emerald2-50 text-royal-600 transition-all duration-500 group-hover:from-royal-500 group-hover:to-emerald2-500 group-hover:text-white group-hover:scale-110">
                    <Icon className="h-7 w-7" strokeWidth={1.8} />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-ink-300 transition-all duration-300 group-hover:text-royal-500 group-hover:rotate-45" />
                </div>

                <h3 className="mt-5 text-xl font-bold text-ink-950">{s.titleBn}</h3>
                <p className="text-sm font-medium text-royal-600/70">{s.titleEn}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-700/70">{s.descBn}</p>

                <ul className="mt-5 space-y-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-ink-800/80 transition-colors group-hover:text-ink-900">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald2-500" />
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* CTA strip */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-3xl bg-gradient-to-r from-royal-600 to-ink-800 p-6 text-center shadow-xl transition-transform duration-300 hover:scale-[1.01] sm:flex-row sm:p-8 sm:text-left">
          <div>
            <h3 className="text-xl font-bold text-white">আপনার প্রিন্টিং কাজ শুরু করতে চান?</h3>
            <p className="mt-1 text-white/70">এখনই যোগাযোগ করুন — বিনামূল্যে পরামর্শ ও দাম জানুন।</p>
          </div>
          <a
            href={BUSINESS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold shrink-0"
          >
            অর্ডার করুন
          </a>
        </div>
      </div>
    </section>
  );
}
