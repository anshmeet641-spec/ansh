import { useEffect } from 'react';
import { Calendar, CheckCircle2, Droplets, Fuel, Gauge, Ruler, Star, Weight, X, Zap } from 'lucide-react';
import type { Bike } from '@/types';
import { formatPrice } from '@/data/bikes';

interface Props {
  bike: Bike | null;
  onClose: () => void;
}

export default function BikeDetailsModal({ bike, onClose }: Props) {
  useEffect(() => {
    if (!bike) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [bike, onClose]);

  if (!bike) return null;

  const specRows: { icon: typeof Zap; label: string; value: string }[] = [
    { icon: Zap, label: 'Engine', value: bike.specs.engine },
    { icon: Gauge, label: 'Power', value: bike.specs.power },
    { icon: Fuel, label: 'Torque', value: bike.specs.torque },
    { icon: Weight, label: 'Weight', value: bike.specs.weight },
    { icon: Gauge, label: 'Top Speed', value: bike.specs.topSpeed },
    { icon: Ruler, label: 'Seat Height', value: bike.specs.seatHeight },
    { icon: Droplets, label: 'Fuel Economy', value: bike.specs.fuelEconomy },
    { icon: Calendar, label: 'Model Year', value: String(bike.year) },
  ];

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${bike.name} details`}
    >
      <div
        className="animate-modal-in relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/10 bg-neutral-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-black/60 p-2 text-white backdrop-blur-sm transition-colors hover:bg-red-600"
          aria-label="Close details"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative aspect-[16/9] w-full overflow-hidden md:aspect-[21/9]">
          <img src={bike.image} alt={bike.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/20 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                {bike.category}
              </span>
              {bike.isNew && (
                <span className="rounded-full border border-red-500/50 bg-red-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-red-300">
                  New Arrival
                </span>
              )}
              <span className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-amber-400 backdrop-blur-sm">
                <Star className="h-3.5 w-3.5 fill-amber-400" /> {bike.rating.toFixed(1)} / 5.0
              </span>
            </div>
            <h3 className="mt-3 text-2xl font-bold text-white md:text-4xl">{bike.name}</h3>
          </div>
        </div>

        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-3xl font-bold text-red-500">{formatPrice(bike.price)}</p>
            <div className="flex items-center gap-2">
              {bike.colors.map((color) => (
                <span
                  key={color}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-neutral-300"
                >
                  {color}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-4 leading-relaxed text-neutral-300">{bike.description}</p>

          <h4 className="mt-8 text-sm font-semibold uppercase tracking-widest text-neutral-400">
            Full Specifications
          </h4>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {specRows.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/5 px-4 py-3"
              >
                <Icon className="h-4 w-4 shrink-0 text-red-500" />
                <span className="text-sm text-neutral-400">{label}</span>
                <span className="ml-auto text-sm font-semibold text-white">{value}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              onClick={onClose}
              className="flex-1 rounded-md bg-red-600 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-red-500"
            >
              Book a Test Ride
            </a>
            <a
              href="#contact"
              onClick={onClose}
              className="flex-1 rounded-md border border-white/20 py-3 text-center text-sm font-semibold text-white transition-colors hover:border-red-500 hover:text-red-400"
            >
              Request Quote
            </a>
          </div>

          <p className="mt-4 flex items-center gap-2 text-xs text-neutral-400">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            Free 2-year warranty · Financing from {formatPrice(Math.round(bike.price / 48))}/mo
          </p>
        </div>
      </div>
    </div>
  );
}
