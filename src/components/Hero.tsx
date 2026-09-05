import { Phone, MessageCircle, ChevronDown, Star, ShieldCheck, Clock, Award, Facebook } from 'lucide-react';
import { BUSINESS } from '@/data';
import { useParallax } from '@/hooks';

const HERO_IMG =
  'https://images.pexels.com/photos/19316517/pexels-photo-19316517.png?auto=compress&cs=tinysrgb&h=900&w=1200';

const BADGES = [
  { icon: Award, bn: '১০+ বছরের অভিজ্ঞতা' },
  { icon: Clock, bn: 'দ্রুততম ডেলিভারি' },
  { icon: ShieldCheck, bn: '১০০% মানের নিশ্চয়তা' },
];

export function Hero() {
  const orb1 = useParallax<HTMLDivElement>(0.4);
  const orb2 = useParallax<HTMLDivElement>(-0.3);
  const orb3 = useParallax<HTMLDivElement>(0.2);
  const img = useParallax<HTMLDivElement>(0.15);

  return (
    <section id="home" className="relative overflow-hidden bg-ink-950 pt-28 pb-20 sm:pt-32 lg:pt-36">
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div ref={orb1.ref} className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-royal-500/20 blur-3xl will-change-transform" style={{ transform: `translateY(${orb1.offset}px)` }} />
      <div ref={orb2.ref} className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-emerald2-500/15 blur-3xl will-change-transform" style={{ transform: `translateY(${orb2.offset}px)` }} />
      <div ref={orb3.ref} className="absolute bottom-0 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl will-change-transform" style={{ transform: `translate(-50%, ${orb3.offset}px)` }} />

      <div className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left: copy */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-4 py-1.5 text-sm font-medium text-gold-300 animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-400" />
              </span>
              {BUSINESS.addressBn} · {BUSINESS.nameEn}
            </div>

            <h1 className="mt-6 text-3xl font-bold leading-tight text-white text-balance animate-fade-up sm:text-4xl lg:text-5xl">
              আপনার ব্যবসার সেরা প্রচার ও প্রিন্টিং{' '}
              <span className="text-gradient-gold animate-shine">সমাধানের</span> আস্থার ঠিকানা
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-white/70 animate-fade-up lg:max-w-xl" style={{ animationDelay: '150ms' }}>
              খুলনায় মানসম্মত এবং দ্রুততম সময়ের সকল প্রকার ডিজিটাল ও অফসেট প্রিন্টিং সেবা।
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col items-center gap-3 animate-fade-up sm:flex-row lg:justify-start" style={{ animationDelay: '300ms' }}>
              <a href={BUSINESS.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-gold w-full sm:w-auto">
                <MessageCircle className="h-5 w-5" />
                সরাসরি অর্ডার বা কল করুন
              </a>
              <a href={`tel:${BUSINESS.phoneTel}`} className="btn-outline w-full sm:w-auto">
                <Phone className="h-5 w-5" />
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-[52px] w-[52px] items-center justify-center rounded-full border-2 border-white/30 bg-white/5 text-white transition-all hover:border-white hover:bg-white/10 active:scale-95"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>

            {/* Badges */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 animate-fade-up lg:justify-start" style={{ animationDelay: '450ms' }}>
              {BADGES.map((b) => (
                <div key={b.bn} className="flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white/90">
                  <b.icon className="h-4 w-4 text-emerald2-400" />
                  {b.bn}
                </div>
              ))}
            </div>
          </div>

          {/* Right: image */}
          <div ref={img.ref} className="relative mx-auto max-w-md animate-fade-up will-change-transform lg:max-w-none" style={{ transform: `translateY(${img.offset}px)`, animationDelay: '200ms' }}>
            <div className="relative animate-float-slow">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-royal-500/30 via-transparent to-emerald2-500/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl">
                <img
                  src={HERO_IMG}
                  alt="আছিয়া প্রেস প্রিন্টিং মেশিন"
                  className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[460px]"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-5 left-2 hidden rounded-2xl border border-white/10 bg-ink-900/90 p-4 shadow-xl backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 sm:block">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                    ))}
                  </div>
                  <div className="text-sm leading-tight text-white">
                    <span className="block font-bold">৫.০ রেটিং</span>
                    <span className="text-white/50">২০,০০০+ গ্রাহক</span>
                  </div>
                </div>
              </div>

              {/* Floating green dot */}
              <div className="absolute -right-2 top-8 hidden rounded-2xl bg-emerald2-500 px-4 py-3 text-sm font-bold text-white shadow-glow-emerald transition-transform duration-300 hover:scale-110 sm:block">
                <span className="block text-2xl leading-none">২৪/৭</span>
                <span className="text-xs font-medium">অর্ডার</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="mt-16 flex justify-center">
          <button
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex flex-col items-center gap-1 text-white/40 transition-colors hover:text-white/70"
          >
            <span className="text-xs">স্ক্রল করুন</span>
            <ChevronDown className="h-5 w-5 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
