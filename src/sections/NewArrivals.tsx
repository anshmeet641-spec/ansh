import { ArrowRight, Sparkles } from 'lucide-react';
import type { Bike } from '@/types';
import { formatPrice } from '@/data/bikes';

interface Props {
  bikes: Bike[];
  onViewDetails: (bike: Bike) => void;
}

export default function NewArrivals({ bikes, onViewDetails }: Props) {
  const featured = bikes[0];
  const rest = bikes.slice(1);

  return (
    <section id="new-arrivals" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="reveal max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-500">
          Fresh off the Line
        </p>
        <h2
          className="mt-3 text-3xl font-bold text-white sm:text-4xl"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          New Arrivals
        </h2>
        <p className="mt-3 leading-relaxed text-neutral-400">
          The latest 2025 models have landed in our showroom. Be the first to swing a leg over
          one.
        </p>
      </div>

      {featured && (
        <div className="reveal group mt-10 overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 transition-colors duration-300 hover:border-red-600/50">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-64 overflow-hidden lg:min-h-96">
              <img
                src={featured.image}
                alt={featured.name}
                loading="lazy"
                className="absolute h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-neutral-900/40 lg:bg-gradient-to-r lg:from-transparent lg:to-neutral-900" />
            </div>
            <div className="flex flex-col justify-center p-8 lg:p-12">
              <span className="flex w-fit items-center gap-1.5 rounded-full bg-red-600/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-red-400">
                <Sparkles className="h-3.5 w-3.5" />
                Featured 2025 Model
              </span>
              <h3
                className="mt-4 text-2xl font-bold text-white lg:text-3xl"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {featured.name}
              </h3>
              <p className="mt-3 leading-relaxed text-neutral-400">{featured.description}</p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ['Engine', featured.specs.engine],
                  ['Power', featured.specs.power],
                  ['Top Speed', featured.specs.topSpeed],
                  ['Weight', featured.specs.weight],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-white/5 bg-white/5 px-3 py-2.5">
                    <p className="text-[10px] uppercase tracking-wide text-neutral-400">{label}</p>
                    <p className="mt-0.5 text-sm font-semibold text-white">{value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <p className="text-2xl font-bold text-red-500">{formatPrice(featured.price)}</p>
                <button
                  onClick={() => onViewDetails(featured)}
                  className="group/btn flex items-center gap-2 rounded-md bg-red-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-red-500"
                >
                  View Details
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((bike) => (
          <button
            key={bike.id}
            onClick={() => onViewDetails(bike)}
            className="reveal group relative overflow-hidden rounded-xl border border-white/10 text-left transition-all duration-300 hover:-translate-y-1 hover:border-red-600/50"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={bike.image}
                alt={bike.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-transparent" />
              <span className="absolute left-3 top-3 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                New {bike.year}
              </span>
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-4">
                <div>
                  <p className="text-xs uppercase tracking-wide text-neutral-300">{bike.category}</p>
                  <h4 className="text-lg font-bold text-white">{bike.name}</h4>
                </div>
                <p className="text-base font-bold text-red-500">{formatPrice(bike.price)}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
