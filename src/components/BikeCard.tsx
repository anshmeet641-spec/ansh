import { Fuel, Gauge, Star, Weight } from 'lucide-react';
import type { Bike } from '@/types';
import { formatPrice } from '@/data/bikes';

interface Props {
  bike: Bike;
  onViewDetails: (bike: Bike) => void;
  badge?: string;
}

export default function BikeCard({ bike, onViewDetails, badge }: Props) {
  return (
    <article className="reveal group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-neutral-900 transition-all duration-300 hover:-translate-y-1.5 hover:border-red-600/60 hover:shadow-2xl hover:shadow-red-900/20">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={bike.image}
          alt={bike.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex gap-2">
          {badge && (
            <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-lg">
              {badge}
            </span>
          )}
          {!badge && bike.isNew && (
            <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-lg">
              New
            </span>
          )}
        </div>
        <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-xs font-medium text-amber-400 backdrop-blur-sm">
          <Star className="h-3.5 w-3.5 fill-amber-400" />
          {bike.rating.toFixed(1)}
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-neutral-200 backdrop-blur-sm">
          {bike.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-neutral-400">
              {bike.brand} · {bike.year}
            </p>
            <h3 className="mt-1 text-lg font-bold text-white transition-colors group-hover:text-red-400">
              {bike.name}
            </h3>
          </div>
          <p className="whitespace-nowrap text-lg font-bold text-red-500">
            {formatPrice(bike.price)}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[
            { icon: Fuel, value: bike.specs.fuelEconomy, label: 'Economy' },
            { icon: Gauge, value: bike.specs.topSpeed, label: 'Top Speed' },
            { icon: Weight, value: bike.specs.weight, label: 'Weight' },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="rounded-lg border border-white/5 bg-white/5 px-2 py-2.5">
              <Icon className="mx-auto h-4 w-4 text-red-500" />
              <p className="mt-1 text-xs font-semibold text-white">{value}</p>
              <p className="text-[10px] uppercase tracking-wide text-neutral-400">{label}</p>
            </div>
          ))}
        </div>

        <button
          onClick={() => onViewDetails(bike)}
          className="mt-5 w-full rounded-md border border-red-600/60 bg-transparent py-2.5 text-sm font-semibold text-red-400 transition-all duration-300 hover:bg-red-600 hover:text-white"
        >
          View Details
        </button>
      </div>
    </article>
  );
}
