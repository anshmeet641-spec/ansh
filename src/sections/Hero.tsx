import { ChevronDown, Gauge, Shield, Wrench } from 'lucide-react';
import { HERO_IMAGE } from '@/data/bikes';

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Motorcycle riding on a winding road"
          className="animate-hero-zoom h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/70 to-neutral-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/60" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p
            className="animate-slide-up text-sm font-semibold uppercase tracking-[0.3em] text-red-500"
            style={{ animationDelay: '0.1s' }}
          >
            Premium Motorcycle Showroom
          </p>
          <h1
            className="animate-slide-up mt-4 text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
            style={{ animationDelay: '0.25s', fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Ride the
            <span className="text-red-600"> Machine</span>
            <br />
            You Were
            <br />
            <span className="text-outline">Born to Ride</span>
          </h1>
          <p
            className="animate-slide-up mt-6 max-w-lg text-lg leading-relaxed text-neutral-300"
            style={{ animationDelay: '0.4s' }}
          >
            Discover the finest sport bikes, cruisers and adventure machines.
            Hand-selected, factory-fresh and ready to dominate the road.
          </p>

          <div className="animate-slide-up mt-9 flex flex-col gap-4 sm:flex-row" style={{ animationDelay: '0.55s' }}>
            <a
              href="#collection"
              className="rounded-md bg-red-600 px-8 py-3.5 text-center text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-500 hover:shadow-xl hover:shadow-red-600/40"
            >
              Explore Collection
            </a>
            <a
              href="#popular"
              className="rounded-md border border-white/25 px-8 py-3.5 text-center text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-red-500 hover:text-red-400"
            >
              Popular Bikes
            </a>
          </div>

          <div
            className="animate-slide-up mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8"
            style={{ animationDelay: '0.7s' }}
          >
            {[
              { icon: Gauge, value: '300+', label: 'Bikes Delivered' },
              { icon: Shield, value: '2-Year', label: 'Warranty Included' },
              { icon: Wrench, value: '24/7', label: 'Service Support' },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label}>
                <Icon className="h-5 w-5 text-red-500" />
                <p className="mt-2 text-xl font-bold text-white">{value}</p>
                <p className="text-xs uppercase tracking-wide text-neutral-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#collection"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-neutral-400 transition-colors hover:text-red-400 md:block"
        aria-label="Scroll to collection"
      >
        <ChevronDown className="animate-scroll-hint h-7 w-7" />
      </a>
    </section>
  );
}
